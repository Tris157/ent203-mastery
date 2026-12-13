import { prisma } from "./prisma";

/**
 * Normalizes learner English/Vietnamese answers fairly for fill-in-the-blank,
 * transformation, ordering, error correction, conjugation, completion, and dictation.
 */
export function normalizeAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[‘’`]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, " ")
    .replace(/[.!?]+$/g, "")
    .replace(/\s+([,.;:!?])/g, "$1")
    .trim();
}

const CONTRACTION_EXPANSIONS: Array<[RegExp, string]> = [
  [/\bi'm\b/g, "i am"],
  [/\byou're\b/g, "you are"],
  [/\bhe's\b/g, "he is"],
  [/\bshe's\b/g, "she is"],
  [/\bit's\b/g, "it is"],
  [/\bwe're\b/g, "we are"],
  [/\bthey're\b/g, "they are"],
  [/\bi've\b/g, "i have"],
  [/\byou've\b/g, "you have"],
  [/\bwe've\b/g, "we have"],
  [/\bthey've\b/g, "they have"],
  [/\bi'd\b/g, "i would"],
  [/\byou'd\b/g, "you would"],
  [/\bhe'd\b/g, "he would"],
  [/\bshe'd\b/g, "she would"],
  [/\bwe'd\b/g, "we would"],
  [/\bthey'd\b/g, "they would"],
  [/\bi'll\b/g, "i will"],
  [/\byou'll\b/g, "you will"],
  [/\bhe'll\b/g, "he will"],
  [/\bshe'll\b/g, "she will"],
  [/\bwe'll\b/g, "we will"],
  [/\bthey'll\b/g, "they will"],
  [/\bdoesn't\b/g, "does not"],
  [/\bdon't\b/g, "do not"],
  [/\bdidn't\b/g, "did not"],
  [/\bisn't\b/g, "is not"],
  [/\baren't\b/g, "are not"],
  [/\bwasn't\b/g, "was not"],
  [/\bweren't\b/g, "were not"],
  [/\bhaven't\b/g, "have not"],
  [/\bhasn't\b/g, "has not"],
  [/\bwon't\b/g, "will not"],
  [/\bwouldn't\b/g, "would not"],
  [/\bcan't\b/g, "cannot"],
  [/\bcouldn't\b/g, "could not"],
  [/\bshouldn't\b/g, "should not"],
  [/\bmustn't\b/g, "must not"],
];

export function expandContractions(norm: string): string {
  let out = norm;
  for (const [pattern, replacement] of CONTRACTION_EXPANSIONS) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

export function gradeAnswer(
  submitted: string,
  correctAnswer: string,
  acceptedAnswersJson?: string | null,
  questionType?: string
): boolean {
  const userNorm = normalizeAnswer(submitted || "");
  if (!userNorm) return false;

  const candidates = new Set<string>([normalizeAnswer(correctAnswer)]);
  if (acceptedAnswersJson) {
    try {
      const parsed = JSON.parse(acceptedAnswersJson);
      if (Array.isArray(parsed)) {
        for (const item of parsed) {
          if (typeof item === "string" && item.trim()) {
            candidates.add(normalizeAnswer(item));
          }
        }
      }
    } catch {
      // Ignore malformed JSON gracefully
    }
  }

  if (candidates.has(userNorm)) return true;

  // For free-text formats (not strict MCQ/TF), allow equivalent contraction expansions
  if (questionType && !["MCQ", "TRUE_FALSE", "TFNG"].includes(questionType)) {
    const userExpanded = expandContractions(userNorm);
    for (const c of candidates) {
      if (expandContractions(c) === userExpanded) return true;
    }
  }

  return false;
}

export interface SmartFeedbackResult {
  questionId: string;
  questionCode: string;
  isCorrect: boolean;
  userAnswer: string;
  correctAnswer: string;
  whyWrongVi: string | null;
  explanationVi: string;
  formulaRef: string | null;
  componentAnalysisVi: string | null;
  distractorAnalysisVi: string | null;
  evidenceQuote: string | null;
  mistakeSaved: boolean;
  mistakeResolvedNow: boolean;
  similarRetryQuestion: {
    id: string;
    code: string;
    prompt: string;
    questionType: string;
    options: string[] | null;
    unitId: number;
    skill: string;
    difficulty: number;
  } | null;
}

/**
 * Grades a learner answer, persists UserAnswer, updates Mistake Book (saving new/repeat errors OR
 * advancing resolution when answering a DIFFERENT equivalent question in FIX_WEAKNESS / RETEST mode),
 * and selects a similar follow-up question when wrong.
 */
export async function submitAndCoachAnswer(params: {
  userId: string;
  questionId: string;
  submittedText: string;
  mode?: "PRACTICE" | "RETEST" | "FIX_WEAKNESS";
  timeSpentSec?: number;
  targetMistakeId?: string;
}): Promise<SmartFeedbackResult> {
  const question = await prisma.question.findUnique({
    where: { id: params.questionId },
    include: { grammarTopic: true },
  });
  if (!question) {
    throw new Error("Question not found");
  }

  const isCorrect = gradeAnswer(
    params.submittedText,
    question.correctAnswer,
    question.acceptedAnswersJson,
    question.questionType
  );

  const mode = params.mode || "PRACTICE";

  await prisma.userAnswer.create({
    data: {
      userId: params.userId,
      questionId: question.id,
      mode,
      submittedText: params.submittedText,
      isCorrect,
      timeSpentSec: params.timeSpentSec || 0,
    },
  });

  let mistakeSaved = false;
  let mistakeResolvedNow = false;

  if (!isCorrect) {
    const topicLabel =
      question.grammarTopic?.title ||
      question.vocabWordRef ||
      `Unit ${question.unitId} — ${question.skill}`;

    await prisma.mistake.upsert({
      where: { userId_questionId: { userId: params.userId, questionId: question.id } },
      update: {
        userWrongAnswer: params.submittedText || "(Bỏ trống)",
        mistakeCount: { increment: 1 },
        resolved: false,
        retestCorrectCount: 0,
        retestQuestionIdsJson: "[]",
        resolvedAt: null,
        lastOccurredAt: new Date(),
      },
      create: {
        userId: params.userId,
        questionId: question.id,
        unitId: question.unitId,
        skill: question.skill,
        topic: topicLabel,
        formulaRef: question.formulaRef,
        errorCategory: question.errorCategory,
        userWrongAnswer: params.submittedText || "(Bỏ trống)",
        correctAnswer: question.correctAnswer,
        reasonVi: question.explanationVi,
        mistakeCount: 1,
        retestCorrectCount: 0,
        retestQuestionIdsJson: "[]",
        resolved: false,
      },
    });
    mistakeSaved = true;
  } else {
    // If learner answered correctly in FIX_WEAKNESS or RETEST, only count DIFFERENT equivalent questions toward resolving mistakes!
    if (params.targetMistakeId) {
      const m = await prisma.mistake.findFirst({
        where: { id: params.targetMistakeId, userId: params.userId, resolved: false },
      });
      if (m && m.questionId !== question.id) {
        const passedIds: string[] = JSON.parse(m.retestQuestionIdsJson || "[]");
        if (!passedIds.includes(question.id)) {
          passedIds.push(question.id);
          const nextCount = passedIds.length;
          const nowResolved = nextCount >= 2;
          await prisma.mistake.update({
            where: { id: m.id },
            data: {
              retestCorrectCount: nextCount,
              retestQuestionIdsJson: JSON.stringify(passedIds),
              lastReviewedAt: new Date(),
              resolved: nowResolved,
              resolvedAt: nowResolved ? new Date() : null,
            },
          });
          mistakeResolvedNow = nowResolved;
        }
      }
    } else if (mode === "FIX_WEAKNESS" || mode === "RETEST") {
      // Advance any unresolved mistake in the same unit + skill/category whose original questionId != current question.id
      const matchingMistakes = await prisma.mistake.findMany({
        where: {
          userId: params.userId,
          unitId: question.unitId,
          skill: question.skill,
          resolved: false,
          NOT: { questionId: question.id },
        },
        take: 3,
      });
      for (const m of matchingMistakes) {
        const passedIds: string[] = JSON.parse(m.retestQuestionIdsJson || "[]");
        if (!passedIds.includes(question.id)) {
          passedIds.push(question.id);
          const nowResolved = passedIds.length >= 2;
          await prisma.mistake.update({
            where: { id: m.id },
            data: {
              retestCorrectCount: passedIds.length,
              retestQuestionIdsJson: JSON.stringify(passedIds),
              lastReviewedAt: new Date(),
              resolved: nowResolved,
              resolvedAt: nowResolved ? new Date() : null,
            },
          });
          if (nowResolved) mistakeResolvedNow = true;
        }
      }
    }
  }

  // Pick a similar follow-up retry question (different ID, same unit & skill, preferably same grammar topic, NEVER from final mock pools!)
  let similarRetryQuestion: SmartFeedbackResult["similarRetryQuestion"] = null;
  if (!isCorrect) {
    const similar = await prisma.question.findFirst({
      where: {
        published: true,
        verificationStatus: "VERIFIED",
        unitId: question.unitId,
        skill: question.skill,
        NOT: {
          OR: [
            { id: question.id },
            { pool: { startsWith: "MOCK_" } },
          ],
        },
        ...(question.grammarTopicId ? { grammarTopicId: question.grammarTopicId } : {}),
      },
      orderBy: { difficulty: "asc" },
    });

    const fallbackSimilar =
      similar ||
      (await prisma.question.findFirst({
        where: {
          published: true,
          verificationStatus: "VERIFIED",
          unitId: question.unitId,
          skill: question.skill,
          NOT: {
            OR: [
              { id: question.id },
              { pool: { startsWith: "MOCK_" } },
            ],
          },
        },
      }));

    if (fallbackSimilar) {
      similarRetryQuestion = {
        id: fallbackSimilar.id,
        code: fallbackSimilar.code,
        prompt: fallbackSimilar.prompt,
        questionType: fallbackSimilar.questionType,
        options: fallbackSimilar.optionsJson ? JSON.parse(fallbackSimilar.optionsJson) : null,
        unitId: fallbackSimilar.unitId,
        skill: fallbackSimilar.skill,
        difficulty: fallbackSimilar.difficulty,
      };
    }
  }

  const whyWrongVi = isCorrect
    ? null
    : `Bạn đã chọn/điền "${params.submittedText || "(Bỏ trống)"}", chưa khớp với đáp án chuẩn "${question.correctAnswer}". ${question.explanationVi}`;

  return {
    questionId: question.id,
    questionCode: question.code,
    isCorrect,
    userAnswer: params.submittedText,
    correctAnswer: question.correctAnswer,
    whyWrongVi,
    explanationVi: question.explanationVi,
    formulaRef: question.formulaRef,
    componentAnalysisVi: question.componentAnalysisVi,
    distractorAnalysisVi: question.distractorAnalysisVi,
    evidenceQuote: question.evidenceQuote,
    mistakeSaved,
    mistakeResolvedNow,
    similarRetryQuestion,
  };
}
