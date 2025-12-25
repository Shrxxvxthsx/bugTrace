
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const geminiService = {
  async getBugSummarySuggestion(title: string, description: string) {
    if (!process.env.API_KEY) return "AI Summary unavailable without API Key.";
    
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analyze this bug report and provide a 2-sentence technical summary and a suggested fix approach:
        Title: ${title}
        Description: ${description}`,
      });
      return response.text;
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Unable to generate AI summary at this time.";
    }
  },

  async suggestPriorityAndSeverity(title: string, description: string) {
    if (!process.env.API_KEY) return null;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Based on this bug title: "${title}" and description: "${description}", suggest the Priority (LOW, MEDIUM, HIGH, CRITICAL) and Severity (TRIVIAL, MINOR, MAJOR, BLOCKER). Return ONLY JSON.`,
        config: {
          responseMimeType: "application/json"
        }
      });
      return JSON.parse(response.text);
    } catch (error) {
      return null;
    }
  }
};
