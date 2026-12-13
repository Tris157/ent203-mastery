export * from "./types";
export { SOURCE_DOCUMENTS, UNITS_DATA } from "./units";
export { GRAMMAR_TOPICS } from "./grammar-topics";
export { VOCABULARY_U1_U5 } from "./vocabulary-u1-u5";
export { VOCABULARY_U6_U10 } from "./vocabulary-u6-u10";
export { GRAMMAR_QUESTIONS_U1_U5 } from "./grammar-questions-u1-u5";
export { GRAMMAR_QUESTIONS_U6_U10 } from "./grammar-questions-u6-u10";
export { VOCABULARY_QUESTIONS } from "./vocab-questions";
export { READING_PASSAGES_1_10 } from "./reading-passages-1-10";
export { READING_PASSAGES_11_20 } from "./reading-passages-11-20";
export { READING_PASSAGES_AI_21_30 } from "./reading-passages-21-30";
export { LISTENING_LESSONS_U1_U5 } from "./listening-lessons-u1-u5";
export { LISTENING_LESSONS_U6_U10 } from "./listening-lessons-u6-u10";
export { SPEAKING_QA_100 } from "./speaking-qa";
export {
  SPEAKING_LONG_TOPICS_30,
  SPEAKING_ROLE_PLAYS_20,
  SPEAKING_POSTERS_20,
} from "./speaking-tasks-and-posters";
export { MOCK_EXAM_QUESTIONS } from "./mock-exams";
export type { ExamTemplateSeed } from "./mock-exams";
export { TEXTBOOK_BANK_QUESTIONS, TEXTBOOK_EXAM_TEMPLATES } from "./textbook-exam-bank";

import { VOCABULARY_U1_U5 } from "./vocabulary-u1-u5";
import { VOCABULARY_U6_U10 } from "./vocabulary-u6-u10";
import { GRAMMAR_QUESTIONS_U1_U5 } from "./grammar-questions-u1-u5";
import { GRAMMAR_QUESTIONS_U6_U10 } from "./grammar-questions-u6-u10";
import { READING_PASSAGES_1_10 } from "./reading-passages-1-10";
import { READING_PASSAGES_11_20 } from "./reading-passages-11-20";
import { READING_PASSAGES_AI_21_30 } from "./reading-passages-21-30";
import { LISTENING_LESSONS_U1_U5 } from "./listening-lessons-u1-u5";
import { LISTENING_LESSONS_U6_U10 } from "./listening-lessons-u6-u10";
import { SPEAKING_QA_100 } from "./speaking-qa";
import {
  SPEAKING_LONG_TOPICS_30,
  SPEAKING_ROLE_PLAYS_20,
  SPEAKING_POSTERS_20,
} from "./speaking-tasks-and-posters";
import { EXAM_TEMPLATES as BASE_EXAM_TEMPLATES } from "./mock-exams";
import { TEXTBOOK_EXAM_TEMPLATES } from "./textbook-exam-bank";

export const EXAM_TEMPLATES = [...BASE_EXAM_TEMPLATES, ...TEXTBOOK_EXAM_TEMPLATES];

export const ALL_VOCABULARY = [...VOCABULARY_U1_U5, ...VOCABULARY_U6_U10];
export const ALL_GRAMMAR_QUESTIONS = [...GRAMMAR_QUESTIONS_U1_U5, ...GRAMMAR_QUESTIONS_U6_U10];
export const ALL_READING_PASSAGES = [
  ...READING_PASSAGES_1_10,
  ...READING_PASSAGES_11_20,
  ...READING_PASSAGES_AI_21_30,
];
export const ALL_LISTENING_LESSONS = [...LISTENING_LESSONS_U1_U5, ...LISTENING_LESSONS_U6_U10];
export const ALL_SPEAKING_TOPICS = [
  ...SPEAKING_QA_100,
  ...SPEAKING_LONG_TOPICS_30,
  ...SPEAKING_ROLE_PLAYS_20,
  ...SPEAKING_POSTERS_20,
];
