import { describe, expect, it } from "vitest";
import { gradeAnswer, normalizeAnswer } from "@/lib/grading";
import {
  computeHonestExamReadiness,
  computeNextSrsState,
  getMasteryBand,
  SRS_INTERVAL_MINUTES,
} from "@/lib/adaptive";
import { evaluateSpeakingTranscript } from "@/lib/speaking-evaluator";

describe("Grading Engine (MCQ & Free-text normalization)", () => {
  it("grades exact MCQ answers and rejects wrong ones", () => {
    expect(gradeAnswer("No, he isn't.", "No, he isn't.", null, "MCQ")).toBe(true);
    expect(gradeAnswer("Yes, he is.", "No, he isn't.", null, "MCQ")).toBe(false);
    expect(gradeAnswer("", "No, he isn't.", null, "MCQ")).toBe(false);
  });

  it("handles punctuation, casing, spacing and contractions on fill-in-the-blank / transformation", () => {
    expect(normalizeAnswer("  I've   NEVER played! ")).toBe("i've never played");
    expect(
      gradeAnswer("I have not finished yet.", "I haven't finished yet", null, "TRANSFORMATION")
    ).toBe(true);
    expect(
      gradeAnswer("didn't use to", "did not use to", JSON.stringify(["didn't use to"]), "FILL_BLANK")
    ).toBe(true);
  });

  it("rejects known Studocu broken grammar forms", () => {
    expect(gradeAnswer("I have never play", "I have never played", null, "ERROR_CORRECTION")).toBe(false);
    expect(gradeAnswer("fill up it", "fill it up", null, "ORDERING")).toBe(false);
    expect(gradeAnswer("spend time to help", "spend time helping", null, "ERROR_CORRECTION")).toBe(false);
  });
});

describe("Adaptive Learning & SRS Intervals (10m, 1d, 3d, 7d, 14d)", () => {
  it("never marks a vocabulary word MASTERED after only 1 or 2 correct reviews", () => {
    const now = new Date("2026-10-01T00:00:00Z");
    const pass1 = computeNextSrsState(0, 0, true, now);
    expect(pass1.status).toBe("LEARNING");
    expect(pass1.intervalLabel).toBe("10 phút");
    expect(pass1.nextReviewAt.getTime() - now.getTime()).toBe(SRS_INTERVAL_MINUTES[0] * 60_000);

    const pass2 = computeNextSrsState(pass1.stageIndex, pass1.consecutiveCorrect, true, now);
    expect(pass2.status).toBe("REVIEWING");
    expect(pass2.intervalLabel).toBe("1 ngày");

    const pass3 = computeNextSrsState(pass2.stageIndex, pass2.consecutiveCorrect, true, now);
    expect(pass3.status).toBe("MASTERED");
    expect(pass3.intervalLabel).toBe("3 ngày");
  });

  it("resets consecutive streak and schedules 10-minute retry upon lapse", () => {
    const now = new Date("2026-10-01T00:00:00Z");
    const lapse = computeNextSrsState(4, 4, false, now);
    expect(lapse.status).toBe("LEARNING");
    expect(lapse.consecutiveCorrect).toBe(0);
    expect(lapse.stageIndex).toBe(1);
    expect(lapse.intervalLabel).toBe("10 phút");
  });

  it("maps Mastery Score 0–100 to the exact 6 required bands", () => {
    expect(getMasteryBand(30).label).toBe("Mất gốc");
    expect(getMasteryBand(60).label).toBe("Chưa thành thạo");
    expect(getMasteryBand(78).label).toBe("Cần luyện thêm");
    expect(getMasteryBand(87).label).toBe("Đạt cơ bản");
    expect(getMasteryBand(92).label).toBe("Thành thạo");
    expect(getMasteryBand(98).label).toBe("Thành thạo cao");
  });

  it("computes honest 0 Exam Readiness when learner has no real assessments", () => {
    const readiness = computeHonestExamReadiness({
      skillMastery: { GRAMMAR: 0, VOCABULARY: 0, READING: 0, LISTENING: 0, SPEAKING: 0, speakingStatus: "NO_ATTEMPTS" },
      unitsMastered: 0,
      totalCompletedExams: 0,
      unresolvedMistakes: 0,
      distinctQuestionsAnswered: 0,
    });
    expect(readiness.score).toBe(0);
    expect(readiness.disclaimerVi).toContain("KHÔNG phải xác suất đỗ");
  });
});

describe("Speaking Evaluator (Honest Transcript-Only Rubric)", () => {
  it("detects ENT203 grammar traps and always includes acoustic disclaimer", () => {
    const res = evaluateSpeakingTranscript({
      transcript: "I would rather to stay home and spend time to help my family because I have never play games.",
      questionEn: "What would you rather do this weekend?",
      keywords: ["would rather", "stay home", "family"],
      basicAnswerEn: "I would rather stay home and spend time helping my family.",
      advancedAnswerEn: "I'd much rather stay home...",
      category: "PERSONAL_QA",
    });
    expect(res.grammarFeedback).toContain("Unit 2");
    expect(res.grammarFeedback).toContain("Unit 7");
    expect(res.grammarFeedback).toContain("Unit 1");
    expect(res.acousticDisclaimer).toContain("KHÔNG giả lập điểm phát âm âm học");
  });

  it("returns null score and PENDING_INSTRUCTOR status when teacher grading requested", () => {
    const res = evaluateSpeakingTranscript({
      transcript: "I use the Internet every day to study English and learn programming.",
      questionEn: "How often do you use the Internet?",
      keywords: ["use it to study"],
      basicAnswerEn: "I use the Internet every day.",
      advancedAnswerEn: "I go online daily...",
      category: "PERSONAL_QA",
      requestInstructorReview: true,
    });
    expect(res.rubricScore).toBeNull();
    expect(res.evaluationStatus).toBe("PENDING_INSTRUCTOR");
  });
});
