
import { GoogleGenAI } from "@google/genai";
import { AIAction } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const processContentWithAI = async (content: string, action: AIAction): Promise<string> => {
  const model = 'gemini-3-flash-preview';
  
  const prompts: Record<AIAction, string> = {
    polish: "Enhance this markdown text to be more professional and clear while maintaining all original formatting and information.",
    summarize: "Summarize the following content into a concise markdown summary.",
    expand: "Expand on the following points in the provided markdown content, adding more details and context while keeping the style consistent.",
    fix_grammar: "Review and correct any grammatical errors or typos in the following markdown content."
  };

  const systemInstruction = "You are a professional editor and markdown specialist. You must return ONLY the modified markdown content without any extra commentary.";

  try {
    const response = await ai.models.generateContent({
      model,
      contents: `${prompts[action]}:\n\n${content}`,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text || content;
  } catch (error) {
    console.error("Gemini AI Error:", error);
    throw error;
  }
};
