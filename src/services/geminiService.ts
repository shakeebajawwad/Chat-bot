import { GoogleGenAI } from "@google/genai";
import { Role } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateChatResponse(
  message: string,
  history: { role: Role; parts: { text: string }[] }[]
) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history,
        { role: Role.USER, parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: "You are Ether, a sophisticated, intelligent, and helpful AI assistant. Your tone is elegant, clear, and supportive. Use markdown for formatting when appropriate.",
      }
    });

    return response.text || "I'm sorry, I couldn't process that.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}

export async function summarizeTitle(message: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Summarize this message into a short title (2-4 words): "${message}"`,
      config: {
        systemInstruction: "Format the output as plain text, no quotes or prefix.",
      }
    });
    return response.text || "New Chat";
  } catch (error) {
    return "New Chat";
  }
}
