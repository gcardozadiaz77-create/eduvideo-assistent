export enum Area {
  MATEMATICAS = 'Matemáticas',
  CIENCIAS_NATURALES = 'Ciencias Naturales',
  CIENCIAS_SOCIALES = 'Ciencias Sociales',
  LENGUA = 'Lengua Castellana',
  INGLES = 'Inglés',
  INFORMATICA = 'Informática',
  OTRO = 'Otro'
}

export interface VideoResource {
  id: string;
  title: string;
  description: string;
  area: Area;
  grade: string;
  topic: string;
  tags: string[];
  url: string;
  thumbnail: string;
}

export interface Recommendation {
  videoId: string;
  title: string;
  area: string;
  grade: string;
  topic: string;
  url: string;
  thumbnail: string;
  justification: string;
}

export interface AssistantResponse {
  summary: string;
  recommendations: Recommendation[];
  alternatives?: string;
  needsClarification?: boolean;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface QuizData {
  title: string;
  questions: QuizQuestion[];
}

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  structuredResponse?: AssistantResponse;
  timestamp: number;
}