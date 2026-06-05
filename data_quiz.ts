
import { Question } from './types';
import { basicQuestions } from './quizzes/data_quiz_basics';
import { laravelQuestions } from './quizzes/data_quiz_laravel';
import { generalQuestions } from './quizzes/data_quiz_general';
import { questionsPart1 } from './quizzes/data_quiz_part1';
import { questionsPart2 } from './quizzes/data_quiz_part2';
import { questionsPart3 } from './quizzes/data_quiz_part3';
import { questionsPart4 } from './quizzes/data_quiz_part4';
import { questionsPart5 } from './quizzes/data_quiz_part5';
import { questionsPart6 } from './quizzes/data_quiz_part6';
import { questionsPart7 } from './quizzes/data_quiz_part7';
import { questionsPart8 } from './quizzes/data_quiz_part8';
import { questionsPart9 } from './quizzes/data_quiz_part9';
import { questionsPart10 } from './quizzes/data_quiz_part10';
import { questionsPart11 } from './quizzes/data_quiz_part11';
import { questionsPart12 } from './quizzes/data_quiz_part12';
import { questionsPart13 } from './quizzes/data_quiz_part13';
import { questionsPart14 } from './quizzes/data_quiz_part14';
import { questionsPart15 } from './quizzes/data_quiz_part15';
import { questionsPart16 } from './quizzes/data_quiz_part16';
import { questionsPart17 } from './quizzes/data_quiz_part17';
import { questionsPart18 } from './quizzes/data_quiz_part18';
import { questionsPart19 } from './quizzes/data_quiz_part19';
import { questionsPart20 } from './quizzes/data_quiz_part20'; 
import { roadmapFillQuestions } from './quizzes/data_quiz_roadmap_fill';
import { Chapter } from './types';

// Aggregating all questions from ALL parts
export const allQuestions: Question[] = [
  ...basicQuestions,
  ...laravelQuestions,
  ...generalQuestions,
  ...questionsPart1,
  ...questionsPart2,
  ...questionsPart3,
  ...questionsPart4,
  ...questionsPart5,
  ...questionsPart6,
  ...questionsPart7,
  ...questionsPart8,
  ...questionsPart9,
  ...questionsPart10,
  ...questionsPart11,
  ...questionsPart12,
  ...questionsPart13,
  ...questionsPart14,
  ...questionsPart15,
  ...questionsPart16,
  ...questionsPart17,
  ...questionsPart18,
  ...questionsPart19,
  ...questionsPart20, 
  ...roadmapFillQuestions 
];

// Helper to get random questions
export const getRandomQuestions = (count: number, pool: Question[] = allQuestions): Question[] => {
  const shuffled = [...pool].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

export const getQuestionsByTerm = (termId: string): Question[] => {
  return allQuestions.filter(q => q.termId === termId);
};

export const getQuestionsByChapter = (chapter: Chapter): Question[] => {
    return allQuestions.filter(q => q.chapter === chapter);
};
