import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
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
  TEXTBOOK_BANK_QUESTIONS,
  UNITS_DATA,
  VOCABULARY_QUESTIONS,
} from "../src/data/knowledge-base";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding ENT203 Mastery SQLite Database...");

  // 1. Default Learner & Admin Accounts (idempotent upsert)
  const adminEmail = process.env.ADMIN_EMAIL || "admin@ent203.fpt.local";
  const adminPassword = process.env.ADMIN_PASSWORD || "ENT203Admin@2026!";
  const studentEmail = "student@ent203.fpt.local";
  const studentPassword = "Student@2026!";

  const [adminHash, studentHash] = await Promise.all([
    bcrypt.hash(adminPassword, 10),
    bcrypt.hash(studentPassword, 10),
  ]);

  const adminUser = await prisma.user.upsert({
    where: { email: adminEmail },
    update: { name: "ENT203 Curriculum Admin", role: "ADMIN" },
    create: {
      email: adminEmail,
      name: "ENT203 Curriculum Admin",
      passwordHash: adminHash,
      role: "ADMIN",
      dailyGoalMins: 60,
      themePreference: "system",
    },
  });

  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 21);

  const studentUser = await prisma.user.upsert({
    where: { email: studentEmail },
    update: { name: "FPT ENT203 Learner" },
    create: {
      email: studentEmail,
      name: "FPT ENT203 Learner",
      passwordHash: studentHash,
      role: "LEARNER",
      targetExamDate: targetDate,
      dailyGoalMins: 45,
      themePreference: "system",
      diagnosticDone: false,
    },
  });

  // 2. Source Documents (10 audited records)
  for (const doc of SOURCE_DOCUMENTS) {
    await prisma.sourceDocument.upsert({
      where: { code: doc.code },
      update: {
        filename: doc.filename,
        title: doc.title,
        pageCount: doc.pageCount,
        sizeBytes: doc.sizeBytes,
        levelAlignment: doc.levelAlignment,
        auditStatus: doc.auditStatus,
        errorsFound: doc.errorsFound,
        notes: doc.notes,
      },
      create: doc,
    });
  }

  // 3. Units 1–10 + 5 Structured Lessons per Unit (50 Lessons)
  for (const u of UNITS_DATA) {
    await prisma.unit.upsert({
      where: { id: u.id },
      update: {
        slug: u.slug,
        title: u.title,
        vietnameseTitle: u.vietnameseTitle,
        overview: u.overview,
        objectivesJson: JSON.stringify(u.objectives),
        grammarSummaryJson: JSON.stringify(u.grammarSummary),
        vocabThemesJson: JSON.stringify(u.vocabThemes),
        masteryThreshold: u.masteryThreshold,
        orderIndex: u.id,
      },
      create: {
        id: u.id,
        slug: u.slug,
        title: u.title,
        vietnameseTitle: u.vietnameseTitle,
        overview: u.overview,
        objectivesJson: JSON.stringify(u.objectives),
        grammarSummaryJson: JSON.stringify(u.grammarSummary),
        vocabThemesJson: JSON.stringify(u.vocabThemes),
        masteryThreshold: u.masteryThreshold,
        orderIndex: u.id,
      },
    });

    const existingLessons = await prisma.lesson.count({ where: { unitId: u.id } });
    if (existingLessons === 0) {
      await prisma.lesson.createMany({
        data: [
          {
            unitId: u.id,
            skill: "GRAMMAR",
            title: `Unit ${u.id} Grammar: ${u.grammarSummary[0]}`,
            summary: u.grammarSummary.join(" • "),
            orderIndex: 1,
            estimatedMinutes: 25,
            sourceType: "CORRECTED_FROM_SOURCE",
          },
          {
            unitId: u.id,
            skill: "VOCABULARY",
            title: `Unit ${u.id} Key Vocabulary (${u.vocabThemes[0]})`,
            summary: u.vocabThemes.join(" • "),
            orderIndex: 2,
            estimatedMinutes: 20,
            sourceType: "CORRECTED_FROM_SOURCE",
          },
          {
            unitId: u.id,
            skill: "READING",
            title: `Unit ${u.id} Reading Comprehension Lab`,
            summary: `Guided, Practice & Exam Reading passages aligned with ${u.title}.`,
            orderIndex: 3,
            estimatedMinutes: 20,
            sourceType: "CORRECTED_FROM_SOURCE",
          },
          {
            unitId: u.id,
            skill: "LISTENING",
            title: `Unit ${u.id} Progressive Listening Practice`,
            summary: `3 progressive TTS audio dialogues & monologues for ${u.title}.`,
            orderIndex: 4,
            estimatedMinutes: 15,
            sourceType: "AI_AUTHORED",
          },
          {
            unitId: u.id,
            skill: "SPEAKING",
            title: `Unit ${u.id} Speaking Q&A, Role-Play & Exam Posters`,
            summary: `10 Q&A, 3 long-turn topics, 2 role-plays & 2 exam posters for ${u.title}.`,
            orderIndex: 5,
            estimatedMinutes: 20,
            sourceType: "CORRECTED_FROM_SOURCE",
          },
        ],
      });
    }
  }

  // 4. Grammar Topics
  const grammarTopicMap = new Map<string, string>();
  for (const gt of GRAMMAR_TOPICS) {
    const rec = await prisma.grammarTopic.upsert({
      where: { code: gt.code },
      update: {
        unitId: gt.unitId,
        title: gt.title,
        vietnameseTitle: gt.vietnameseTitle,
        isBooster: Boolean(gt.isBooster),
        difficulty: gt.difficulty,
        concept: gt.concept,
        formula: gt.formula,
        usageJson: JSON.stringify(gt.usages),
        signalsJson: JSON.stringify(gt.signals),
        examRecognitionJson: JSON.stringify(gt.examRecognition),
        affirmativeForm: gt.affirmativeForm,
        negativeForm: gt.negativeForm,
        questionForm: gt.questionForm,
        specialCasesJson: JSON.stringify(gt.specialCases),
        memoryTipsJson: JSON.stringify(gt.memoryTips),
        vietnameseTrapsJson: JSON.stringify(gt.vietnameseTraps),
        examplesJson: JSON.stringify(gt.examples),
        sourceDoc: gt.sourceDoc,
        sourcePage: gt.sourcePage,
        sourceType: gt.sourceType,
        verificationStatus: "VERIFIED",
        published: true,
      },
      create: {
        code: gt.code,
        unitId: gt.unitId,
        title: gt.title,
        vietnameseTitle: gt.vietnameseTitle,
        isBooster: Boolean(gt.isBooster),
        difficulty: gt.difficulty,
        concept: gt.concept,
        formula: gt.formula,
        usageJson: JSON.stringify(gt.usages),
        signalsJson: JSON.stringify(gt.signals),
        examRecognitionJson: JSON.stringify(gt.examRecognition),
        affirmativeForm: gt.affirmativeForm,
        negativeForm: gt.negativeForm,
        questionForm: gt.questionForm,
        specialCasesJson: JSON.stringify(gt.specialCases),
        memoryTipsJson: JSON.stringify(gt.memoryTips),
        vietnameseTrapsJson: JSON.stringify(gt.vietnameseTraps),
        examplesJson: JSON.stringify(gt.examples),
        sourceDoc: gt.sourceDoc,
        sourcePage: gt.sourcePage,
        sourceType: gt.sourceType,
        verificationStatus: "VERIFIED",
        published: true,
      },
    });
    grammarTopicMap.set(gt.code, rec.id);
  }

  // 5. Vocabulary (250 verified entries)
  for (const v of ALL_VOCABULARY) {
    await prisma.vocabulary.upsert({
      where: { code: v.code },
      update: {
        unitId: v.unitId,
        word: v.word,
        partOfSpeech: v.partOfSpeech,
        ipa: v.ipa,
        viPhonetic: v.viPhonetic,
        viMeaning: v.viMeaning,
        exampleEn: v.exampleEn,
        exampleVi: v.exampleVi,
        collocationsJson: JSON.stringify(v.collocations),
        wordFamilyJson: JSON.stringify(v.wordFamily),
        synonymsJson: JSON.stringify(v.synonyms),
        antonymsJson: JSON.stringify(v.antonyms),
        confusableNote: v.confusableNote ?? null,
        difficulty: v.difficulty,
        sourceDoc: v.sourceDoc,
        sourcePage: v.sourcePage,
        sourceType: v.sourceType,
        verificationStatus: "VERIFIED",
        published: true,
      },
      create: {
        code: v.code,
        unitId: v.unitId,
        word: v.word,
        partOfSpeech: v.partOfSpeech,
        ipa: v.ipa,
        viPhonetic: v.viPhonetic,
        viMeaning: v.viMeaning,
        exampleEn: v.exampleEn,
        exampleVi: v.exampleVi,
        collocationsJson: JSON.stringify(v.collocations),
        wordFamilyJson: JSON.stringify(v.wordFamily),
        synonymsJson: JSON.stringify(v.synonyms),
        antonymsJson: JSON.stringify(v.antonyms),
        confusableNote: v.confusableNote ?? null,
        difficulty: v.difficulty,
        sourceDoc: v.sourceDoc,
        sourcePage: v.sourcePage,
        sourceType: v.sourceType,
        verificationStatus: "VERIFIED",
        published: true,
      },
    });
  }

  // 6. Reading Passages (30 passages) & their Questions
  for (const rp of ALL_READING_PASSAGES) {
    const passageRec = await prisma.readingPassage.upsert({
      where: { code: rp.code },
      update: {
        unitId: rp.unitId,
        title: rp.title,
        topic: rp.topic,
        difficulty: rp.difficulty,
        estimatedMinutes: rp.estimatedMinutes,
        paragraphsJson: JSON.stringify(rp.paragraphs),
        glossaryJson: JSON.stringify(rp.glossary),
        readingStrategyVi: rp.readingStrategyVi,
        sourceDoc: rp.sourceDoc,
        sourcePage: rp.sourcePage,
        sourceType: rp.sourceType,
        isPersonalStudyOnly: rp.isPersonalStudyOnly,
        verificationStatus: "VERIFIED",
        published: true,
      },
      create: {
        code: rp.code,
        unitId: rp.unitId,
        title: rp.title,
        topic: rp.topic,
        difficulty: rp.difficulty,
        estimatedMinutes: rp.estimatedMinutes,
        paragraphsJson: JSON.stringify(rp.paragraphs),
        glossaryJson: JSON.stringify(rp.glossary),
        readingStrategyVi: rp.readingStrategyVi,
        sourceDoc: rp.sourceDoc,
        sourcePage: rp.sourcePage,
        sourceType: rp.sourceType,
        isPersonalStudyOnly: rp.isPersonalStudyOnly,
        verificationStatus: "VERIFIED",
        published: true,
      },
    });

    for (const rq of rp.questions) {
      await prisma.question.upsert({
        where: { code: rq.code },
        update: {
          unitId: rp.unitId,
          skill: "READING",
          pool: "PRACTICE",
          questionType: rq.questionType,
          prompt: rq.prompt,
          optionsJson: rq.options ? JSON.stringify(rq.options) : null,
          correctAnswer: rq.correctAnswer,
          acceptedAnswersJson: JSON.stringify(rq.acceptedAnswers || [rq.correctAnswer]),
          explanationVi: rq.explanationVi,
          evidenceQuote: rq.evidenceQuote,
          errorCategory: "READING",
          difficulty: rq.difficulty,
          readingPassageId: passageRec.id,
          sourceDoc: rp.sourceDoc,
          sourcePage: rp.sourcePage,
          sourceType: rp.sourceType,
          verificationStatus: "VERIFIED",
          published: true,
        },
        create: {
          code: rq.code,
          unitId: rp.unitId,
          skill: "READING",
          pool: "PRACTICE",
          questionType: rq.questionType,
          prompt: rq.prompt,
          optionsJson: rq.options ? JSON.stringify(rq.options) : null,
          correctAnswer: rq.correctAnswer,
          acceptedAnswersJson: JSON.stringify(rq.acceptedAnswers || [rq.correctAnswer]),
          explanationVi: rq.explanationVi,
          evidenceQuote: rq.evidenceQuote,
          errorCategory: "READING",
          difficulty: rq.difficulty,
          readingPassageId: passageRec.id,
          sourceDoc: rp.sourceDoc,
          sourcePage: rp.sourcePage,
          sourceType: rp.sourceType,
          verificationStatus: "VERIFIED",
          published: true,
        },
      });
    }
  }

  // 7. Listening Lessons (30 lessons) & their 150 Questions
  for (const ls of ALL_LISTENING_LESSONS) {
    const lessonRec = await prisma.listeningLesson.upsert({
      where: { code: ls.code },
      update: {
        unitId: ls.unitId,
        title: ls.title,
        format: ls.format,
        difficulty: ls.difficulty,
        scenarioVi: ls.scenarioVi,
        transcriptJson: JSON.stringify(ls.transcript),
        sourceType: "AI_AUTHORED",
        verificationStatus: "VERIFIED",
        published: true,
      },
      create: {
        code: ls.code,
        unitId: ls.unitId,
        title: ls.title,
        format: ls.format,
        difficulty: ls.difficulty,
        scenarioVi: ls.scenarioVi,
        transcriptJson: JSON.stringify(ls.transcript),
        sourceType: "AI_AUTHORED",
        verificationStatus: "VERIFIED",
        published: true,
      },
    });

    for (const lq of ls.questions) {
      await prisma.question.upsert({
        where: { code: lq.code },
        update: {
          unitId: ls.unitId,
          skill: "LISTENING",
          pool: "PRACTICE",
          questionType: lq.questionType,
          prompt: lq.prompt,
          optionsJson: lq.options ? JSON.stringify(lq.options) : null,
          correctAnswer: lq.correctAnswer,
          acceptedAnswersJson: JSON.stringify(lq.acceptedAnswers || [lq.correctAnswer]),
          explanationVi: lq.explanationVi,
          evidenceQuote: lq.evidenceQuote,
          errorCategory: "LISTENING",
          difficulty: lq.difficulty,
          listeningLessonId: lessonRec.id,
          sourceDoc: "ENT203 Mastery Original TTS Script Bank",
          sourcePage: ls.code,
          sourceType: "AI_AUTHORED",
          verificationStatus: "VERIFIED",
          published: true,
        },
        create: {
          code: lq.code,
          unitId: ls.unitId,
          skill: "LISTENING",
          pool: "PRACTICE",
          questionType: lq.questionType,
          prompt: lq.prompt,
          optionsJson: lq.options ? JSON.stringify(lq.options) : null,
          correctAnswer: lq.correctAnswer,
          acceptedAnswersJson: JSON.stringify(lq.acceptedAnswers || [lq.correctAnswer]),
          explanationVi: lq.explanationVi,
          evidenceQuote: lq.evidenceQuote,
          errorCategory: "LISTENING",
          difficulty: lq.difficulty,
          listeningLessonId: lessonRec.id,
          sourceDoc: "ENT203 Mastery Original TTS Script Bank",
          sourcePage: ls.code,
          sourceType: "AI_AUTHORED",
          verificationStatus: "VERIFIED",
          published: true,
        },
      });
    }
  }

  // 8. Speaking Bank (170 items: 100 Q&A + 30 Long-Turn + 20 Role-Play + 20 Posters)
  for (const sp of ALL_SPEAKING_TOPICS) {
    await prisma.speakingTopic.upsert({
      where: { code: sp.code },
      update: {
        unitId: sp.unitId,
        category: sp.category,
        questionEn: sp.questionEn,
        questionVi: sp.questionVi,
        phoneticAid: sp.phoneticAid,
        basicAnswerEn: sp.basicAnswerEn,
        basicAnswerVi: sp.basicAnswerVi,
        basicPhonetic: sp.basicPhonetic,
        advancedAnswerEn: sp.advancedAnswerEn,
        advancedAnswerVi: sp.advancedAnswerVi,
        grammarNotesVi: sp.grammarNotesVi,
        keywordsJson: JSON.stringify(sp.keywords),
        followUpJson: JSON.stringify(sp.followUps),
        posterDataJson: sp.posterData ? JSON.stringify(sp.posterData) : null,
        rolePlayScriptJson: sp.rolePlayScript ? JSON.stringify(sp.rolePlayScript) : null,
        difficulty: sp.difficulty,
        sourceDoc: sp.sourceDoc,
        sourcePage: sp.sourcePage,
        sourceType: sp.sourceType,
        verificationStatus: "VERIFIED",
        published: true,
      },
      create: {
        code: sp.code,
        unitId: sp.unitId,
        category: sp.category,
        questionEn: sp.questionEn,
        questionVi: sp.questionVi,
        phoneticAid: sp.phoneticAid,
        basicAnswerEn: sp.basicAnswerEn,
        basicAnswerVi: sp.basicAnswerVi,
        basicPhonetic: sp.basicPhonetic,
        advancedAnswerEn: sp.advancedAnswerEn,
        advancedAnswerVi: sp.advancedAnswerVi,
        grammarNotesVi: sp.grammarNotesVi,
        keywordsJson: JSON.stringify(sp.keywords),
        followUpJson: JSON.stringify(sp.followUps),
        posterDataJson: sp.posterData ? JSON.stringify(sp.posterData) : null,
        rolePlayScriptJson: sp.rolePlayScript ? JSON.stringify(sp.rolePlayScript) : null,
        difficulty: sp.difficulty,
        sourceDoc: sp.sourceDoc,
        sourcePage: sp.sourcePage,
        sourceType: sp.sourceType,
        verificationStatus: "VERIFIED",
        published: true,
      },
    });
  }

  // 9. Grammar (320), Vocabulary (330), Textbook Exam Bank (195), and Unseen Final Mock Questions (150)
  const standaloneQuestions = [
    ...ALL_GRAMMAR_QUESTIONS,
    ...VOCABULARY_QUESTIONS,
    ...TEXTBOOK_BANK_QUESTIONS,
    ...MOCK_EXAM_QUESTIONS,
  ];

  for (const q of standaloneQuestions) {
    const grammarTopicId = q.grammarTopicCode ? grammarTopicMap.get(q.grammarTopicCode) ?? null : null;
    await prisma.question.upsert({
      where: { code: q.code },
      update: {
        unitId: q.unitId,
        skill: q.skill,
        pool: q.pool,
        questionType: q.questionType,
        prompt: q.prompt,
        contextText: q.contextText ?? null,
        optionsJson: q.options ? JSON.stringify(q.options) : null,
        correctAnswer: q.correctAnswer,
        acceptedAnswersJson: JSON.stringify(q.acceptedAnswers || [q.correctAnswer]),
        explanationVi: q.explanationVi,
        formulaRef: q.formulaRef ?? null,
        componentAnalysisVi: q.componentAnalysisVi ?? null,
        distractorAnalysisVi: q.distractorAnalysisVi ?? null,
        evidenceQuote: q.evidenceQuote ?? null,
        errorCategory: q.errorCategory,
        difficulty: q.difficulty,
        grammarTopicId,
        vocabWordRef: q.vocabWordRef ?? null,
        sourceDoc: q.sourceDoc,
        sourcePage: q.sourcePage,
        sourceType: q.sourceType,
        verificationStatus: "VERIFIED",
        published: true,
      },
      create: {
        code: q.code,
        unitId: q.unitId,
        skill: q.skill,
        pool: q.pool,
        questionType: q.questionType,
        prompt: q.prompt,
        contextText: q.contextText ?? null,
        optionsJson: q.options ? JSON.stringify(q.options) : null,
        correctAnswer: q.correctAnswer,
        acceptedAnswersJson: JSON.stringify(q.acceptedAnswers || [q.correctAnswer]),
        explanationVi: q.explanationVi,
        formulaRef: q.formulaRef ?? null,
        componentAnalysisVi: q.componentAnalysisVi ?? null,
        distractorAnalysisVi: q.distractorAnalysisVi ?? null,
        evidenceQuote: q.evidenceQuote ?? null,
        errorCategory: q.errorCategory,
        difficulty: q.difficulty,
        grammarTopicId,
        vocabWordRef: q.vocabWordRef ?? null,
        sourceDoc: q.sourceDoc,
        sourcePage: q.sourcePage,
        sourceType: q.sourceType,
        verificationStatus: "VERIFIED",
        published: true,
      },
    });
  }

  // 10. Exam Templates (26)
  for (const tpl of EXAM_TEMPLATES) {
    await prisma.examTemplate.upsert({
      where: { code: tpl.code },
      update: {
        title: tpl.title,
        examType: tpl.examType,
        unitId: tpl.unitId,
        description: tpl.description,
        durationMinutes: tpl.durationMinutes,
        totalQuestions: tpl.totalQuestions,
        passingScore: tpl.passingScore,
        listeningMaxReplays: tpl.listeningMaxReplays,
        speakingPrepSec: tpl.speakingPrepSec,
        speakingAnswerSec: tpl.speakingAnswerSec,
        weightsJson: JSON.stringify(tpl.weights),
        poolTag: tpl.poolTag,
        difficulty: tpl.difficulty,
        requiresMasteryGate: tpl.requiresMasteryGate,
        published: true,
      },
      create: {
        code: tpl.code,
        title: tpl.title,
        examType: tpl.examType,
        unitId: tpl.unitId,
        description: tpl.description,
        durationMinutes: tpl.durationMinutes,
        totalQuestions: tpl.totalQuestions,
        passingScore: tpl.passingScore,
        listeningMaxReplays: tpl.listeningMaxReplays,
        speakingPrepSec: tpl.speakingPrepSec,
        speakingAnswerSec: tpl.speakingAnswerSec,
        weightsJson: JSON.stringify(tpl.weights),
        poolTag: tpl.poolTag,
        difficulty: tpl.difficulty,
        requiresMasteryGate: tpl.requiresMasteryGate,
        published: true,
      },
    });
  }

  // 11. Initialize Honest MasteryProgress Rows for Learner (Unit 1 unlocked, Units 2–10 locked, ZERO fake scores!)
  for (let u = 1; u <= 10; u++) {
    await prisma.masteryProgress.upsert({
      where: { userId_unitId_skill: { userId: studentUser.id, unitId: u, skill: "OVERALL" } },
      update: {},
      create: {
        userId: studentUser.id,
        unitId: u,
        skill: "OVERALL",
        theoryCompleted: false,
        practiceCompleted: 0,
        practiceRequired: 10,
        masteryScore: 0,
        status: u === 1 ? "IN_PROGRESS" : "LOCKED",
        unlockedAt: u === 1 ? new Date() : null,
      },
    });
  }

  // 12. Initial Audit Revision Record
  const existingRevs = await prisma.contentRevision.count();
  if (existingRevs === 0) {
    await prisma.contentRevision.create({
      data: {
        entityType: "UNIT",
        entityId: "ALL-U1-U10",
        action: "APPROVE",
        summary:
          "Initial ENT203 Knowledge Base audited, verified & seeded (10 Units, 21 Grammar Topics, 250 Vocab, 30 Reading, 30 Listening, 170 Speaking/Posters, 5 Unseen Final Mocks).",
        userId: adminUser.id,
      },
    });
  }

  const totalQs = await prisma.question.count();
  const totalVocab = await prisma.vocabulary.count();
  const totalSpeaking = await prisma.speakingTopic.count();
  console.log(
    `SEED COMPLETE! Questions=${totalQs} | Vocab=${totalVocab} | Speaking=${totalSpeaking} | Student=${studentEmail} | Admin=${adminEmail}`
  );
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
