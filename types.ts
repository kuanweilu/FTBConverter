export enum UserRole {
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT',
  NONE = 'NONE'
}

export enum ProcessingStep {
  IDLE = 'IDLE',
  TRANSCRIBING = 'TRANSCRIBING',
  MAPPING_CURRICULUM = 'MAPPING_CURRICULUM', // 108課綱對應
  DB_MATCHING = 'DB_MATCHING', // 資料庫題庫對應
  GENERATING_CONTENT = 'GENERATING_CONTENT', // 濃縮題目
  COMPLETED = 'COMPLETED'
}

export interface Question {
  id: string;
  type: 'MCQ' | 'SHORT';
  content: string;
  options?: string[];
  answer: string;
  explanation: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  source: string; // e.g., "108 翰林版", "110 建中段考"
  curriculumCode: string; // e.g., "N-10-1"
}

export interface VideoModule {
  id: string;
  title: string;
  url: string; // Placeholder or actual URL
  transcript: string;
  curriculumTags: string[]; // e.g., ["Math", "Trigonometry", "G-10-1"]
  questions: Question[];
  summary: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}