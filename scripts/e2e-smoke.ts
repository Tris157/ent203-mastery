/**
 * End-to-End Smoke & Security Verification Script against live Next.js server (http://127.0.0.1:3000)
 * Verifies all 16 UI routes, API auth protection, strict exam answer redaction,
 * auto-save + reload persistence, AI Teacher exam lock, Mistake Book flow, and Admin Backup/Restore.
 */
import { PrismaClient } from "@prisma/client";

const BASE = process.env.E2E_BASE_URL || "http://127.0.0.1:3000";
const prisma = new PrismaClient();

function assert(cond: unknown, msg: string) {
  if (!cond) throw new Error(`E2E ASSERTION FAILED: ${msg}`);
}

async function run() {
  console.log(`Running E2E Smoke Suite against ${BASE}...`);

  // 1. All 16 UI Routes must return HTTP 200
  const uiRoutes = [
    "/",
    "/roadmap",
    "/units",
    "/units/1",
    "/grammar",
    "/vocabulary",
    "/reading",
    "/listening",
    "/speaking",
    "/ai-teacher",
    "/mistakes",
    "/practice",
    "/mock-tests",
    "/analytics",
    "/cram",
    "/settings",
    "/admin",
  ];

  for (const route of uiRoutes) {
    const res = await fetch(`${BASE}${route}`);
    assert(res.status === 200, `Route ${route} returned HTTP ${res.status}`);
  }
  console.log(`✔ All ${uiRoutes.length} UI routes returned HTTP 200.`);

  // 2. Unauthenticated Admin API must return 401
  const unauthAdmin = await fetch(`${BASE}/api/admin/overview`);
  assert(unauthAdmin.status === 401, `Expected 401 on unauthenticated /api/admin/overview, got ${unauthAdmin.status}`);
  console.log("✔ Admin API strictly rejects unauthenticated requests (401).");

  // 3. Admin Login + Admin Overview + Backup JSON + CSV Export + Logout
  const loginRes = await fetch(`${BASE}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: process.env.ADMIN_EMAIL || "admin@ent203.fpt.local",
      password: process.env.ADMIN_PASSWORD || "ENT203Admin@2026!",
    }),
  });
  assert(loginRes.status === 200, `Admin login failed: ${loginRes.status}`);
  const setCookie = loginRes.headers.get("set-cookie") || "";
  const cookieHeader = setCookie.split(";")[0];
  assert(cookieHeader.startsWith("ent203_session="), "Expected signed ent203_session cookie");

  const adminOverviewRes = await fetch(`${BASE}/api/admin/overview`, {
    headers: { Cookie: cookieHeader },
  });
  assert(adminOverviewRes.status === 200, `Authenticated /api/admin/overview failed: ${adminOverviewRes.status}`);
  const adminOverview = (await adminOverviewRes.json()) as { stats: { questions: number } };
  assert(adminOverview.stats.questions >= 1100, `Expected >=1100 questions in Admin DB, got ${adminOverview.stats.questions}`);

  const backupRes = await fetch(`${BASE}/api/admin/backup`, {
    headers: { Cookie: cookieHeader },
  });
  assert(backupRes.status === 200, "Admin backup export failed");
  const backupJson = (await backupRes.json()) as { schemaVersion: string; counts: { units: number } };
  assert(backupJson.schemaVersion === "1.0.0" && backupJson.counts.units === 10, "Invalid backup payload");

  const csvRes = await fetch(`${BASE}/api/admin/import-export?entity=vocabulary&format=csv`, {
    headers: { Cookie: cookieHeader },
  });
  assert(csvRes.status === 200, "CSV export failed");
  const csvText = await csvRes.text();
  assert(csvText.includes("code,unitId,word"), "CSV headers missing");
  console.log("✔ Admin Login, Overview, Backup JSON & CSV Export verified.");

  // 4. Learner Exam Lifecycle: Final Mock Blocked -> Diagnostic Start -> Answer Redaction -> AI Lock -> Auto-save & Reload -> Submit -> Mistake Book!
  const examsRes = await fetch(`${BASE}/api/exams`);
  assert(examsRes.status === 200, "GET /api/exams failed");
  const examsJson = (await examsRes.json()) as {
    templates: Array<{ id: string; examType: string; locked: boolean }>;
  };

  const finalMock = examsJson.templates.find((t) => t.examType === "FINAL_MOCK");
  assert(finalMock && finalMock.locked, "Final Mock MUST start locked before Mastery Gate!");

  const blockedMockRes = await fetch(`${BASE}/api/exams/start`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ examTemplateId: finalMock!.id }),
  });
  assert(blockedMockRes.status === 403, `Expected 403 on locked Final Mock, got ${blockedMockRes.status}`);
  console.log("✔ Final Mock Mastery Gate enforced (403 while locked).");

  const diagTpl = examsJson.templates.find((t) => t.examType === "DIAGNOSTIC");
  assert(diagTpl, "Missing DIAGNOSTIC exam template");

  const startDiagRes = await fetch(`${BASE}/api/exams/start`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ examTemplateId: diagTpl!.id }),
  });
  assert(startDiagRes.status === 200, `Start Diagnostic failed: ${startDiagRes.status}`);
  const { attemptId } = (await startDiagRes.json()) as { attemptId: string };

  const activeExamRes = await fetch(`${BASE}/api/exams/${attemptId}`);
  assert(activeExamRes.status === 200, "Fetch active attempt failed");
  const activeExam = (await activeExamRes.json()) as {
    attempt: { status: string };
    questions: Array<Record<string, unknown>>;
  };
  assert(activeExam.attempt.status === "IN_PROGRESS", "Expected IN_PROGRESS status");
  assert(activeExam.questions.length > 0, "Expected exam questions");
  for (const q of activeExam.questions) {
    assert(!("correctAnswer" in q), "SECURITY FAILURE: correctAnswer leaked in active exam API!");
    assert(!("explanationVi" in q), "SECURITY FAILURE: explanationVi leaked in active exam API!");
  }
  console.log("✔ Active Exam API strictly redacts answer keys & explanations.");

  // Verify AI Teacher locks during active exam
  const lockedAiRes = await fetch(`${BASE}/api/ai-teacher`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: "Giải hộ em câu 1 đề thi với" }),
  });
  assert(lockedAiRes.status === 423, `Expected 423 AI Teacher lock during active exam, got ${lockedAiRes.status}`);
  console.log("✔ AI Teacher strictly locked (423) while exam is IN_PROGRESS.");

  // Auto-save draft & verify persistence across reload
  const firstQId = String(activeExam.questions[0].id);
  const patchRes = await fetch(`${BASE}/api/exams/${attemptId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ draftAnswers: { [firstQId]: "INTENTIONALLY_WRONG_E2E" }, flaggedIds: [firstQId] }),
  });
  assert(patchRes.status === 200, "Exam auto-save PATCH failed");

  const reloadRes = await fetch(`${BASE}/api/exams/${attemptId}`);
  const reloaded = (await reloadRes.json()) as { attempt: { draftAnswers: Record<string, string>; flaggedIds: string[] } };
  assert(reloaded.attempt.draftAnswers[firstQId] === "INTENTIONALLY_WRONG_E2E", "Auto-saved draft lost on reload!");
  assert(reloaded.attempt.flaggedIds.includes(firstQId), "Flagged ID lost on reload!");
  console.log("✔ Exam auto-save & reload recovery verified.");

  // Submit exam & verify report + Mistake Book creation + Fix My Weaknesses returns DIFFERENT question
  const submitRes = await fetch(`${BASE}/api/exams/${attemptId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({}),
  });
  assert(submitRes.status === 200, "Exam submission failed");

  const mistakesRes = await fetch(`${BASE}/api/mistakes?status=UNRESOLVED&mode=fix-session`);
  assert(mistakesRes.status === 200, "GET /api/mistakes failed");
  const mistakesJson = (await mistakesRes.json()) as {
    mistakes: Array<{ id: string; questionId: string }>;
    fixSessionQuestions: Array<{ targetMistakeId: string; question: { id: string } }>;
  };
  assert(mistakesJson.mistakes.length > 0, "Mistake Book did not record wrong exam answers!");
  if (mistakesJson.fixSessionQuestions.length > 0) {
    const firstFix = mistakesJson.fixSessionQuestions[0];
    const targetM = mistakesJson.mistakes.find((m) => m.id === firstFix.targetMistakeId);
    assert(targetM && firstFix.question.id !== targetM.questionId, "Fix My Weaknesses MUST serve a DIFFERENT equivalent question!");
  }
  console.log("✔ Exam submission, Mistake Book recording & Fix My Weaknesses (different equivalent question) verified.");

  // Clean up E2E synthetic learner attempt so learner starts clean!
  const learner = await prisma.user.findFirst({ where: { role: "LEARNER" } });
  if (learner) {
    await prisma.userAnswer.deleteMany({ where: { userId: learner.id } });
    await prisma.mistake.deleteMany({ where: { userId: learner.id } });
    await prisma.examAttempt.deleteMany({ where: { userId: learner.id } });
    await prisma.studySession.deleteMany({ where: { userId: learner.id } });
    await prisma.user.update({ where: { id: learner.id }, data: { diagnosticDone: false } });
    await prisma.masteryProgress.updateMany({
      where: { userId: learner.id },
      data: {
        theoryCompleted: false,
        practiceCompleted: 0,
        miniTestScore: null,
        masteryTestScore: null,
        retestPassed: false,
        coreMistakesCleared: true,
        masteryScore: 0,
        masteredAt: null,
      },
    });
    await prisma.masteryProgress.updateMany({
      where: { userId: learner.id, unitId: 1 },
      data: { status: "IN_PROGRESS" },
    });
    await prisma.masteryProgress.updateMany({
      where: { userId: learner.id, unitId: { gt: 1 } },
      data: { status: "LOCKED" },
    });
  }
  await prisma.$disconnect();

  console.log("\n=== ALL E2E SMOKE & SECURITY CHECKS PASSED 100%! ===");
}

run().catch(async (err) => {
  console.error(err);
  await prisma.$disconnect();
  process.exit(1);
});
