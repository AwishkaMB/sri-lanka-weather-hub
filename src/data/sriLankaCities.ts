export interface CityWeather {
  name: string;
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  condition: string;
  icon: string;
  high: number;
  low: number;
  pressure: number;
  visibility: number;
  uvIndex: number;
  forecast?: ForecastDay[];
  historical?: HistoricalData[];
  aiSummary?: string;
  aiAlerts?: { title: string; message: string; type: string }[];
}

export interface ForecastDay {
  day: string;
  high: number;
  low: number;
  condition: string;
  icon: string;
  rain: number;
}

export interface HistoricalData {
  date: string;
  avgTemp: number;
  rainfall: number;
}

const conditions = ["Sunny", "Partly Cloudy", "Cloudy", "Light Rain", "Heavy Rain", "Thunderstorm", "Misty", "Clear"];
const icons: Record<string, string> = {
  "Sunny": "☀️",
  "Partly Cloudy": "⛅",
  "Cloudy": "☁️",
  "Light Rain": "🌦️",
  "Heavy Rain": "🌧️",
  "Thunderstorm": "⛈️",
  "Misty": "🌫️",
  "Clear": "🌤️",
};

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function generateWeather(cityName: string): CityWeather {
  const seed = cityName.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const r = (i: number) => seededRandom(seed + i);

  const condIdx = Math.floor(r(1) * conditions.length);
  const condition = conditions[condIdx];
  const temp = Math.round(24 + r(2) * 12);
  const days = ["Mon", "Tue", "Wed", "Thu"];

  return {
    name: cityName,
    temp,
    feelsLike: temp + Math.round(r(3) * 3 - 1),
    humidity: Math.round(55 + r(4) * 40),
    windSpeed: Math.round(5 + r(5) * 25),
    condition,
    icon: icons[condition],
    high: temp + Math.round(r(6) * 4),
    low: temp - Math.round(r(7) * 5),
    pressure: Math.round(1005 + r(8) * 20),
    visibility: Math.round(5 + r(9) * 10),
    uvIndex: Math.round(3 + r(10) * 9),
    forecast: days.map((day, i) => ({
      day,
      high: Math.round(26 + r(20 + i) * 10),
      low: Math.round(20 + r(30 + i) * 6),
      condition: conditions[Math.floor(r(40 + i) * conditions.length)],
      icon: icons[conditions[Math.floor(r(40 + i) * conditions.length)]],
      rain: Math.round(r(50 + i) * 80),
    })),
    historical: Array.from({ length: 7 }, (_, i) => ({
      date: `Mar ${25 + i}`,
      avgTemp: Math.round(25 + r(60 + i) * 8),
      rainfall: Math.round(r(70 + i) * 30),
    })),
    aiSummary: `Based on atmospheric trends for ${cityName}, expect ${condition.toLowerCase()} conditions to persist. Humidity levels at ${Math.round(55 + r(4) * 40)}% suggest ${r(4) > 0.5 ? "potential rainfall in the next 24 hours" : "stable dry weather"}. Wind patterns indicate ${r(5) > 0.5 ? "increasing" : "decreasing"} gusts from the southwest. Plan outdoor activities accordingly.`,
  };
}

export const sriLankanCities = [
  "Colombo", "Kandy", "Galle", "Jaffna", "Trincomalee", "Batticaloa",
  "Anuradhapura", "Polonnaruwa", "Matara", "Negombo", "Kurunegala",
  "Badulla", "Ratnapura", "Nuwara Eliya", "Hambantota", "Dambulla",
  "Sigiriya", "Ella", "Mirissa", "Bentota", "Hikkaduwa", "Unawatuna",
  "Kalutara", "Matale", "Kegalle", "Ampara", "Puttalam", "Vavuniya",
  "Mannar", "Kilinochchi", "Mullaitivu", "Monaragala", "Embilipitiya",
  "Chilaw", "Weligama", "Tangalle", "Tissamaharama", "Kataragama",
];

export function getWeatherForCity(cityName: string): CityWeather | null {
  const city = sriLankanCities.find(
    (c) => c.toLowerCase() === cityName.toLowerCase()
  );
  if (!city) return null;
  return generateWeather(city);
}

export function getDefaultCities(): CityWeather[] {
  return ["Colombo", "Kandy", "Galle", "Jaffna", "Nuwara Eliya", "Trincomalee"].map(generateWeather);
}
