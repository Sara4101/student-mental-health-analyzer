import { GoogleGenAI } from "@google/genai";
import { StudentData, StressLevel } from '../types';

export const getGeminiAdvice = async (data: StudentData, level: StressLevel): Promise<string> => {
  if (!process.env.API_KEY) {
    return "Please configure your API_KEY to receive personalized AI advice.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `
      You are a compassionate student wellness counselor.
      A student has the following stats:
      - Sleep: ${data.sleep_hours} hours/day
      - Study: ${data.study_hours} hours/day
      - Physical Activity: ${data.physical_activity_mins} mins/day
      - Social Media: ${data.social_media_hours} hours/day
      - Mood Self-Rating: ${data.mood_rating_1_5}/5
      - Water Intake: ${data.water_intake_litres} litres/day
      - Attendance: ${data.attendance_percent}%
      
      Their predicted stress level is: ${level}.
      
      Please provide a concise, encouraging, and actionable wellness paragraph (max 100 words) addressing the most critical factors contributing to their stress or maintaining their health. Focus on 2-3 key improvements.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Could not generate advice at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I couldn't connect to the AI counselor at the moment.";
  }
};