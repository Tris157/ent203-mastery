export type SkillType = "GRAMMAR" | "VOCABULARY" | "READING" | "LISTENING" | "SPEAKING";

export type SourceType =
  | "SOURCE_DOCUMENT"
  | "CORRECTED_FROM_SOURCE"
  | "AI_AUTHORED"
  | "EXTERNAL_REFERENCE";

export type QuestionPool =
  | "PRACTICE"
  | "DIAGNOSTIC"
  | "MINI_TEST"
  | "MASTERY_TEST"
  | "RETEST"
  | "TB_MIDTERM_U1_U5"
  | "TB_PROGRESS_U6_U10"
  | "TB_FULL_1"
  | "TB_FULL_2"
  | "TB_FULL_3"
  | "TB_BOOSTER_GRAMMAR"
  | "TB_TRAPS"
  | "MOCK_1"
  | "MOCK_2"
  | "MOCK_3"
  | "MOCK_4"
  | "MOCK_5";

export type QuestionType =
  | "MCQ"
  | "FILL_BLANK"
  | "ERROR_CORRECTION"
  | "TRANSFORMATION"
  | "ORDERING"
  | "CONJUGATION"
  | "COMPLETION"
  | "VI_TO_EN"
  | "TRUE_FALSE"
  | "TFNG"
  | "MATCHING"
  | "DICTATION";

export type ErrorCategory =
  | "VERB_CONJUGATION"
  | "TENSE"
  | "PREPOSITION"
  | "STRUCTURE"
  | "VOCABULARY"
  | "READING"
  | "LISTENING"
  | "SPELLING"
  | "SPEAKING";

export interface SourceDocumentSeed {
  code: string;
  filename: string;
  title: string;
  pageCount: number;
  sizeBytes: number;
  levelAlignment: "ENT203_CORE" | "ENT203_SUPPLEMENTARY" | "OUT_OF_SCOPE" | "DUPLICATE";
  auditStatus: "VERIFIED" | "CORRECTED" | "DUPLICATE" | "MISSING";
  errorsFound: number;
  notes: string;
}

export interface UnitSeed {
  id: number;
  slug: string;
  title: string;
  vietnameseTitle: string;
  overview: string;
  objectives: string[];
  grammarSummary: string[];
  vocabThemes: string[];
  masteryThreshold: number;
}

export interface GrammarExample {
  en: string;
  vi: string;
  difficulty: "easy" | "medium" | "hard";
  components: Array<{ part: string; role: string; note: string }>;
}

export interface GrammarTopicSeed {
  code: string;
  unitId: number;
  title: string;
  vietnameseTitle: string;
  isBooster?: boolean;
  difficulty: number;
  concept: string;
  formula: string;
  usages: string[];
  signals: string[];
  examRecognition: string[];
  affirmativeForm: string;
  negativeForm: string;
  questionForm: string;
  specialCases: string[];
  memoryTips: string[];
  vietnameseTraps: string[];
  examples: GrammarExample[];
  sourceDoc: string;
  sourcePage: string;
  sourceType: SourceType;
}

export interface VocabularySeed {
  code: string;
  unitId: number;
  word: string;
  partOfSpeech: string;
  ipa: string;
  viPhonetic: string;
  viMeaning: string;
  exampleEn: string;
  exampleVi: string;
  collocations: string[];
  wordFamily: string[];
  synonyms: string[];
  antonyms: string[];
  confusableNote?: string;
  difficulty: number;
  sourceDoc: string;
  sourcePage: string;
  sourceType: SourceType;
}

export interface ReadingParagraph {
  id: string;
  en: string;
  vi: string;
  keywords: string[];
}

export interface ReadingGlossaryItem {
  term: string;
  ipa: string;
  vi: string;
  note: string;
}

export interface ReadingQuestionSeed {
  code: string;
  questionType: QuestionType;
  prompt: string;
  options?: string[];
  correctAnswer: string;
  acceptedAnswers?: string[];
  explanationVi: string;
  evidenceQuote: string;
  difficulty: number;
}

export interface ReadingPassageSeed {
  code: string;
  unitId: number;
  title: string;
  topic: string;
  difficulty: number;
  estimatedMinutes: number;
  paragraphs: ReadingParagraph[];
  glossary: ReadingGlossaryItem[];
  readingStrategyVi: string;
  sourceDoc: string;
  sourcePage: string;
  sourceType: SourceType;
  isPersonalStudyOnly: boolean;
  questions: ReadingQuestionSeed[];
}

export interface ListeningTurn {
  index: number;
  speaker: string;
  gender: "male" | "female";
  en: string;
  vi: string;
  keywords: string[];
}

export interface ListeningQuestionSeed {
  code: string;
  questionType: QuestionType;
  prompt: string;
  options?: string[];
  correctAnswer: string;
  acceptedAnswers?: string[];
  explanationVi: string;
  evidenceQuote: string;
  difficulty: number;
}

export interface ListeningLessonSeed {
  code: string;
  unitId: number;
  title: string;
  format: "DIALOGUE" | "MONOLOGUE" | "ANNOUNCEMENT" | "INTERVIEW";
  difficulty: number;
  scenarioVi: string;
  transcript: ListeningTurn[];
  questions: ListeningQuestionSeed[];
}

export interface PosterVisualData {
  posterType: string;
  bannerTitle: string;
  subtitle: string;
  accentColor: string;
  badge: string;
  highlights: Array<{ label: string; value: string }>;
  scheduleOrItems: Array<{ name: string; detail: string; priceOrTime: string }>;
  footerNote: string;
  examTaskPromptVi: string;
}

export interface SpeakingTopicSeed {
  code: string;
  unitId: number;
  category: "PERSONAL_QA" | "REFLEX_QA" | "EXTENSION_QA" | "LONG_TURN" | "ROLE_PLAY" | "POSTER";
  questionEn: string;
  questionVi: string;
  phoneticAid: string;
  basicAnswerEn: string;
  basicAnswerVi: string;
  basicPhonetic: string;
  advancedAnswerEn: string;
  advancedAnswerVi: string;
  grammarNotesVi: string;
  keywords: string[];
  followUps: string[];
  posterData?: PosterVisualData;
  rolePlayScript?: Array<{ role: string; en: string; vi: string }>;
  difficulty: number;
  sourceDoc: string;
  sourcePage: string;
  sourceType: SourceType;
}

export interface QuestionSeed {
  code: string;
  unitId: number;
  skill: SkillType;
  pool: QuestionPool;
  questionType: QuestionType;
  prompt: string;
  contextText?: string;
  options?: string[];
  correctAnswer: string;
  acceptedAnswers?: string[];
  explanationVi: string;
  formulaRef?: string;
  componentAnalysisVi?: string;
  distractorAnalysisVi?: string;
  evidenceQuote?: string;
  errorCategory: ErrorCategory;
  difficulty: number;
  grammarTopicCode?: string;
  vocabWordRef?: string;
  sourceDoc: string;
  sourcePage: string;
  sourceType: SourceType;
}
