import {
  ALL_GRAMMAR_QUESTIONS,
  ALL_LISTENING_LESSONS,
  ALL_READING_PASSAGES,
  ALL_SPEAKING_TOPICS,
  ALL_VOCABULARY,
  EXAM_TEMPLATES,
  GRAMMAR_TOPICS,
  MOCK_EXAM_QUESTIONS,
  SOURCE_DOCUMENTS,
  SPEAKING_LONG_TOPICS_30,
  SPEAKING_POSTERS_20,
  SPEAKING_QA_100,
  SPEAKING_ROLE_PLAYS_20,
  TEXTBOOK_BANK_QUESTIONS,
  TEXTBOOK_EXAM_TEMPLATES,
  UNITS_DATA,
  VOCABULARY_QUESTIONS,
} from "../src/data/knowledge-base";

const FORBIDDEN_CORRUPT_PATTERNS: Array<{ label: string; regex: RegExp }> = [
  { label: "have never play", regex: /\bhave never play\b/i },
  { label: "ever drink", regex: /\bever drink\b/i },
  { label: "champaign", regex: /\bchampaign\b/i },
  { label: "spend time to help", regex: /\bspend time to help\b/i },
  { label: "read to the book", regex: /\bread to the book\b/i },
  { label: "get usd to", regex: /\bget usd to\b/i },
  { label: "have tom got used", regex: /\bhave tom got used\b/i },
  { label: "google it :)", regex: /google it :\)/i },
  { label: "prefer kitchen to beef", regex: /\bprefer kitchen to beef\b/i },
  { label: "french artist leonardo da vinci", regex: /\bfrench artist leonardo da vinci\b/i },
  { label: "1486.6", regex: /1486\.6/i },
  { label: "first, we take a tour", regex: /\bfirst,\s*we take a tour\b/i },
];

function findForbidden(text: string): string | null {
  for (const p of FORBIDDEN_CORRUPT_PATTERNS) {
    if (p.regex.test(text)) return p.label;
  }
  return null;
}

function fail(msg: string, errors: string[]) {
  errors.push(msg);
}

