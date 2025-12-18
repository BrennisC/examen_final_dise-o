import { GoogleGenAI, Type } from "@google/genai";

// Initialize Gemini Client
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateDiagnosisSuggestion = async (symptoms: string, species: string, breed: string, age: number): Promise<{ diagnosis: string, treatment: string }> => {
  if (!apiKey) {
    console.warn("API Key missing for Gemini.");
    return { diagnosis: "API Key Missing", treatment: "Please configure API Key." };
  }

  const model = "gemini-3-flash-preview";
  
  const prompt = `
    You are an expert veterinary assistant. A ${age}-year-old ${breed} ${species} presents with the following symptoms: "${symptoms}".
    
    Provide a likely diagnosis and a recommended treatment plan. Keep it concise and professional.
    Structure the response as a JSON object with keys: "diagnosis" and "treatment".
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            diagnosis: { type: Type.STRING },
            treatment: { type: Type.STRING }
          },
          required: ["diagnosis", "treatment"]
        }
      }
    });

    const text = response.text;
    if (text) {
      return JSON.parse(text);
    }
    return { diagnosis: "No suggestion available", treatment: "N/A" };

  } catch (error) {
    console.error("Gemini Error:", error);
    return { diagnosis: "Error fetching suggestion", treatment: "Please try again." };
  }
};

export const chatWithVetAI = async (message: string, history: {role: 'user' | 'model', text: string}[]): Promise<string> => {
     if (!apiKey) return "System is offline (Missing API Key).";
     
     try {
         const chat = ai.chats.create({
             model: 'gemini-3-flash-preview',
             history: history.map(h => ({
                 role: h.role,
                 parts: [{ text: h.text }]
             })),
             config: {
                 systemInstruction: "You are a helpful, empathetic veterinary receptionist AI. Provide general advice but always recommend visiting the clinic for serious issues. Keep answers short."
             }
         });
         
         const result = await chat.sendMessage({ message });
         return result.text || "I couldn't understand that.";
     } catch (e) {
         console.error(e);
         return "I'm having trouble connecting to the server.";
     }
}
