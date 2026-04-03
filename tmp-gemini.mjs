import { GoogleGenerativeAI } from "@google/generative-ai";

const key = "AIzaSyD3bKtiMm5ghJOyO6quKhR3RF5QP81x2Sk"; // Users key from env
const genAI = new GoogleGenerativeAI(key);

async function run() {
  try {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const prompt = `You are a professional weather assistant summarizing data for a premium weather dashboard.
City: Colombo, Sri Lanka
Current temperature: 30°C, feels like 34°C
Condition: Clouds
Humidity: 80%
Wind: 10 km/h

Provide a JSON response with exactly two keys:
1. "summary": A 2-3 sentence engaging, professional, and slightly conversational weather summary.
2. "alerts": An array of exactly 2 priority alerts based on the conditions. Each alert must have "title" (including an emoji), "message" (short text), and "type" (either "warning" or "info").

Respond ONLY with valid JSON. Do not include markdown formatting.`;

      const result = await model.generateContent(prompt);
      const text = result.response.text();
      console.log("RAW OUTPUT:", text);
      
      const rawText = text.replace(/```json/g, "").replace(/```/g, "").trim();
      const parsed = JSON.parse(rawText);
      console.log("PARSED SUCCESSFULLY:", parsed);
  } catch (e) {
      console.error("ERROR:", e);
  }
}
run();
