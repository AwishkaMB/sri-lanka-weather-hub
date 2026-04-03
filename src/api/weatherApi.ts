import { CityWeather, getWeatherForCity as getMockWeather } from "../data/sriLankaCities";
import { GoogleGenerativeAI } from "@google/generative-ai";

const OWM_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const GEMINI_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const genAI = GEMINI_KEY ? new GoogleGenerativeAI(GEMINI_KEY) : null;

const icons: Record<string, string> = {
  Clear: "☀️",
  Clouds: "☁️",
  Rain: "🌧️",
  Drizzle: "🌦️",
  Thunderstorm: "⛈️",
  Snow: "❄️",
  Mist: "🌫️",
  Haze: "🌫️",
  Fog: "🌫️",
};

function getIconFromCondition(condition: string) {
  return icons[condition] || "⛅";
}

export async function fetchWeather(cityName: string): Promise<CityWeather | null> {
  let weatherData: CityWeather | null = null;

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        cityName
      )},lk&appid=${OWM_KEY}&units=metric`
    );

    if (!res.ok) {
      throw new Error("OpenWeatherMap returned " + res.status);
    }
    const data = await res.json();

    weatherData = {
      name: data.name,
      temp: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      windSpeed: Math.round(data.wind.speed * 3.6), // m/s to km/h
      condition: data.weather[0].main,
      icon: getIconFromCondition(data.weather[0].main),
      high: Math.round(data.main.temp_max),
      low: Math.round(data.main.temp_min),
      pressure: data.main.pressure,
      visibility: Math.round(data.visibility / 1000), // m to km
      uvIndex: 5, // Fallback as free tier lacks UV
    };
  } catch (error) {
    console.warn("Failed to fetch real data, falling back to mock:", error);
    weatherData = getMockWeather(cityName);
  }

  if (!weatherData) return null;

  // Enhance with AI
  if (genAI) {
    try {
      const model = genAI.getGenerativeModel({ 
        model: "gemini-flash-latest",
        generationConfig: { responseMimeType: "application/json" }
      });
      const prompt = `You are a professional weather assistant summarizing data for a premium weather dashboard.
City: ${weatherData.name}, Sri Lanka
Current temperature: ${weatherData.temp}°C, feels like ${weatherData.feelsLike}°C
Condition: ${weatherData.condition}
Humidity: ${weatherData.humidity}%
Wind: ${weatherData.windSpeed} km/h

Provide a JSON response with exactly two keys:
1. "summary": A 2-3 sentence engaging, professional, and slightly conversational weather summary.
2. "alerts": An array of exactly 2 priority alerts based on the conditions. Each alert must have "title" (including an emoji), "message" (short text), and "type" (either "warning" or "info").

Respond ONLY with valid JSON. Do not include markdown formatting.`;

      const result = await model.generateContent(prompt);
      const rawText = result.response.text().replace(/```json/g, "").replace(/```/g, "").trim();

      try {
        const parsed = JSON.parse(rawText);
        weatherData.aiSummary = parsed.summary;
        weatherData.aiAlerts = parsed.alerts;
      } catch (parseError) {
        console.warn("Failed to parse Gemini JSON", parseError, rawText);
        // Fallback to text if JSON parsing fails
        weatherData.aiSummary = rawText;
      }
    } catch (aiError) {
      console.warn("Gemini AI failed, using fallback summary", aiError);
      // Let it fall through to mock AI summary if it exists
    }
  }

  // Attach mock historical/forecast data if missing (free tier OWM limitations)
  const mockFallback = getMockWeather(cityName);
  if (mockFallback) {
    if (!weatherData.forecast) weatherData.forecast = mockFallback.forecast;
    if (!weatherData.historical) weatherData.historical = mockFallback.historical;
    if (!weatherData.aiSummary) weatherData.aiSummary = mockFallback.aiSummary; // Fallback if AI generation failed/skipped
  }

  return weatherData;
}

export async function fetchMultipleWeathers(cityNames: string[]): Promise<CityWeather[]> {
  const promises = cityNames.map(fetchWeather);
  const results = await Promise.all(promises);
  return results.filter((result): result is CityWeather => result !== null);
}
