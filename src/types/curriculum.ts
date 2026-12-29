export type SectionId =
  | 'prob-stats'
  | 'linear-algebra'
  | 'calculus'
  | 'dsa'
  | 'dbms'
  | 'ml'
  | 'ai'
  | 'ga';

export type LabId =
  | 'prob-dist'
  | 'linear-algebra'
  | 'calculus-opt'
  | 'dsa-algo'
  | 'sql-sandbox'
  | 'ml-playground'
  | 'ai-search';

export type QuestionType = 'MCQ' | 'MSQ' | 'NAT';

export interface LessonBlock {
  type:
    | 'heading'
    | 'subheading'
    | 'paragraph'
    | 'math'
    | 'list'
    | 'ordered-list'
    | 'callout'
    | 'code'
    | 'table'
    | 'example'
    | 'lab'
    | 'key-points';
  title?: string;
  content?: string;
  items?: string[];
  variant?: 'intuition' | 'definition' | 'trap' | 'tip' | 'theorem';
  language?: string;
  headers?: string[];
  rows?: string[][];
  problem?: string;
  solution?: string;
  answer?: string;
  labId?: LabId;
  caption?: string;
}

export interface Question {
  id: string;
  sectionId: SectionId;
  lessonId: string;
  type: QuestionType;
  marks: 1 | 2;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  prompt: string;
  options?: string[];
  /** For MCQ: single index string e.g. '1'. For MSQ: sorted indices e.g. [0,2]. For NAT: numeric value. */
  correctAnswer: number | number[] | string;
  /** Tolerance for NAT grading, defaults to 0.05 */
  natTolerance?: number;
  explanation: string;
  yearTag?: string;
}

export interface Lesson {
  id: string;
  sectionId: SectionId;
  number: string;
  title: string;
  summary: string;
  estimatedMinutes: number;
  weightage: 'High' | 'Medium' | 'Core';
  syllabusTags: string[];
  objectives: string[];
  blocks: LessonBlock[];
  questions: Question[];
}

export interface Section {
  id: SectionId;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  examWeight: string;
  color: string;
  colorSoft: string;
  iconName: string;
  lessons: Lesson[];
}

export interface FormulaItem {
  id: string;
  sectionId: SectionId;
  topic: string;
  name: string;
  latex: string;
  note?: string;
}

export type TipCategory = 'Shortcut' | 'Trap' | 'Strategy' | 'Memory Aid' | 'Time Saver';

export interface TipItem {
  id: string;
  sectionId: SectionId | 'exam';
  category: TipCategory;
  impact: 'Essential' | 'High' | 'Bonus';
  title: string;
  summary: string;
  detail: string;
  example?: string;
  lessonId?: string;
}

export interface QuizAttemptRecord {
  questionId: string;
  sectionId: SectionId;
  lessonId: string;
  correct: boolean;
  timestamp: number;
}

export interface UserProgress {
  completedLessons: string[];
  bookmarkedLessons: string[];
  savedTips: string[];
  notes: Record<string, string>;
  attempts: QuizAttemptRecord[];
  lastLessonId?: string;
  streakDays: number;
  lastStudyDate?: string;
  theme: 'light' | 'dark';
}