function main() {
  const errors: string[] = [];

  // 1. Structural Quotas
  if (SOURCE_DOCUMENTS.length < 10) fail(`Expected >=10 source docs, got ${SOURCE_DOCUMENTS.length}`, errors);
  if (UNITS_DATA.length !== 10) fail(`Expected 10 units, got ${UNITS_DATA.length}`, errors);
  if (GRAMMAR_TOPICS.length < 21) fail(`Expected >=21 grammar topics, got ${GRAMMAR_TOPICS.length}`, errors);
  if (ALL_VOCABULARY.length < 250) fail(`Expected >=250 vocabulary entries, got ${ALL_VOCABULARY.length}`, errors);
  if (ALL_GRAMMAR_QUESTIONS.length < 300) fail(`Expected >=300 grammar Qs, got ${ALL_GRAMMAR_QUESTIONS.length}`, errors);
  if (VOCABULARY_QUESTIONS.length < 300) fail(`Expected >=300 vocabulary Qs, got ${VOCABULARY_QUESTIONS.length}`, errors);
  if (ALL_READING_PASSAGES.length < 30) fail(`Expected >=30 reading passages, got ${ALL_READING_PASSAGES.length}`, errors);
  if (ALL_LISTENING_LESSONS.length < 30) fail(`Expected >=30 listening lessons, got ${ALL_LISTENING_LESSONS.length}`, errors);

  const totalListeningQs = ALL_LISTENING_LESSONS.reduce((acc, l) => acc + l.questions.length, 0);
  if (totalListeningQs < 150) fail(`Expected >=150 listening Qs, got ${totalListeningQs}`, errors);

  if (SPEAKING_QA_100.length < 100) fail(`Expected >=100 speaking Q&A, got ${SPEAKING_QA_100.length}`, errors);
  if (SPEAKING_LONG_TOPICS_30.length < 30) fail(`Expected >=30 speaking long topics, got ${SPEAKING_LONG_TOPICS_30.length}`, errors);
  if (SPEAKING_ROLE_PLAYS_20.length < 20) fail(`Expected >=20 speaking role-plays, got ${SPEAKING_ROLE_PLAYS_20.length}`, errors);
  if (SPEAKING_POSTERS_20.length < 20) fail(`Expected >=20 speaking posters, got ${SPEAKING_POSTERS_20.length}`, errors);

  const finalMockTemplates = EXAM_TEMPLATES.filter((t) => t.examType === "FINAL_MOCK");
  if (finalMockTemplates.length < 5) fail(`Expected >=5 final mock templates, got ${finalMockTemplates.length}`, errors);

  const textbookTemplates = EXAM_TEMPLATES.filter((t) => t.examType === "TEXTBOOK_BANK");
  if (textbookTemplates.length < 10) fail(`Expected >=10 textbook bank templates, got ${textbookTemplates.length}`, errors);
  if (TEXTBOOK_BANK_QUESTIONS.length < 195) {
    fail(`Expected >=195 textbook exam bank questions, got ${TEXTBOOK_BANK_QUESTIONS.length}`, errors);
  }
  const expectedTbPools: Record<string, number> = {
    TB_MIDTERM_U1_U5: 30,
    TB_PROGRESS_U6_U10: 30,
    TB_FULL_1: 30,
    TB_FULL_2: 30,
    TB_FULL_3: 30,
    TB_BOOSTER_GRAMMAR: 25,
    TB_TRAPS: 20,
  };
  for (const [poolName, minCount] of Object.entries(expectedTbPools)) {
    const actual = TEXTBOOK_BANK_QUESTIONS.filter((q) => q.pool === poolName).length;
    if (actual < minCount) fail(`Textbook pool ${poolName} has only ${actual} questions (expected >=${minCount})`, errors);
  }

  // 2. Unit 1–10 Coverage checks
  for (let u = 1; u <= 10; u++) {
    if (!GRAMMAR_TOPICS.some((g) => g.unitId === u)) fail(`Missing GrammarTopic for Unit ${u}`, errors);
    if (!ALL_VOCABULARY.some((v) => v.unitId === u)) fail(`Missing Vocabulary for Unit ${u}`, errors);
    if (!ALL_GRAMMAR_QUESTIONS.some((q) => q.unitId === u)) fail(`Missing Grammar Qs for Unit ${u}`, errors);
    if (!VOCABULARY_QUESTIONS.some((q) => q.unitId === u)) fail(`Missing Vocab Qs for Unit ${u}`, errors);
    if (!ALL_READING_PASSAGES.some((p) => p.unitId === u)) fail(`Missing Reading passage for Unit ${u}`, errors);
    if (!ALL_LISTENING_LESSONS.some((l) => l.unitId === u)) fail(`Missing Listening lesson for Unit ${u}`, errors);
    if (!SPEAKING_QA_100.some((s) => s.unitId === u)) fail(`Missing Speaking Q&A for Unit ${u}`, errors);
    if (!SPEAKING_LONG_TOPICS_30.some((s) => s.unitId === u)) fail(`Missing Speaking Long-Turn for Unit ${u}`, errors);
    if (!SPEAKING_ROLE_PLAYS_20.some((s) => s.unitId === u)) fail(`Missing Speaking Role-Play for Unit ${u}`, errors);
    if (!SPEAKING_POSTERS_20.some((s) => s.unitId === u)) fail(`Missing Speaking Poster for Unit ${u}`, errors);
  }

  // 3. Grammar topics >=5 examples each
  for (const gt of GRAMMAR_TOPICS) {
    if (gt.examples.length < 5) fail(`GrammarTopic ${gt.code} has only ${gt.examples.length} examples (need >=5)`, errors);
    for (const ex of gt.examples) {
      const bad = findForbidden(ex.en);
      if (bad) fail(`Forbidden bad string '${bad}' found in GrammarTopic ${gt.code}`, errors);
    }
  }

  // 4. Vocabulary field completeness + clean strings
  const vocabCodes = new Set<string>();
  for (const v of ALL_VOCABULARY) {
    if (vocabCodes.has(v.code)) fail(`Duplicate vocab code: ${v.code}`, errors);
    vocabCodes.add(v.code);
    if (!v.ipa || !v.viPhonetic || !v.viMeaning || !v.exampleEn) {
      fail(`Incomplete vocabulary item: ${v.code} (${v.word})`, errors);
    }
    const badVocab = findForbidden(`${v.word} ${v.exampleEn} ${v.viMeaning}`);
    if (badVocab) fail(`Forbidden bad string '${badVocab}' in vocab ${v.code}`, errors);
  }

  // 5. All Questions Integrity (Uniqueness, Non-empty Answers/Explanations, MCQ option match, Zero Mock overlap)
  const readingQs = ALL_READING_PASSAGES.flatMap((p) =>
    p.questions.map((q) => ({ ...q, unitId: p.unitId, skill: "READING" as const, pool: "PRACTICE" as const }))
  );
  const listeningQs = ALL_LISTENING_LESSONS.flatMap((l) =>
    l.questions.map((q) => ({ ...q, unitId: l.unitId, skill: "LISTENING" as const, pool: "PRACTICE" as const }))
  );

  const allQuestions = [
    ...ALL_GRAMMAR_QUESTIONS,
    ...VOCABULARY_QUESTIONS,
    ...readingQs,
    ...listeningQs,
    ...TEXTBOOK_BANK_QUESTIONS,
    ...MOCK_EXAM_QUESTIONS,
  ];

  const seenQCodes = new Set<string>();
  const nonMockPrompts = new Set<string>();
  const mockPromptPerPool: Record<string, number> = {};

  for (const q of allQuestions) {
    if (seenQCodes.has(q.code)) fail(`Duplicate question code: ${q.code}`, errors);
    seenQCodes.add(q.code);

    if (!q.prompt?.trim()) fail(`Empty prompt on ${q.code}`, errors);
    if (!q.correctAnswer?.trim()) fail(`Empty correctAnswer on ${q.code}`, errors);
    if (!q.explanationVi?.trim()) fail(`Empty explanationVi on ${q.code}`, errors);

    if (["MCQ", "TRUE_FALSE", "TFNG"].includes(q.questionType)) {
      if (!q.options || q.options.length < 2) {
        fail(`Question ${q.code} (${q.questionType}) missing options`, errors);
      } else if (!q.options.includes(q.correctAnswer)) {
        fail(`Question ${q.code} correctAnswer '${q.correctAnswer}' is NOT in options [${q.options.join(" | ")}]`, errors);
      }
    }

    const badAns = findForbidden(q.correctAnswer);
    if (badAns) fail(`Forbidden bad string '${badAns}' in correctAnswer of ${q.code}`, errors);

    const normPrompt = q.prompt.trim().toLowerCase();
    if (q.pool.startsWith("MOCK_")) {
      mockPromptPerPool[q.pool] = (mockPromptPerPool[q.pool] || 0) + 1;
    } else {
      nonMockPrompts.add(normPrompt);
    }
  }

  // Verify Mock Tests have 30 distinct unseen questions each and ZERO overlap with practice bank!
  for (const pool of ["MOCK_1", "MOCK_2", "MOCK_3", "MOCK_4", "MOCK_5"]) {
    const count = mockPromptPerPool[pool] || 0;
    if (count < 30) fail(`Mock pool ${pool} has only ${count} unseen questions (expected >=30)`, errors);
  }
  const seenMockPrompts = new Set<string>();
  for (const mq of MOCK_EXAM_QUESTIONS) {
    const norm = mq.prompt.trim().toLowerCase();
    if (nonMockPrompts.has(norm)) fail(`Mock question ${mq.code} overlaps with non-mock practice prompt!`, errors);
    if (seenMockPrompts.has(norm)) fail(`Duplicate mock prompt across mocks on ${mq.code}`, errors);
    seenMockPrompts.add(norm);
  }

  // 6. Speaking Topics Integrity
  const speakingCodes = new Set<string>();
  for (const s of ALL_SPEAKING_TOPICS) {
    if (speakingCodes.has(s.code)) fail(`Duplicate speaking code: ${s.code}`, errors);
    speakingCodes.add(s.code);
    if (!s.questionEn || !s.basicAnswerEn || !s.advancedAnswerEn) {
      fail(`Incomplete speaking topic ${s.code}`, errors);
    }
    if (s.category === "POSTER" && !s.posterData) fail(`Poster topic ${s.code} missing posterData`, errors);
    if (s.category === "ROLE_PLAY" && (!s.rolePlayScript || s.rolePlayScript.length < 3)) {
      fail(`Role-play topic ${s.code} missing rolePlayScript`, errors);
    }
    const badSp = findForbidden(`${s.basicAnswerEn} ${s.advancedAnswerEn}`);
    if (badSp) fail(`Forbidden bad string '${badSp}' in speaking ${s.code}`, errors);
  }

  // 7. Grammar exercise type diversity (all 8 formats required by Section V.C)
  const grammarTypes = new Set(ALL_GRAMMAR_QUESTIONS.map((q) => q.questionType));
  const requiredGrammarTypes = [
    "MCQ",
    "FILL_BLANK",
    "ERROR_CORRECTION",
    "TRANSFORMATION",
    "ORDERING",
    "CONJUGATION",
    "COMPLETION",
    "VI_TO_EN",
  ];
  for (const rt of requiredGrammarTypes) {
    if (!grammarTypes.has(rt as never)) {
      fail(`Missing required Grammar exercise type: ${rt}`, errors);
    }
  }

  console.log("=== ENT203 KNOWLEDGE BASE INTEGRITY REPORT ===");
  console.log(`Source Documents:      ${SOURCE_DOCUMENTS.length}`);
  console.log(`Units:                 ${UNITS_DATA.length}`);
  console.log(`Grammar Topics:        ${GRAMMAR_TOPICS.length}`);
  console.log(`Vocabulary Entries:    ${ALL_VOCABULARY.length}`);
  console.log(`Grammar Questions:     ${ALL_GRAMMAR_QUESTIONS.length} (Types: ${Array.from(grammarTypes).join(", ")})`);
  console.log(`Vocabulary Questions:  ${VOCABULARY_QUESTIONS.length}`);
  console.log(`Reading Passages/Qs:   ${ALL_READING_PASSAGES.length} passages / ${readingQs.length} Qs`);
  console.log(`Listening Lessons/Qs:  ${ALL_LISTENING_LESSONS.length} lessons / ${listeningQs.length} Qs`);
  console.log(`Speaking Bank:         ${ALL_SPEAKING_TOPICS.length} total (${SPEAKING_QA_100.length} Q&A, ${SPEAKING_LONG_TOPICS_30.length} Long-Turn, ${SPEAKING_ROLE_PLAYS_20.length} Role-Plays, ${SPEAKING_POSTERS_20.length} Posters)`);
  console.log(`Textbook Exam Bank:    ${TEXTBOOK_BANK_QUESTIONS.length} fresh Qs across ${TEXTBOOK_EXAM_TEMPLATES.length} open Top Notch 2 Exam Sets`);
  console.log(`Unseen Final Mock Qs:  ${MOCK_EXAM_QUESTIONS.length} across ${finalMockTemplates.length} Final Mock Exams`);
  console.log(`Total Exam Templates:  ${EXAM_TEMPLATES.length}`);
  console.log(`TOTAL QUESTIONS BANK:  ${allQuestions.length}`);

  if (errors.length > 0) {
    console.error(`\nFAILED WITH ${errors.length} INTEGRITY ERRORS:`);
    for (const e of errors.slice(0, 40)) {
      console.error(` - ${e}`);
    }
    process.exit(1);
  }

  console.log("\nALL CONTENT INTEGRITY GATES PASSED 100% (0 ERRORS)!");
}

main();
