import { describe, expect, it } from "vitest";
import { signSessionToken, verifySessionToken } from "@/lib/auth";
import { sanitizeExamQuestionForActiveAttempt } from "@/lib/exam-engine";
import {
  ALL_GRAMMAR_QUESTIONS,
  ALL_LISTENING_LESSONS,
  ALL_READING_PASSAGES,
  ALL_SPEAKING_TOPICS,
  ALL_VOCABULARY,
  EXAM_TEMPLATES,
  GRAMMAR_TOPICS,
  MOCK_EXAM_QUESTIONS,
  SPEAKING_LONG_TOPICS_30,
  SPEAKING_POSTERS_20,
  SPEAKING_QA_100,
  SPEAKING_ROLE_PLAYS_20,
  TEXTBOOK_BANK_QUESTIONS,
  TEXTBOOK_EXAM_TEMPLATES,
  VOCABULARY_QUESTIONS,
} from "@/data/knowledge-base";

describe("Authentication & Exam API Security", () => {
  it("signs, verifies, and rejects tampered or expired HMAC session tokens", () => {
    const token = signSessionToken({
      userId: "user_123",
      role: "ADMIN",
      exp: Date.now() + 60_000,
    });
    const verified = verifySessionToken(token);
    expect(verified?.userId).toBe("user_123");
    expect(verified?.role).toBe("ADMIN");

    // Tamper signature
    expect(verifySessionToken(`${token}tamper`)).toBeNull();

    // Expired token
    const expired = signSessionToken({
      userId: "user_123",
      role: "ADMIN",
      exp: Date.now() - 1000,
    });
    expect(verifySessionToken(expired)).toBeNull();
  });

  it("strips correctAnswer, acceptedAnswers, explanationVi and evidenceQuote from active exam payloads", () => {
    const rawQuestion = {
      id: "q_1",
      code: "MOCK_1-Q01",
      unitId: 1,
      skill: "GRAMMAR",
      questionType: "MCQ",
      prompt: "Have you ever ______ pho?",
      contextText: null,
      optionsJson: JSON.stringify(["eat", "ate", "eaten", "eating"]),
      difficulty: 2,
      correctAnswer: "eaten",
      acceptedAnswersJson: JSON.stringify(["eaten"]),
      explanationVi: "Present Perfect uses V3.",
      evidenceQuote: "Unit 1 p.4",
    };

    const sanitized = sanitizeExamQuestionForActiveAttempt(rawQuestion) as Record<string, unknown>;
    expect(sanitized.id).toBe("q_1");
    expect(sanitized.options).toEqual(["eat", "ate", "eaten", "eating"]);
    expect("correctAnswer" in sanitized).toBe(false);
    expect("acceptedAnswersJson" in sanitized).toBe(false);
    expect("explanationVi" in sanitized).toBe(false);
    expect("evidenceQuote" in sanitized).toBe(false);
  });
});

describe("Knowledge Base Content Minimums & Uniqueness", () => {
  it("meets all prompt minimum content quotas across Units 1–10", () => {
    expect(GRAMMAR_TOPICS.length).toBeGreaterThanOrEqual(21);
    expect(ALL_VOCABULARY.length).toBeGreaterThanOrEqual(250);
    expect(ALL_GRAMMAR_QUESTIONS.length).toBeGreaterThanOrEqual(300);
    expect(VOCABULARY_QUESTIONS.length).toBeGreaterThanOrEqual(300);
    expect(ALL_READING_PASSAGES.length).toBeGreaterThanOrEqual(30);
    expect(ALL_LISTENING_LESSONS.length).toBeGreaterThanOrEqual(30);
    expect(ALL_LISTENING_LESSONS.reduce((s, l) => s + l.questions.length, 0)).toBeGreaterThanOrEqual(150);
    expect(SPEAKING_QA_100.length).toBeGreaterThanOrEqual(100);
    expect(SPEAKING_LONG_TOPICS_30.length).toBeGreaterThanOrEqual(30);
    expect(SPEAKING_ROLE_PLAYS_20.length).toBeGreaterThanOrEqual(20);
    expect(SPEAKING_POSTERS_20.length).toBeGreaterThanOrEqual(20);
    expect(ALL_SPEAKING_TOPICS.length).toBeGreaterThanOrEqual(170);
    expect(TEXTBOOK_BANK_QUESTIONS.length).toBeGreaterThanOrEqual(195);
    expect(TEXTBOOK_EXAM_TEMPLATES.length).toBeGreaterThanOrEqual(10);
    expect(TEXTBOOK_EXAM_TEMPLATES.every((t) => !t.requiresMasteryGate)).toBe(true);
    expect(EXAM_TEMPLATES.filter((t) => t.examType === "TEXTBOOK_BANK").length).toBeGreaterThanOrEqual(10);
    expect(EXAM_TEMPLATES.filter((t) => t.examType === "FINAL_MOCK").length).toBeGreaterThanOrEqual(5);
  });

  it("ensures all 5 Final Mock pools have ZERO prompt overlap with non-mock practice & textbook bank questions", () => {
    const practicePrompts = new Set([
      ...ALL_GRAMMAR_QUESTIONS.map((q) => q.prompt.trim().toLowerCase()),
      ...VOCABULARY_QUESTIONS.map((q) => q.prompt.trim().toLowerCase()),
      ...ALL_READING_PASSAGES.flatMap((p) => p.questions.map((q) => q.prompt.trim().toLowerCase())),
      ...ALL_LISTENING_LESSONS.flatMap((l) => l.questions.map((q) => q.prompt.trim().toLowerCase())),
      ...TEXTBOOK_BANK_QUESTIONS.map((q) => q.prompt.trim().toLowerCase()),
    ]);

    for (const mq of MOCK_EXAM_QUESTIONS) {
      expect(practicePrompts.has(mq.prompt.trim().toLowerCase())).toBe(false);
    }
  });
});
