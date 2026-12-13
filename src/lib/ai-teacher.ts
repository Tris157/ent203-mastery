import { prisma } from "./prisma";
import { computeSkillMastery, getMasteryBand } from "./adaptive";

export interface AiTeacherReply {
  content: string;
  provider: string;
  examLocked?: boolean;
}

/**
 * Checks whether the learner currently has an active IN_PROGRESS exam attempt.
 * Per Section XI & XIII: AI Teacher MUST NOT reveal answers or assist during an active exam!
 */
export async function hasActiveExamLock(userId: string): Promise<boolean> {
  const now = new Date();
  const active = await prisma.examAttempt.findFirst({
    where: {
      userId,
      status: "IN_PROGRESS",
      expiresAt: { gt: now },
    },
    select: { id: true },
  });
  return Boolean(active);
}

async function tryExternalLlm(systemPrompt: string, userMessage: string): Promise<{ text: string; provider: string } | null> {
  const openaiKey = process.env.OPENAI_API_KEY;
  if (openaiKey && openaiKey.startsWith("sk-")) {
    try {
      const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.4,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userMessage },
          ],
        }),
        signal: AbortSignal.timeout(15000),
      });
      if (res.ok) {
        const data = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
        const text = data.choices?.[0]?.message?.content?.trim();
        if (text) return { text, provider: `openai:${model}` };
      }
    } catch {
      // Fall back gracefully to verified offline tutor
    }
  }

  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey && geminiKey.length > 12) {
    try {
      const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: `${systemPrompt}\n\nHọc viên hỏi: ${userMessage}` }] }],
          }),
          signal: AbortSignal.timeout(15000),
        }
      );
      if (res.ok) {
        const data = (await res.json()) as {
          candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        };
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) return { text, provider: `gemini:${model}` };
      }
    } catch {
      // Fall back gracefully to verified offline tutor
    }
  }

  return null;
}

