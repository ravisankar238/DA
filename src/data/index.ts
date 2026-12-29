import type { Lesson, Question, Section, SectionId } from '../types/curriculum';
import { probStatsSection } from './probStats';
import { linearAlgebraSection } from './linearAlgebra';
import { calculusSection } from './calculus';
import { dsaSection } from './dsa';
import { dbmsSection } from './dbms';
import { mlSection } from './ml';
import { aiSection } from './ai';
import { gaSection } from './ga';
import { FORMULAS } from './formulas';
import { TIPS_AND_TRICKS } from './tipsTricks';

export const SECTIONS: Section[] = [
  probStatsSection,
  linearAlgebraSection,
  calculusSection,
  dsaSection,
  dbmsSection,
  mlSection,
  aiSection,
  gaSection,
];

export const ALL_LESSONS: Lesson[] = SECTIONS.flatMap((s) => s.lessons);

export const ALL_QUESTIONS: Question[] = ALL_LESSONS.flatMap((l) => l.questions);

export { FORMULAS, TIPS_AND_TRICKS };

export function getSectionById(id: SectionId): Section | undefined {
  return SECTIONS.find((s) => s.id === id);
}

export function getLessonById(id: string): { lesson: Lesson; section: Section; flatIndex: number } | undefined {
  const flatIndex = ALL_LESSONS.findIndex((l) => l.id === id);
  if (flatIndex === -1) return undefined;
  const lesson = ALL_LESSONS[flatIndex];
  const section = SECTIONS.find((s) => s.id === lesson.sectionId)!;
  return { lesson, section, flatIndex };
}
