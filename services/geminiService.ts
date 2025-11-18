import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API Key is missing");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateNewsContent = async (topic: string): Promise<string> => {
  const client = getClient();
  if (!client) return "Error: API Key missing.";

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a professional, engaging news announcement for a school olympiad website about: ${topic}. Keep it under 150 words.`,
    });
    return response.text || "No content generated.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Failed to generate content. Please try again.";
  }
};

export const getTutorHelp = async (question: string, subject: string): Promise<string> => {
  const client = getClient();
  if (!client) return "Error: API Key missing.";

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are an expert tutor for school olympiads in ${subject}. 
      The student asks: "${question}". 
      Provide a clear, concise, and encouraging explanation. Do not just give the answer if it's a problem, explain the steps.`,
    });
    return response.text || "I couldn't understand the question.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I am having trouble connecting to the knowledge base right now.";
  }
};