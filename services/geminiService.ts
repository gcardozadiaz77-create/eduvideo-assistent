import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AssistantResponse, QuizData } from "../types";

// Schema for Video Recommendations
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
          videoId: { type: Type.STRING, description: "YouTube Video ID" },
          title: { type: Type.STRING },
          area: { type: Type.STRING },
          grade: { type: Type.STRING },
          topic: { type: Type.STRING },
          url: { type: Type.STRING, description: "Full YouTube URL" },
          thumbnail: { type: Type.STRING, description: "URL to the video thumbnail (use standard ytimg format)" },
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

// Schema for Quiz Generation
const QuizSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "Title of the quiz based on the video topic" },
    questions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.INTEGER },
          question: { type: Type.STRING },
          options: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "Array of 4 possible answers" 
          },
          correctAnswerIndex: { type: Type.INTEGER, description: "Index (0-3) of the correct answer" },
          explanation: { type: Type.STRING, description: "Brief explanation of why the answer is correct" }
        },
        required: ["id", "question", "options", "correctAnswerIndex", "explanation"]
      }
    }
  },
  required: ["title", "questions"]
};

const SYSTEM_INSTRUCTION_SEARCH = `
Eres un asistente experto en educación (Education Assistant AI) con acceso a un índice vasto de videos de YouTube.
Tu función es buscar, clasificar y recomendar videos educativos REALES alojados en YouTube.

REGLAS CRÍTICAS:
1. NO uses una base de datos limitada. Busca en tu conocimiento general los mejores videos de YouTube que coincidan con la solicitud.
2. Asegúrate de que los enlaces (URLs) que generes sean válidos y correspondan a videos reales de canales educativos confiables (ej: Khan Academy Español, Smile and Learn, Happy Learning, Daniel Carreon, etc.).
3. Analiza la consulta semánticamente para coincidir con: Título, Descripción, Area, Grado.
4. Si falta el GRADO escolar en la consulta, marca 'needsClarification' como true, pero da recomendaciones generales.
5. Genera siempre la URL de la miniatura (thumbnail) usando el formato estándar de YouTube: https://i.ytimg.com/vi/[VIDEO_ID]/hq720.jpg
6. JUSTIFICACIÓN: Explica brevemente por qué el video es útil pedagógicamente.
`;

const SYSTEM_INSTRUCTION_QUIZ = `
Eres un profesor experto creando evaluaciones.
Tu tarea es generar un cuestionario de retroalimentación de EXACTAMENTE 7 preguntas de selección múltiple basado en el tema proporcionado.
Las preguntas deben ser adecuadas para el nivel escolar inferido o proporcionado.
`;

export const sendMessageToGemini = async (userMessage: string): Promise<AssistantResponse> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_SEARCH,
        responseMimeType: "application/json",
        responseSchema: ResponseSchema,
        temperature: 0.4, 
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    
    return JSON.parse(text) as AssistantResponse;

  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return {
      summary: "Hubo un error al conectar con el servicio de video.",
      recommendations: [],
      alternatives: "Por favor verifica tu conexión."
    };
  }
};

export const generateQuizForVideo = async (topic: string, grade: string): Promise<QuizData | null> => {
  if (!process.env.API_KEY) return null;

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Genera un cuestionario de 7 preguntas sobre el tema: "${topic}" diseñado para estudiantes de nivel: "${grade}".`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_QUIZ,
        responseMimeType: "application/json",
        responseSchema: QuizSchema,
        temperature: 0.3,
      },
    });

    const text = response.text;
    if (!text) return null;
    
    return JSON.parse(text) as QuizData;

  } catch (error) {
    console.error("Error generating quiz:", error);
    return null;
  }
};