export async function generateAiTeacherReply(params: {
  userId: string;
  message: string;
  mode?: string;
  unitId?: number | null;
}): Promise<AiTeacherReply> {
  // STRICT EXAM INTEGRITY GATE
  if (await hasActiveExamLock(params.userId)) {
    return {
      provider: "exam-guard",
      examLocked: true,
      content:
        "🔒 **AI Teacher đang tạm khóa trong phiên thi!**\n\nBạn hiện có một bài kiểm tra/Mock Test ở trạng thái đang làm bài (`IN_PROGRESS`). Theo quy chế thi nghiêm túc ENT203 Mastery, AI Teacher sẽ không giải thích, gợi ý hoặc tiết lộ đáp án cho đến khi bạn nộp bài. Hãy hoàn tất bài thi trước rồi quay lại phân tích lỗi chi tiết nhé!",
    };
  }

  const [user, skillMastery, mistakes, recentExams, masteryRows, grammarTopics] = await Promise.all([
    prisma.user.findUnique({ where: { id: params.userId } }),
    computeSkillMastery(params.userId),
    prisma.mistake.findMany({
      where: { userId: params.userId, resolved: false },
      orderBy: [{ mistakeCount: "desc" }, { lastOccurredAt: "desc" }],
      take: 5,
    }),
    prisma.examAttempt.findMany({
      where: { userId: params.userId, status: { in: ["SUBMITTED", "AUTO_SUBMITTED"] } },
      include: { examTemplate: true },
      orderBy: { submittedAt: "desc" },
      take: 4,
    }),
    prisma.masteryProgress.findMany({
      where: { userId: params.userId, skill: "OVERALL" },
      orderBy: { unitId: "asc" },
    }),
    prisma.grammarTopic.findMany({
      where: params.unitId ? { unitId: params.unitId, published: true } : { published: true },
      orderBy: [{ unitId: "asc" }, { code: "asc" }],
    }),
  ]);

  const avgSkill =
    (skillMastery.GRAMMAR + skillMastery.VOCABULARY + skillMastery.READING + skillMastery.LISTENING) / 4;
  const levelBand = getMasteryBand(avgSkill);

  // Build context summary for optional external LLM
  const systemPrompt = [
    "Bạn là Giáo viên tiếng Anh cá nhân chuyên luyện thi ENT203 (Top Notch 2, Unit 1–10) tại Đại học FPT.",
    "Giảng dạy bằng tiếng Việt rõ ràng, chính xác, đi từ cơ bản đến nâng cao, luôn có ví dụ và phân tích thành phần câu.",
    "Quy tắc bất biến: Không khen sai sự thật; không cho điểm vô căn cứ; không bỏ qua lỗi cũ của học viên; không dùng đáp án chưa kiểm định; khi không chắc chắn phải nói rõ.",
    `Hồ sơ thực tế học viên: Trình độ hiện tại = ${levelBand.label} (${avgSkill.toFixed(1)}%), Grammar=${skillMastery.GRAMMAR}%, Vocab=${skillMastery.VOCABULARY}%, Reading=${skillMastery.READING}%, Listening=${skillMastery.LISTENING}%, Speaking=${skillMastery.SPEAKING}%.`,
    mistakes.length > 0
      ? `Các lỗi cũ chưa khắc phục: ${mistakes.map((m) => `[U${m.unitId} - ${m.errorCategory}] sai '${m.userWrongAnswer}' -> đúng '${m.correctAnswer}' (${m.formulaRef || m.topic})`).join("; ")}`
      : "Chưa ghi nhận lỗi tồn đọng trong Sổ tay lỗi sai.",
  ].join("\n");

  const external = await tryExternalLlm(systemPrompt, params.message);
  if (external) {
    return { content: external.text, provider: external.provider };
  }

  // ==================== VERIFIED OFFLINE PEDAGOGICAL ENGINE ====================
  const msg = params.message.toLowerCase();
  const mode = params.mode || "TUTOR";

  // 1. Detect explicit unit mention (e.g. "unit 6", "u8")
  const unitMatch = msg.match(/\b(?:unit|u)\s*(10|[1-9])\b/i);
  const detectedUnit = params.unitId || (unitMatch ? Number(unitMatch[1]) : null);

  // 2. Study Plan / Schedule / Compare Before-After
  if (mode === "PLAN" || /lộ trình|kế hoạch|ôn thi|còn mấy ngày|plan|schedule/i.test(msg)) {
    const daysLeft = user?.targetExamDate
      ? Math.max(1, Math.ceil((new Date(user.targetExamDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)))
      : 14;
    const weakUnits = masteryRows
      .filter((m) => m.status !== "MASTERED")
      .sort((a, b) => a.masteryScore - b.masteryScore)
      .slice(0, 3);

    const examCompare =
      recentExams.length >= 2
        ? `\n### 📈 So sánh kết quả gần nhất\n- Gần nhất (**${recentExams[0].examTemplate.title}**): **${recentExams[0].totalScore ?? 0}%**\n- Trước đó (**${recentExams[1].examTemplate.title}**): **${recentExams[1].totalScore ?? 0}%** (Chênh lệch: **${((recentExams[0].totalScore ?? 0) - (recentExams[1].totalScore ?? 0)).toFixed(1)}%**)`
        : `\n### 📈 Lưu ý đánh giá tiến độ\nBạn mới có **${recentExams.length}** bài kiểm tra hoàn tất — hãy làm ngay **Diagnostic Test** để hệ thống đo mốc đầu vào thực tế!`;

    return {
      provider: "offline-pedagogical-v1",
      content:
        `### 🎯 Kế hoạch ôn thi ENT203 cá nhân hóa (Còn ~${daysLeft} ngày)\n` +
        `- **Đánh giá hiện tại (dựa trên bài làm thật):** ${levelBand.label} (Trung bình 4 kỹ năng chấm tự động: **${avgSkill.toFixed(1)}%**)\n` +
        `- **Grammar:** ${skillMastery.GRAMMAR}% | **Vocab:** ${skillMastery.VOCABULARY}% | **Reading:** ${skillMastery.READING}% | **Listening:** ${skillMastery.LISTENING}% | **Speaking:** ${skillMastery.SPEAKING}%\n` +
        examCompare +
        `\n\n### 🔥 3 Ưu tiên bắt buộc ngay hôm nay\n` +
        (mistakes.length > 0
          ? `1. **Xóa ${mistakes.length} lỗi tồn trong Mistake Book** (vào mục *Sổ tay lỗi sai → Fix My Weaknesses*, phải đúng ≥2 câu tương đương khác nhau).\n`
          : `1. **Làm Diagnostic Test hoặc Unit 1 Mini Test** để hệ thống quét chính xác điểm yếu.\n`) +
        `2. **Tập trung 3 Unit điểm Mastery thấp nhất:** ${weakUnits.map((w) => `Unit ${w.unitId} (${w.masteryScore}%)`).join(", ") || "Tất cả Unit 1–10"}.\n` +
        `3. **Ôn 15 phút Vocabulary SRS** (các mốc 10 phút → 1 ngày → 3 ngày → 7 ngày → 14 ngày) mỗi sáng và chiều.\n\n` +
        `> 💡 Bạn có thể mở trang **Cram Mode** để chọn đúng khung thời gian (30 phút → 14 ngày) và xem bảng tổng hợp công thức Unit 1–10.`,
    };
  }

  // 3. Mistake Analysis / Reteach Weaknesses
  if (mode === "RETEACH" || /lỗi sai|yếu|mistake|sửa lỗi|chấm|so sánh/i.test(msg)) {
    if (mistakes.length === 0) {
      return {
        provider: "offline-pedagogical-v1",
        content:
          "### 📒 Phân tích Sổ tay lỗi sai\nHiện tại hệ thống chưa ghi nhận lỗi tồn đọng nào của bạn — điều này KHÔNG đồng nghĩa bạn đã thành thạo nếu số bài tập làm còn ít.\n\n" +
          `Hiện điểm trung bình kỹ năng của bạn là **${avgSkill.toFixed(1)}%** (${levelBand.label}). Hãy làm ít nhất 10 câu ở **Grammar Academy** hoặc làm **Diagnostic Test** để tôi chỉ ra chính xác điểm yếu thực sự của bạn!`,
      };
    }

    const lines = mistakes.map(
      (m, i) =>
        `${i + 1}. **[Unit ${m.unitId} • ${m.errorCategory}]** (Sai ${m.mistakeCount} lần)\n` +
        `   - Bạn chọn/điền: \`${m.userWrongAnswer}\` ❌ → Đáp án chuẩn: \`${m.correctAnswer}\` ✅\n` +
        `   - Công thức: **${m.formulaRef || m.topic}**\n` +
        `   - Giảng dễ hiểu: ${m.reasonVi}`
    );

    return {
      provider: "offline-pedagogical-v1",
      content:
        `### 🩺 Chẩn đoán & Giảng lại ${mistakes.length} lỗi trọng tâm của bạn\n` +
        `Tôi sẽ KHÔNG bỏ qua lỗi cũ cho đến khi bạn vượt qua bài kiểm tra lại với câu hỏi mới:\n\n` +
        lines.join("\n\n") +
        `\n\n### ✅ Bước tiếp theo\nVào ngay **Mistake Book → Fix My Weaknesses** để làm các câu tương đương mới. Mỗi lỗi chỉ được đóng khi bạn trả lời đúng ít nhất **2 câu khác nhau**!`,
    };
  }

  // 4. Match a specific Grammar Topic by keywords or Unit ID
  const keywordTopics: Array<{ regex: RegExp; code: string }> = [
    { regex: /present perfect|hiện tại hoàn thành|already|yet|ever|never/i, code: "GR-U1-01" },
    { regex: /-ed|-ing|participial|tính từ phân từ|boring|bored|exciting|excited/i, code: "GR-U1-02" },
    { regex: /for|since|just|recently|lately/i, code: "GR-U2-01" },
    { regex: /would like|would rather|thích hơn/i, code: "GR-U2-02" },
    { regex: /\bwill\b|going to|tương lai/i, code: "GR-U3-01" },
    { regex: /real conditional|điều kiện loại 1|type 1/i, code: "GR-U3-02" },
    { regex: /past continuous|quá khứ tiếp diễn|when|while/i, code: "GR-U4-01" },
    { regex: /phrasal verb|cụm động từ|fill up|turn off|drop off/i, code: "GR-U4-02" },
    { regex: /quantifier|lượng từ|some|any|much|many|fewer|less|enough/i, code: "GR-U5-01" },
    { regex: /indefinite pronoun|đại từ bất định|someone|anyone|nobody|nothing/i, code: "GR-U5-02" },
    { regex: /used to|get used to|be used to/i, code: "GR-U6-01" },
    { regex: /negative yes|câu hỏi phủ định|isn't|aren't|didn't/i, code: "GR-U6-02" },
    { regex: /gerund|infinitive|v-ing|to v|danh động từ/i, code: "GR-U7-01" },
    { regex: /preposition|giới từ|look forward|interested in|tired of/i, code: "GR-U7-02" },
    { regex: /passive|bị động|made of|painted by/i, code: "GR-U8-01" },
    { regex: /purpose|mục đích|in order|so as/i, code: "GR-U9-01" },
    { regex: /as\.\.\.as|as as|so sánh|nearly as|almost as/i, code: "GR-U9-02" },
    { regex: /unreal conditional|điều kiện loại 2|type 2|if i were/i, code: "GR-U10-01" },
    { regex: /possessive|whose|mine|yours|hers|đại từ sở hữu/i, code: "GR-U10-02" },
    { regex: /had better|ought to|supposed to|must not|don't have to/i, code: "GR-U10-03" },
  ];

  let matchedTopic = grammarTopics.find((t) =>
    keywordTopics.some((kt) => kt.code === t.code && kt.regex.test(msg))
  );
  if (!matchedTopic && detectedUnit) {
    matchedTopic = grammarTopics.find((t) => t.unitId === detectedUnit);
  }

  if (matchedTopic) {
    const usages: string[] = JSON.parse(matchedTopic.usageJson || "[]");
    const traps: string[] = JSON.parse(matchedTopic.vietnameseTrapsJson || "[]");
    const tips: string[] = JSON.parse(matchedTopic.memoryTipsJson || "[]");
    const examples: Array<{ en: string; vi: string; components?: Array<{ part: string; role: string; note: string }> }> =
      JSON.parse(matchedTopic.examplesJson || "[]");
    const sampleEx = examples[0];

    const compLines =
      sampleEx?.components?.map((c) => `  - \`${c.part}\` (**${c.role}**): ${c.note}`).join("\n") || "";

    return {
      provider: "offline-pedagogical-v1",
      content:
        `### 📘 Giảng chi tiết: ${matchedTopic.vietnameseTitle} (Unit ${matchedTopic.unitId})\n\n` +
        `**1. Bản chất dễ hiểu (Từ mất gốc):**\n${matchedTopic.concept}\n\n` +
        `**2. Công thức cốt lõi:**\n- Tổng quát: \`${matchedTopic.formula}\`\n- Khẳng định (+): \`${matchedTopic.affirmativeForm}\`\n- Phủ định (-): \`${matchedTopic.negativeForm}\`\n- Nghi vấn (?): \`${matchedTopic.questionForm}\`\n\n` +
        `**3. Khi nào dùng?**\n${usages.slice(0, 3).map((u) => `- ${u}`).join("\n")}\n\n` +
        (sampleEx
          ? `**4. Phân tích từng thành phần câu ví dụ:**\n> **${sampleEx.en}**\n> *(${sampleEx.vi})*\n${compLines}\n\n`
          : "") +
        `**5. Bẫy người Việt hay mất điểm nhất:**\n${traps.map((t) => `- ⚠️ ${t}`).join("\n")}\n\n` +
        `**6. Mẹo nhớ nhanh:**\n${tips.map((t) => `- 💡 ${t}`).join("\n")}\n\n` +
        `👉 Hãy thử đặt 1 câu tiếng Anh hoặc mở **Grammar Academy → Unit ${matchedTopic.unitId}** để làm ngay bài tập kiểm chứng!`,
    };
  }

  // 5. Pronunciation / Speaking guidance
  if (/phát âm|pronunciation|ipa|speaking|nói/i.test(msg)) {
    return {
      provider: "offline-pedagogical-v1",
      content:
        "### 🎙️ Hướng dẫn luyện Phát âm & Speaking ENT203\n" +
        "1. **Không học vẹt phiên âm tiếng Việt:** Phiên âm tiếng Việt chỉ giúp bắt nhịp ban đầu; luôn nghe audio chuẩn và nhìn **IPA** trong mục *Vocabulary Flashcards*.\n" +
        "2. **3 lỗi phát âm người Việt dễ mất điểm ở Top Notch 2:**\n" +
        "   - Nuốt âm cuối `-ed` (`/t/`, `/d/`, `/ɪd/`): *worked /wɜːrkt/*, *visited /ˈvɪz.ɪt.ɪd/*.\n" +
        "   - Nhầm âm `/θ/` và `/ð/` (*thought-provoking, rather, clothes*).\n" +
        "   - Bỏ đuôi số nhiều `-s/-es` (*customs, amenities, headphones*).\n" +
        "3. **Công thức trả lời Speaking 3 bước (P-R-E):** **P**oint (Trả lời thẳng câu hỏi) → **R**eason (Giải thích vì sao) → **E**xample (Nêu 1 ví dụ thật có từ khóa của Unit).\n\n" +
        "⚠️ *Lưu ý trung thực:* Trong Speaking Simulator, hệ thống phân tích văn bản transcript về ngữ pháp, từ khóa và độ sát đề — không giả lập điểm phát âm âm học. Bạn hãy bấm nút **Thu âm & Nghe lại** để tự đối chiếu giọng mình với câu mẫu nhé!",
    };
  }

  // 6. Generate quick mini quiz drill on demand
  if (/tạo bài kiểm tra|mini quiz|câu hỏi mới|đố|quiz/i.test(msg)) {
    const unitFilter = detectedUnit || (mistakes[0]?.unitId ?? 1);
    const drillQs = await prisma.question.findMany({
      where: {
        published: true,
        verificationStatus: "VERIFIED",
        unitId: unitFilter,
        NOT: { pool: { startsWith: "MOCK_" } },
      },
      take: 3,
      orderBy: { difficulty: "asc" },
    });

    const drillText = drillQs
      .map((q, i) => {
        const opts: string[] = q.optionsJson ? JSON.parse(q.optionsJson) : [];
        return `${i + 1}. **[${q.code}]** ${q.prompt}${opts.length ? `\n   - Lựa chọn: ${opts.map((o, idx) => `${String.fromCharCode(65 + idx)}. ${o}`).join(" | ")}` : ""}`;
      })
      .join("\n\n");

    return {
      provider: "offline-pedagogical-v1",
      content:
        `### ⚡ Mini Drill 3 câu kiểm tra nhanh — Unit ${unitFilter}\n` +
        `*(Đây là 3 câu đã được kiểm định đáp án trong ngân hàng ENT203 — chưa lộ đáp án để bạn tự suy nghĩ!)*\n\n` +
        `${drillText}\n\n` +
        `👉 Bạn có thể trả lời ngay tại đây hoặc vào **Practice Arena (Unit ${unitFilter})** để hệ thống chấm tự động, giải thích từng thành phần câu và cập nhật tiến độ thực tế!`,
    };
  }

  // 7. General helpful bilingual tutor response grounded in actual learner state
  return {
    provider: "offline-pedagogical-v1",
    content:
      `### 👋 Chào ${user?.name || "bạn"} — AI Teacher ENT203 sẵn sàng hỗ trợ!\n` +
      `Tôi đang chạy ở chế độ **Giáo viên Nội bộ Đã Kiểm Định** (hoạt động đầy đủ kể cả khi chưa cấu hình API key bên ngoài).\n\n` +
      `- **Trạng thái thật của bạn:** ${levelBand.label} (**${avgSkill.toFixed(1)}%** trung bình) • **${mistakes.length}** lỗi chưa khắc phục.\n` +
      `- Bạn có thể hỏi tôi bất kỳ câu nào theo các nhóm sau:\n` +
      `  1. **Giảng ngữ pháp từ mất gốc:** *"Giải thích Present Perfect Unit 1"*, *"Phân biệt used to và be used to"*, *"Câu hỏi Yes/No phủ định Unit 6"*, *"Passive Voice Unit 8"*, *"had better Unit 10"*.\n` +
      `  2. **Chẩn đoán lỗi sai cũ:** *"Phân tích các lỗi sai của tôi"*.\n` +
      `  3. **Lập kế hoạch ôn thi theo ngày còn lại:** *"Lập kế hoạch ôn thi ENT203 cho tôi"*.\n` +
      `  4. **Tạo bài test nhanh:** *"Tạo mini quiz Unit 4"*.\n` +
      `  5. **Luyện Speaking & phát âm:** *"Hướng dẫn luyện phát âm và Speaking ENT203"*.\n\n` +
      `*(Nếu câu hỏi nằm ngoài phạm vi Top Notch 2 ENT203 và không có nguồn kiểm định, tôi sẽ thông báo rõ thay vì trả lời phỏng đoán.)*`,
  };
}
