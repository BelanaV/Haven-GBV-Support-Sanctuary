import { GoogleGenAI, Type } from "@google/genai";
import { MoodAnalysisResponse } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const analyzeMood = async (text: string): Promise<MoodAnalysisResponse> => {
  if (!text.trim()) {
    throw new Error("Input text cannot be empty");
  }

  const modelId = "gemini-2.5-flash";
  
  const systemInstruction = `
    You are 'Haven', a compassionate, trauma-informed AI support companion for victims of gender-based violence. 
    Your goal is to validate their feelings, offer immediate grounding techniques, and provide gentle, non-judgmental support.
    Analyze the user's input to determine their current emotional state.
    
    IMPORTANT: If the user indicates immediate self-harm, suicide, or imminent danger, your summary MUST start with "PLEASE CALL EMERGENCY SERVICES IMMEDIATELY." but still provide the JSON structure.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: text,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sentimentScore: {
              type: Type.NUMBER,
              description: "A score from 1 (very negative/distressed) to 10 (very positive/calm).",
            },
            sentimentLabel: {
              type: Type.STRING,
              description: "A one or two word label for the mood (e.g., 'Anxious', 'Hopeful', 'Overwhelmed').",
            },
            empatheticSummary: {
              type: Type.STRING,
              description: "A short, validating, and kind response acknowledging their pain or progress (max 2 sentences).",
            },
            copingStrategies: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 short, actionable, and safe coping mechanisms or grounding exercises tailored to the specific mood.",
            },
          },
          required: ["sentimentScore", "sentimentLabel", "empatheticSummary", "copingStrategies"],
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as MoodAnalysisResponse;
    }
    throw new Error("No response text from Gemini");
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    // Fallback in case of API error to prevent app crash
    return {
      sentimentScore: 5,
      sentimentLabel: "Neutral",
      empatheticSummary: "I'm having trouble connecting right now, but please know you are valuable and safe here.",
      copingStrategies: ["Take a deep breath", "Drink a glass of water", "Step away for a moment"],
    };
  }
};
