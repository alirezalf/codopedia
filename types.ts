
export enum Chapter {
  OOP = 'فصل ۱: مفاهیم پایه OOP',
  SOLID = 'فصل ۲: اصول طراحی (SOLID)',
  PATTERNS = 'فصل ۳: الگوهای طراحی (Design Patterns)',
  LARAVEL_CORE = 'فصل ۴: معماری لاراول (Laravel Core)',
  LARAVEL_ADVANCED = 'فصل ۵: رویدادها و صف‌ها (Events & Queues)',
  TESTING = 'فصل ۶: تست‌نویسی و تضمین کیفیت',
  GENERAL = 'فصل ۷: ابزارها و امنیت',
  PACKAGES = 'فصل ۸: پکیج‌های اکوسیستم لاراول',
  DATABASE = 'فصل ۹: پایگاه داده (Database)'
}

export interface Term {
  id: string;
  chapter: Chapter;
  titleEn: string;
  titleFa: string;
  abbreviation?: string;
  shortDefinition: string;
  deepExplanation: string;
  codeExample?: string;
  visualPrompt?: string; 
}

export type QuestionType = 'multiple-choice' | 'fill-blank';

export interface Question {
  id: string;
  termId: string; // To link with specific term
  chapter: Chapter;
  questionText: string;
  options: string[]; // 4 options
  correctOptionIndex: number; // 0-3
  type: QuestionType;
  explanation?: string; // New: Explanation for the correct answer
}

// --- NEW: Gamification & Progress Types ---

export interface UserNote {
  termId: string;
  content: string;
  updatedAt: number;
}

export interface LeitnerData {
  box: number; // 1 to 5
  nextReviewDate: number; // Timestamp
}

export interface UserProgress {
  xp: number;
  level: number;
  streakDays: number;
  lastVisitDate: string; // YYYY-MM-DD
  badges: string[]; // Array of badge IDs
  notes: Record<string, UserNote>; // termId -> Note
  leitner: Record<string, LeitnerData>; // termId -> LeitnerData
  completedTerms: string[];
  bookmarkedTerms: string[];
  settings: {
    zenMode: boolean;
    theme: 'light' | 'dark';
    codeTheme: 'dark' | 'light';
  }
}

export interface Badge {
  id: string;
  title: string;
  icon: string;
  description: string;
  condition: (progress: UserProgress) => boolean;
}
