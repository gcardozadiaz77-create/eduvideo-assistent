import { GoogleGenAI, Type, Schema } from "@google/genai";
import { VIDEO_DATABASE } from "../data/mockDatabase";
import { AssistantResponse, Area } from "../types";

// Note: In a real app, strict Type definition for responseSchema is better.
// Here we define the shape we expect Gemini to output.
const ResponseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: "A short 1-2 sentence summary of what was understood from the query."
    },
    recommendations: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          videoId: { type: Type.STRING, description: "The Exact ID from the provided knowledge base." },
          title: { type: Type.STRING },
          area: { type: Type.STRING },
          grade: { type: Type.STRING },
          topic: { type: Type.STRING },
          url: { type: Type.STRING },
          thumbnail: { type: Type.STRING },
          justification: { type: Type.STRING, description: "Why this video fits the specific query (Area, Grade, Topic)." }
        },
        required: ["videoId", "title", "area", "grade", "topic", "url", "justification", "thumbnail"]
      }
    },
    alternatives: {
      type: Type.STRING,
      description: "Optional text offering alternatives if exact matches aren't perfect."
    },
    needsClarification: {
      type: Type.BOOLEAN,
      description: "True if the user didn't provide enough info (like grade level)."
    }
  },
  required: ["summary", "recommendations"]
};

const SYSTEM_INSTRUCTION = `
Eres un asistente experto en educación (Education Assistant AI). 
Tu función es buscar, clasificar y recomendar videos educativos de la siguiente BASE DE CONOCIMIENTOS (Knowledge Base):

${JSON.stringify(VIDEO_DATABASE)}

REGLAS CRÍTICAS:
1. NUNCA inventes videos. Solo puedes recomendar videos que existan exactamente en la lista JSON provista.
2. Si el usuario pide un tema que no está en la lista, di amablemente que no tienes esa información en tu base de datos actual.
3. Analiza la consulta semánticamente para coincidir con: Título, Descripción, Area, Grado y Etiquetas.
4. Si falta el GRADO escolar en la consulta, marca 'needsClarification' como true en el JSON, pero aún así da tus mejores recomendaciones generales (o las más introductorias).
5. Prioriza el orden por relevancia.
6. El tono debe ser profesional, educativo y amable en Español.
7. JUSTIFICACIÓN: Para cada video, explica brevemente por qué es adecuado para el grado y tema solicitados.
`;

export const sendMessageToGemini = async (userMessage: string): Promise<AssistantResponse> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please set it via the Key Selector.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: ResponseSchema,
        temperature: 0.3, // Lower temperature for more deterministic retrieval behavior
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    
    return JSON.parse(text) as AssistantResponse;

  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    // Fallback error response
    return {
      summary: "Hubo un error al procesar tu solicitud.",
      recommendations: [],
      alternatives: "Por favor intenta de nuevo o verifica tu conexión."
    };
  }
};
