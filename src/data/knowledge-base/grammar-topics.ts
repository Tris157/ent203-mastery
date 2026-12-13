import { GrammarTopicSeed } from "./types";

export const GRAMMAR_TOPICS: GrammarTopicSeed[] = [
  // ==================== UNIT 1 ====================
  {
    code: "GR-U1-01",
    unitId: 1,
    title: "The Present Perfect: Form, Usage & Adverbs (already, yet, ever, before, never)",
    vietnameseTitle: "Thì Hiện tại hoàn thành & Trạng từ already, yet, ever, before, never",
    difficulty: 2,
    concept:
      "Thì Hiện tại hoàn thành (Present Perfect) diễn tả trải nghiệm trong đời tại thời điểm không xác định trong quá khứ, hoặc hành động đã xảy ra/chưa xảy ra có liên hệ tới hiện tại. Không đi kèm mốc thời gian quá khứ đã chấm dứt (yesterday, last year, in 2019).",
    formula: "S + have / has + V3/ed (+ O)",
    usages: [
      "Diễn tả trải nghiệm sống không nêu rõ thời điểm cụ thể (Have you ever eaten pho?)",
      "Diễn tả hành động đã hoàn tất trước dự kiến với already (I have already checked in.)",
      "Hỏi hoặc phủ định hành động chưa hoàn tất tính đến hiện tại với yet (She hasn't arrived yet.)",
      "Nhấn mạnh chưa từng làm gì với never hoặc before (He has never climbed a mountain before.)",
    ],
    signals: ["already", "yet", "ever", "never", "before", "so far", "up to now"],
    examRecognition: [
      "Thấy 'ever' trong câu hỏi Yes/No → chọn Have/Has + S + ever + V3/ed.",
      "Thấy 'yet' ở cuối câu phủ định/nghi vấn → loại ngay đáp án Simple Past hoặc affirmative.",
      "Thấy mốc thời gian quá khứ rõ ràng (two years ago, yesterday, in 2020) → PHẢI dùng Simple Past, KHÔNG chọn Present Perfect.",
      "Chú ý chia đúng V3 bất quy tắc (eat→eaten, see→seen, drink→drunk, go→gone/been, take→taken).",
    ],
    affirmativeForm: "I/You/We/They + have ('ve) + V3/ed | He/She/It + has ('s) + V3/ed",
    negativeForm: "S + haven't / hasn't + V3/ed  HOẶC  S + have/has + never + V3/ed",
    questionForm: "Have / Has + S + (ever / already) + V3/ed (... yet / before)? | Wh- + have/has + S + V3/ed?",
    specialCases: [
      "already đứng giữa have/has và V3/ed hoặc cuối câu khẳng định; KHÔNG dùng already trong câu phủ định.",
      "yet đứng cuối câu phủ định hoặc câu hỏi; KHÔNG dùng yet trong câu khẳng định.",
      "KHÔNG dùng ever trong câu khẳng định thường (*Yes, I've ever been there -> SAI; đúng: Yes, I have / Yes, I've been there before).",
      "KHÔNG kết hợp ever với yet/already (*Have you ever read it yet? -> SAI).",
      "When 'Who' là chủ ngữ: không đảo ngữ (Who has visited Japan?).",
    ],
    memoryTips: [
      "Mẹo 'A-Y-E-N': Already (khẳng định/hỏi), Yet (phủ định/hỏi cuối câu), Ever (hỏi trải nghiệm), Never (phủ định không cần not).",
      "Phân biệt nhanh: Có 'yesterday / ago / last / in + năm cũ' → Quá khứ đơn. Không có mốc thời gian cụ thể → Hiện tại hoàn thành.",
    ],
    vietnameseTraps: [
      "Quên chia V3, viết nguyên thể như tài liệu lỗi Studocu (*I have never play → Đúng: I have never played; *have ever drink → Đúng: have ever drunk).",
      "Dùng 'not' chung với 'never' tạo phủ định kép (*I haven't never met him → SAI; đúng: I have never met him).",
      "Dịch 'tôi đã từng' từ tiếng Việt rồi thêm 'ever' vào câu khẳng định (*I have ever visited Hue → SAI; đúng: I have visited Hue before).",
    ],
    examples: [
      {
        en: "I have finished my homework.",
        vi: "Tôi đã làm xong bài tập về nhà.",
        difficulty: "easy",
        components: [
          { part: "I", role: "Chủ ngữ (Subject)", note: "Đi với trợ động từ have" },
          { part: "have", role: "Trợ động từ (Auxiliary)", note: "Chia theo ngôi I" },
          { part: "finished", role: "Động từ V3/ed (Past Participle)", note: "Động từ có quy tắc + ed" },
          { part: "my homework", role: "Tân ngữ (Object)", note: "Đối tượng nhận hành động" },
        ],
      },
      {
        en: "Have you ever tried Vietnamese street food?",
        vi: "Bạn đã bao giờ thử đồ ăn đường phố Việt Nam chưa?",
        difficulty: "easy",
        components: [
          { part: "Have", role: "Trợ động từ đảo ngữ", note: "Mở đầu câu hỏi Yes/No" },
          { part: "you", role: "Chủ ngữ", note: "Đi với Have" },
          { part: "ever", role: "Trạng từ trải nghiệm", note: "Đứng giữa chủ ngữ và V3 trong câu hỏi" },
          { part: "tried", role: "V3/ed", note: "try → tried (đổi y thành i + ed)" },
          { part: "Vietnamese street food", role: "Tân ngữ", note: "Cụm danh từ" },
        ],
      },
      {
        en: "She has already taken a tour of the old town, but she hasn't visited the museum yet.",
        vi: "Cô ấy đã đi tham quan phố cổ rồi, nhưng vẫn chưa ghé bảo tàng.",
        difficulty: "medium",
        components: [
          { part: "She has already taken", role: "Mệnh đề khẳng định", note: "already nằm giữa has và V3 (taken)" },
          { part: "she hasn't visited ... yet", role: "Mệnh đề phủ định", note: "yet đứng cuối câu phủ định" },
        ],
      },
      {
        en: "I have never played League of Legends before.",
        vi: "Trước đây tôi chưa từng chơi Liên Minh Huyền Thoại.",
        difficulty: "medium",
        components: [
          { part: "I have", role: "Chủ ngữ + trợ động từ", note: "Không dùng haven't khi có never" },
          { part: "never", role: "Trạng từ phủ định", note: "Đứng giữa have và V3" },
          { part: "played", role: "V3/ed", note: "Sửa lỗi tài liệu gốc 'play' → 'played'" },
          { part: "before", role: "Trạng từ thời gian", note: "Đứng cuối câu nhấn mạnh 'trước đây'" },
        ],
      },
      {
        en: "This is the best champagne I have ever drunk in my entire life.",
        vi: "Đây là loại sâm-panh ngon nhất tôi từng uống trong đời.",
        difficulty: "hard",
        components: [
          { part: "This is the best champagne", role: "Mệnh đề so sánh nhất", note: "Cấu trúc chuẩn kích hoạt Present Perfect" },
          { part: "I have ever drunk", role: "Mệnh đề quan hệ rút gọn", note: "drink → drank → drunk (V3), sửa lỗi gốc 'champaign / drink'" },
          { part: "in my entire life", role: "Cụm trạng ngữ", note: "Khoảng thời gian chưa kết thúc" },
        ],
      },
    ],
    sourceDoc: "Top Notch Level 2 (3rd Ed.) & ENT203 Final Exam Grammar (Corrected)",
    sourcePage: "Textbook p.4, 6, 126–127; FEG p.1–4",
    sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "GR-U1-02",
    unitId: 1,
    title: "Participial Adjectives (-ed vs -ing)",
    vietnameseTitle: "Tính từ phân từ đuôi -ed và -ing",
    difficulty: 1,
    concept:
      "Tính từ hình thành từ động từ gồm hai dạng: đuôi -ing mô tả BẢN CHẤT của sự vật/sự việc/người (gây ra cảm giác), còn đuôi -ed mô tả CẢM XÚC/TRẠNG THÁI của người (chịu tác động cảm giác đó).",
    formula: "Sự vật/Nguyên nhân + be + V-ing | Người cảm nhận + be/feel + V-ed (+ giới từ)",
    usages: [
      "Dùng V-ing để đánh giá chuyến đi, bộ phim, món ăn, trải nghiệm: fascinating, thrilling, frightening, disgusting, boring, tiring.",
      "Dùng V-ed để nói cảm giác của người trải nghiệm: fascinated, thrilled, frightened, disgusted, bored, tired.",
      "Người VẪN có thể đi với V-ing nếu người đó là NGUYÊN NHÂN gây cảm giác cho người khác (He is a boring speaker).",
    ],
    signals: ["feel / be + adj", "be interested in", "be excited about", "be frightened by/of", "be disgusted by", "be satisfied with"],
    examRecognition: [
      "Đọc kỹ chủ ngữ là NGUYÊN NHÂN gây cảm xúc (-ing) hay NGƯỜI CHỊU CẢM XÚC (-ed).",
      "Cấu trúc 'a/an + ___ + noun' (một chuyến đi đáng sợ → a frightening trip) thường dùng -ing.",
      "Cấu trúc 'I felt ___' / 'We were ___ with/by...' luôn dùng -ed.",
    ],
    affirmativeForm: "The sky-dive was frightening. / They were frightened by the sky-dive.",
    negativeForm: "The tour wasn't boring. / We weren't bored at all.",
    questionForm: "Was the safari fascinating? / Were you fascinated by the culture?",
    specialCases: [
      "Đừng học vẹt 'người = -ed, vật = -ing'! Nếu người gây cảm giác cho người khác: 'She is an inspiring teacher' (Cô ấy là giáo viên truyền cảm hứng), khác với 'The students felt inspired' (Học sinh được truyền cảm hứng).",
      "Cặp hay thi nhất Top Notch 2 Unit 1: fascinating/fascinated, thrilling/thrilled, frightening/frightened, disgusting/disgusted.",
    ],
    memoryTips: [
      "Mẹo 'ING = Gây ra (causING), ED = Bị/Được nhận (affectED)'.",
      "Thử thêm câu hỏi 'Cái này gây ra cảm giác hay đang cảm thấy?' — nếu 'gây ra' chọn -ing, nếu 'cảm thấy' chọn -ed.",
    ],
    vietnameseTraps: [
      "Nhầm 'I am boring' (tôi là người nhàm chán) với 'I am bored' (tôi đang thấy chán).",
      "Nhầm nghĩa 'inspired' (được truyền cảm hứng) thành 'truyền cảm hứng' như lỗi trong file Từ vựng Unit 8.",
    ],
    examples: [
      {
        en: "The movie was very boring, so I felt bored.",
        vi: "Bộ phim rất nhàm chán, nên tôi cảm thấy chán.",
        difficulty: "easy",
        components: [
          { part: "The movie", role: "Nguyên nhân", note: "Gây ra sự nhàm chán" },
          { part: "boring", role: "Tính từ -ing", note: "Mô tả bản chất bộ phim" },
          { part: "I felt bored", role: "Người cảm nhận + V-ed", note: "Mô tả cảm giác bên trong của người xem" },
        ],
      },
      {
        en: "The safari in Kenya was truly fascinating.",
        vi: "Chuyến tham quan động vật hoang dã ở Kenya thực sự lôi cuốn.",
        difficulty: "easy",
        components: [
          { part: "The safari in Kenya", role: "Chủ ngữ (sự việc)", note: "Tạo ra sự cuốn hút" },
          { part: "was", role: "Động từ nối", note: "Quá khứ đơn" },
          { part: "fascinating", role: "Tính từ -ing", note: "Lôi cuốn, hấp dẫn" },
        ],
      },
      {
        en: "We were very satisfied with the hotel service.",
        vi: "Chúng tôi rất hài lòng với dịch vụ của khách sạn.",
        difficulty: "medium",
        components: [
          { part: "We", role: "Chủ ngữ (người)", note: "Chủ thể cảm nhận" },
          { part: "were ... satisfied", role: "to be + V-ed", note: "Cảm thấy hài lòng" },
          { part: "with the hotel service", role: "Cụm giới từ", note: "satisfied đi với giới từ with" },
        ],
      },
      {
        en: "She was disgusted by the strange dish, even though her brother thought it was exciting.",
        vi: "Cô ấy thấy ghê tởm trước món ăn lạ, dù anh trai cô thấy nó rất thú vị.",
        difficulty: "medium",
        components: [
          { part: "She was disgusted by", role: "Cảm xúc của người (-ed)", note: "disgusted by + tác nhân" },
          { part: "it was exciting", role: "Bản chất món ăn (-ing)", note: "it thay cho the strange dish" },
        ],
      },
      {
        en: "Andrew is a fascinating storyteller, so the audience stayed thrilled throughout his talk.",
        vi: "Andrew là một người kể chuyện cuốn hút, nên khán giả luôn cảm thấy hào hứng suốt buổi nói chuyện.",
        difficulty: "hard",
        components: [
          { part: "a fascinating storyteller", role: "Người gây cảm giác (-ing)", note: "Chứng minh người vẫn dùng -ing khi là nguồn gây cảm xúc" },
          { part: "stayed thrilled", role: "Cảm giác khán giả (-ed)", note: "Khán giả chịu tác động hứng thú" },
        ],
      },
    ],
    sourceDoc: "Top Notch Level 2 (3rd Ed.) & Tài liệu ôn tập Unit 1–10",
    sourcePage: "Textbook p.10; TLOT p.1",
    sourceType: "SOURCE_DOCUMENT",
  },

  // ==================== UNIT 2 ====================
  {
    code: "GR-U2-01",
    unitId: 2,
    title: "Present Perfect with for & since; Other Uses (just, recently, lately, superlatives)",
    vietnameseTitle: "Hiện tại hoàn thành với for, since và các cách dùng mở rộng",
    difficulty: 2,
    concept:
      "Dùng thì Hiện tại hoàn thành với 'for' (khoảng thời gian) và 'since' (mốc bắt đầu trong quá khứ) để diễn tả hành động/trạng thái bắt đầu trong quá khứ và VẪN TIẾP DIỄN ở hiện tại. Cũng dùng với just, recently, lately, this is the first time..., và so sánh nhất.",
    formula: "S + have/has + V3/ed + for + khoảng thời gian / since + mốc thời gian",
    usages: [
      "for + khoảng thời gian (duration): for ten minutes, for three years, for a long time, for ages.",
      "since + mốc bắt đầu (starting point): since 2015, since March, since 8 o'clock, since I was born.",
      "just / recently / lately: hành động vừa mới xảy ra gần đây.",
      "This is the first/second/only time + S + have/has + V3/ed.",
      "Present Perfect Continuous (Booster): S + have/has + been + V-ing + for/since (nhấn mạnh tính liên tục).",
    ],
    signals: ["for + duration", "since + point in time / S + V2", "How long...?", "just", "recently", "lately", "This is the first time"],
    examRecognition: [
      "Thấy 'How long have you...?' → tìm đáp án có 'for' hoặc 'since'.",
      "Sau chỗ trống là một con số + đơn vị thời gian (5 years, 2 hours, a week) → chọn FOR.",
      "Sau chỗ trống là năm cụ thể, thứ/tháng, giờ cụ thể, hoặc mệnh đề quá khứ đơn (I was a child) → chọn SINCE.",
      "Cẩn thận bẫy động từ khoảnh khắc (open, start, buy): KHÔNG nói '*have opened since 2015', phải dùng 'have owned/run since 2015' hoặc 'has been open since 2015'.",
    ],
    affirmativeForm: "She has lived in Hanoi for five years / since 2021.",
    negativeForm: "I haven't seen a good horror film since last Halloween.",
    questionForm: "How long have you known your best friend?",
    specialCases: [
      "Sau 'since' nếu là một mệnh đề thì mệnh đề đó chia QUÁ KHỨ ĐƠN (She has lived here since I was born).",
      "Phân biệt 'for the last 3 years' (khoảng 3 năm → for) vs 'since last year' (mốc năm ngoái → since).",
      "Với động từ trạng thái (know, own, be, like), dùng Present Perfect đơn, KHÔNG dùng Present Perfect Continuous (*I have been knowing him → SAI).",
    ],
    memoryTips: [
      "FOR = F-O-R = Khoảng thời gian có thể đếm độ dài (2 hours, 5 days, 10 years).",
      "SINCE = S-I-N-C-E = Start point (Mốc khởi đầu trên lịch hoặc đồng hồ).",
    ],
    vietnameseTraps: [
      "Nhầm 'for last month' (sai) thay vì 'since last month' (đúng).",
      "Dùng sai động từ punctual với since như lỗi Studocu (*I have opened this shop since 2015 → Đúng: I have owned/run this shop since 2015).",
    ],
    examples: [
      {
        en: "I have studied English for six years.",
        vi: "Tôi đã học tiếng Anh được 6 năm.",
        difficulty: "easy",
        components: [
          { part: "I have studied", role: "Hiện tại hoàn thành", note: "Hành động bắt đầu trong quá khứ, vẫn tiếp tục" },
          { part: "for six years", role: "for + khoảng thời gian", note: "6 năm là độ dài thời gian" },
        ],
      },
      {
        en: "We have been at the movie theater since 7:30 p.m.",
        vi: "Chúng tôi đã ở rạp chiếu phim từ 7 giờ 30 tối.",
        difficulty: "easy",
        components: [
          { part: "We have been", role: "Hiện tại hoàn thành của 'be'", note: "V3 của be là been" },
          { part: "since 7:30 p.m.", role: "since + mốc giờ cụ thể", note: "Thời điểm bắt đầu" },
        ],
      },
      {
        en: "My family has owned this small cinema since I was a child.",
        vi: "Gia đình tôi đã sở hữu rạp phim nhỏ này từ khi tôi còn bé.",
        difficulty: "medium",
        components: [
          { part: "has owned", role: "Động từ trạng thái (stative)", note: "Chủ ngữ 'My family' số ít → has" },
          { part: "since I was a child", role: "since + mệnh đề QKĐ", note: "Sau since chia Simple Past (was)" },
        ],
      },
      {
        en: "They have just released a thought-provoking documentary about climate change.",
        vi: "Họ vừa mới phát hành một bộ phim tài liệu gợi nhiều suy ngẫm về biến đổi khí hậu.",
        difficulty: "medium",
        components: [
          { part: "have just released", role: "Vừa mới xảy ra", note: "just đứng giữa have và V3" },
          { part: "a thought-provoking documentary", role: "Tân ngữ", note: "Từ vựng trọng tâm Unit 2" },
        ],
      },
      {
        en: "Robert has been waiting in the ticket line for over forty minutes.",
        vi: "Robert đã đứng chờ ở hàng mua vé suốt hơn 40 phút rồi.",
        difficulty: "hard",
        components: [
          { part: "has been waiting", role: "Present Perfect Continuous (Booster)", note: "Nhấn mạnh quá trình chờ đợi kéo dài" },
          { part: "for over forty minutes", role: "for + khoảng thời gian", note: "Chưa kết thúc tại hiện tại" },
        ],
      },
    ],
    sourceDoc: "Top Notch Level 2 (3rd Ed.) & ENT203 Final Exam Grammar (Corrected)",
    sourcePage: "Textbook p.16, 127; FEG p.2–4",
    sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "GR-U2-02",
    unitId: 2,
    title: "Wants and Preferences: would like vs would rather",
    vietnameseTitle: "Bày tỏ mong muốn và sở thích ưu tiên: would like và would rather",
    difficulty: 2,
    concept:
      "Dùng 'would like' (+ to V hoặc Danh từ) để bày tỏ mong muốn/đề nghị lịch sự, và dùng 'would rather' (+ V0 nguyên thể không to) để bày tỏ sự thích lựa chọn này hơn lựa chọn kia.",
    formula: "S + would like ('d like) + to V / Noun  |  S + would rather ('d rather) + (not) + V0 (+ than + V0)",
    usages: [
      "would like + Noun: lời mời hoặc yêu cầu lịch sự (Would you like two tickets?)",
      "would like + to + V0: bày tỏ mong muốn cụ thể ngay lúc nói (I'd like to watch a comedy.)",
      "would rather + V0: ưu tiên làm việc gì hơn (I'd rather stay home.)",
      "would rather + V0 + than + V0: so sánh hai hành động ưu tiên (I'd rather stream a movie than go out.)",
      "Phủ định của would rather là 'would rather NOT + V0' (KHÔNG dùng wouldn't rather).",
    ],
    signals: ["would like to", "'d like", "would rather", "'d rather", "rather ... than", "What would you rather do?"],
    examRecognition: [
      "Thấy 'would like' + chỗ trống động từ → BẮT BUỘC chọn 'to + V0' (sửa lỗi công thức sai trong tài liệu Studocu).",
      "Thấy 'would rather' + chỗ trống động từ → BẮT BUỘC chọn 'V0' (không có 'to', không thêm '-ing').",
      "Thấy phủ định của would rather → chọn 'would rather not + V0', LOẠI 'wouldn't rather' hay 'don't rather'.",
      "Câu hỏi dùng 'Would you rather...?', KHÔNG dùng '*Do you rather...?'.",
    ],
    affirmativeForm: "I'd like to see a sci-fi movie. | I'd rather watch a thriller than a musical.",
    negativeForm: "I wouldn't like to watch a bloody film. | She'd rather not go out tonight.",
    questionForm: "Would you like to sit in the front row? | Would they rather stay home or go to the theater?",
    specialCases: [
      "Cả 'would like' và 'would rather' đều viết tắt thành 'd (I'd like / I'd rather), cần nhìn từ theo sau (like vs rather) để xác định dùng 'to V' hay 'V0'.",
      "Trong câu hỏi về số lượng/đồ vật muốn mua, dùng 'would like + Noun' (My husband would like two tickets, KHÔNG nói '*My husband likes two tickets').",
      "Sau 'than' trong 'would rather V0 than V0', động từ thứ hai cũng là V0 nguyên thể không to (I'd rather stay home than go out — KHÔNG 'than to go out').",
    ],
    memoryTips: [
      "Mẹo 'LIKE có TO, RATHER trần trụi (V0)'!",
      "Mẹo phủ định: 'would NOT like to V' nhưng 'would rather NOT V0' (not luôn đứng ngay trước động từ V0).",
    ],
    vietnameseTraps: [
      "Học theo tiêu đề sai của tài liệu Studocu 'Would like + Vo' dẫn tới viết *I would like go home (SAI → phải là 'to go').",
      "Thêm 'to' sau would rather (*I would rather to stay home → SAI).",
      "Dùng trợ động từ 'Do' cho would rather (*Do you rather stay home? → SAI; đúng: Would you rather stay home?).",
    ],
    examples: [
      {
        en: "I would like to watch a comedy tonight.",
        vi: "Tối nay tôi muốn xem một bộ phim hài.",
        difficulty: "easy",
        components: [
          { part: "I would like", role: "Chủ ngữ + would like", note: "Mong muốn lịch sự" },
          { part: "to watch", role: "To-infinitive", note: "Bắt buộc có 'to' sau would like" },
          { part: "a comedy tonight", role: "Tân ngữ + trạng ngữ", note: "Thể loại phim Unit 2" },
        ],
      },
      {
        en: "I'd rather stay home and read a book.",
        vi: "Tôi thích ở nhà đọc sách hơn.",
        difficulty: "easy",
        components: [
          { part: "I'd rather", role: "I would rather", note: "Viết tắt chuẩn" },
          { part: "stay ... and read", role: "Bare infinitives (V0)", note: "Không có 'to' sau would rather" },
        ],
      },
      {
        en: "She'd rather not see a violent horror movie.",
        vi: "Cô ấy thà không xem một bộ phim kinh dị bạo lực.",
        difficulty: "medium",
        components: [
          { part: "She'd rather not", role: "Thể phủ định chuẩn", note: "'not' đặt sau 'rather', trước V0" },
          { part: "see", role: "V0 nguyên thể", note: "Không chia -s hay to" },
        ],
      },
      {
        en: "Would you like to go to the movies, or would you rather stream a film at home?",
        vi: "Bạn muốn đi ra rạp xem phim hay thích xem trực tuyến ở nhà hơn?",
        difficulty: "medium",
        components: [
          { part: "Would you like to go", role: "would like + to V", note: "Có 'to'" },
          { part: "would you rather stream", role: "would rather + V0", note: "Không có 'to'" },
        ],
      },
      {
        en: "They would rather attend the early show than wait in line for the midnight screening.",
        vi: "Họ thích xem suất chiếu sớm hơn là đứng xếp hàng chờ suất nửa đêm.",
        difficulty: "hard",
        components: [
          { part: "would rather attend", role: "Lựa chọn ưu tiên (V0)", note: "Động từ thứ nhất là V0" },
          { part: "than wait", role: "So sánh lựa chọn (than + V0)", note: "Động từ thứ hai song song là V0, không dùng 'to wait'" },
        ],
      },
    ],
    sourceDoc: "Top Notch Level 2 (3rd Ed.) & Grammar Booster (Corrected from FEG)",
    sourcePage: "Textbook p.18–19, 128–129; FEG p.4–5",
    sourceType: "CORRECTED_FROM_SOURCE",
  },

  // ==================== UNIT 3 ====================
  {
    code: "GR-U3-01",
    unitId: 3,
    title: "The Future with will (vs be going to, Willingness & Modals)",
    vietnameseTitle: "Thì Tương lai với will (và phân biệt be going to)",
    difficulty: 2,
    concept:
      "Dùng 'will + V0' cho quyết định tức thời ngay tại thời điểm nói, lời hứa, đề nghị giúp đỡ, sự sẵn lòng (willingness), và dự đoán tương lai. Dùng 'be going to + V0' khi đã có kế hoạch từ trước.",
    formula: "S + will ('ll) / will not (won't) + V0  |  S + am/is/are + going to + V0",
    usages: [
      "Quyết định tức thời lúc nói (The phone is ringing. I'll answer it.)",
      "Sự sẵn lòng / từ chối (I'll pay for Wi-Fi, but I won't pay for the shuttle.)",
      "Lời hứa, đề nghị giúp đỡ ở khách sạn (I'll send someone up with extra towels right away.)",
      "Dự đoán tương lai: cả 'will' và 'be going to' đều đúng (It will rain / It's going to rain tomorrow.)",
      "Kế hoạch định sẵn: ưu tiên 'be going to' (I'm going to check out at 11:00 tomorrow.)",
    ],
    signals: ["tomorrow", "next week", "tonight", "right away", "I think / probably / maybe", "in a few minutes"],
    examRecognition: [
      "Sau 'will / won't' LUÔN là V0 nguyên thể (không to, không s/es, không V-ing).",
      "KHÔNG bao giờ kết hợp 'will' với 'can' hay 'should' (*will can, *will should → SAI). Nhưng ĐƯỢC dùng 'will have to + V0' để chỉ nghĩa vụ tương lai.",
      "Tình huống phản ứng tức thời (nghe chuông reo, khách yêu cầu khăn) → chọn 'will'.",
    ],
    affirmativeForm: "I/You/He/She/We/They + will ('ll) + V0",
    negativeForm: "S + will not (won't) + V0",
    questionForm: "Will + S + V0?  |  Wh- + will + S + V0?",
    specialCases: [
      "Viết tắt khẳng định: I'll, you'll, he'll, she'll, it'll, we'll, they'll. Phủ định: won't.",
      "KHÔNG dùng dạng viết tắt ở cuối câu trả lời ngắn khẳng định (*Yes, I'll → SAI; đúng: Yes, I will).",
      "Dùng 'can' (khả năng tương lai) và 'should' (lời khuyên tương lai) đứng độc lập mà không thêm 'will' (Tomorrow you can request a rollaway bed).",
    ],
    memoryTips: [
      "Mẹo khách sạn: Lễ tân hứa làm ngay ('I'll bring it right up!') → dùng WILL; Khách đã đặt kế hoạch từ nhà ('We're going to stay 3 nights') → dùng BE GOING TO.",
    ],
    vietnameseTraps: [
      "Viết *will to call hoặc *will calling sau will.",
      "Viết *I will can check in early (SAI → đúng: I will be able to check in early / I can check in early).",
    ],
    examples: [
      {
        en: "The front desk phone is ringing. I'll answer it.",
        vi: "Điện thoại quầy lễ tân đang reo. Tôi sẽ nghe máy ngay.",
        difficulty: "easy",
        components: [
          { part: "The front desk phone is ringing", role: "Tình huống tức thời", note: "Kích hoạt quyết định ngay lúc nói" },
          { part: "I'll answer", role: "I + will + V0", note: "Quyết định tức thời" },
        ],
      },
      {
        en: "Will they take the airport shuttle to the hotel?",
        vi: "Họ sẽ đi xe trung chuyển sân bay đến khách sạn phải không?",
        difficulty: "easy",
        components: [
          { part: "Will", role: "Trợ động từ đảo ngữ", note: "Câu hỏi Yes/No" },
          { part: "they take", role: "Chủ ngữ + V0", note: "Động từ giữ nguyên thể" },
        ],
      },
      {
        en: "I'll pay for room service, but I won't pay extra for Wi-Fi.",
        vi: "Tôi sẵn lòng trả tiền dịch vụ phòng, nhưng tôi sẽ không trả thêm tiền cho Wi-Fi.",
        difficulty: "medium",
        components: [
          { part: "I'll pay", role: "Willingness (sẵn lòng)", note: "Khẳng định với 'll" },
          { part: "I won't pay", role: "Refusal (không sẵn lòng)", note: "Phủ định won't + V0" },
        ],
      },
      {
        en: "We're going to stay at the Plaza Hotel next weekend; we already booked a suite.",
        vi: "Cuối tuần tới chúng tôi sẽ ở khách sạn Plaza; chúng tôi đã đặt sẵn một phòng thượng hạng rồi.",
        difficulty: "medium",
        components: [
          { part: "We're going to stay", role: "Kế hoạch đã định trước", note: "Đã đặt phòng trước → dùng be going to" },
        ],
      },
      {
        en: "You won't have to order room service if you arrive before 10:00 p.m.",
        vi: "Bạn sẽ không phải gọi dịch vụ phòng nếu đến trước 10 giờ tối.",
        difficulty: "hard",
        components: [
          { part: "won't have to order", role: "Nghĩa vụ tương lai (Booster)", note: "will/won't + have to + V0 hợp lệ" },
        ],
      },
    ],
    sourceDoc: "Top Notch Level 2 (3rd Ed.) & Grammar Booster",
    sourcePage: "Textbook p.28, 129–130; FEG p.5–6",
    sourceType: "SOURCE_DOCUMENT",
  },
  {
    code: "GR-U3-02",
    unitId: 3,
    title: "The Real Conditional (Present Factual & Future Type 1)",
    vietnameseTitle: "Câu điều kiện có thật (Hiện tại sự thật & Tương lai loại 1)",
    difficulty: 2,
    concept:
      "Câu điều kiện có thật diễn tả kết quả chắc chắn (sự thật hiển nhiên/thói quen) hoặc kết quả có thể xảy ra trong tương lai dưới một điều kiện thực tế. Gồm 2 mệnh đề: mệnh đề điều kiện (If-clause) và mệnh đề kết quả (Result-clause).",
    formula: "Factual: If + S + V(s/es), S + V(s/es)  |  Future: If + S + V(s/es), S + will / be going to + V0",
    usages: [
      "Future Real Conditional (Loại 1): điều kiện có thể xảy ra ở hiện tại/tương lai (If we don't hurry, we'll miss our flight.)",
      "Present Real Conditional (Factual / Loại 0 — Booster): sự thật khoa học hoặc quy luật luôn đúng (If it rains, flights are delayed.)",
      "Có thể đảo thứ tự 2 mệnh đề; chỉ dùng dấu phẩy khi mệnh đề If đứng trước.",
    ],
    signals: ["If + Simple Present", "unless (= if ... not)", "whenever (factual)", "will / won't / be going to in main clause"],
    examRecognition: [
      "BẪY KINH ĐIỂN #1: KHÔNG BAO GIỜ dùng 'will' hay 'be going to' bên trong mệnh đề IF (*If it will rain... → SAI 100%).",
      "Nhìn mệnh đề chính có 'will + V0' → mệnh đề IF PHẢI chia Hiện tại đơn (chú ý thêm -s/-es với ngôi 3 số ít: he/she/it!).",
      "Câu hỏi đảo ngữ ở mệnh đề chính, KHÔNG đảo ở mệnh đề IF (If they don't have a room, will you stay elsewhere?).",
    ],
    affirmativeForm: "If the hotel has a pool, we will swim every morning.",
    negativeForm: "If they don't have a non-smoking room, I won't stay there.",
    questionForm: "Where will you stay if the hotel is full tonight?",
    specialCases: [
      "Dấu phẩy: 'If A, B.' (CÓ phẩy) vs 'B if A.' (KHÔNG phẩy).",
      "Trong Future Real Conditional, mệnh đề kết quả có thể dùng 'be going to' hoặc modal (can, may, should) thay cho 'will'.",
      "Trong Present Factual Conditional, có thể thay 'if' bằng 'when' hoặc 'whenever' (When you heat water to 100°C, it boils).",
    ],
    memoryTips: [
      "Thần chú chống sai: 'IF dị ứng WILL — thấy WILL trong vế IF là gạch thẳng tay!'",
      "Công thức ngắn gọn: If + Hiện tại đơn, Tương lai đơn.",
    ],
    vietnameseTraps: [
      "Dịch sát nghĩa tiếng Việt 'Nếu ngày mai trời sẽ mưa...' nên viết *If it will rain tomorrow (SAI → If it rains tomorrow).",
      "Quên chia -s/-es cho chủ ngữ số ít trong vế If (*If she arrive late → SAI; đúng: If she arrives late).",
    ],
    examples: [
      {
        en: "If we don't hurry, we will miss the airport shuttle.",
        vi: "Nếu chúng ta không nhanh lên, ta sẽ lỡ xe trung chuyển ra sân bay.",
        difficulty: "easy",
        components: [
          { part: "If we don't hurry,", role: "If-clause (Hiện tại đơn)", note: "Có dấu phẩy khi If đứng đầu" },
          { part: "we will miss the airport shuttle", role: "Result-clause (will + V0)", note: "Kết quả tương lai" },
        ],
      },
      {
        en: "I will book a suite if the price is affordable.",
        vi: "Tôi sẽ đặt phòng thượng hạng nếu giá cả phải chăng.",
        difficulty: "easy",
        components: [
          { part: "I will book a suite", role: "Result-clause đứng đầu", note: "Không cần dấu phẩy trước if" },
          { part: "if the price is affordable", role: "If-clause (to be hiện tại)", note: "price số ít → is" },
        ],
      },
      {
        en: "If they don't have a non-smoking room, will you stay at a different hotel?",
        vi: "Nếu họ không còn phòng không hút thuốc, bạn sẽ ở khách sạn khác chứ?",
        difficulty: "medium",
        components: [
          { part: "If they don't have...", role: "If-clause phủ định", note: "Hiện tại đơn" },
          { part: "will you stay...?", role: "Câu hỏi ở mệnh đề kết quả", note: "Đảo will lên trước you" },
        ],
      },
      {
        en: "Whenever a guest checks out late, the hotel charges an extra fee.",
        vi: "Bất cứ khi nào khách trả phòng trễ, khách sạn đều thu thêm phụ phí.",
        difficulty: "medium",
        components: [
          { part: "Whenever a guest checks out late,", role: "Present Real Conditional (Factual)", note: "Quy luật luôn đúng" },
          { part: "the hotel charges", role: "Hiện tại đơn ở cả 2 vế", note: "hotel số ít → charges" },
        ],
      },
      {
        en: "Are you going to ask the concierge for recommendations if you arrive before noon?",
        vi: "Bạn có định nhờ nhân viên hỗ trợ khách gợi ý địa điểm nếu bạn đến trước buổi trưa không?",
        difficulty: "hard",
        components: [
          { part: "Are you going to ask...", role: "Result-clause với be going to", note: "Hợp lệ trong Future Real Conditional" },
          { part: "if you arrive before noon", role: "If-clause hiện tại đơn", note: "Tuyệt đối không dùng 'if you will arrive'" },
        ],
      },
    ],
    sourceDoc: "Top Notch Level 2 (3rd Ed.) & Grammar Booster",
    sourcePage: "Textbook p.30, 130–131; FEG p.6–7",
    sourceType: "SOURCE_DOCUMENT",
  },

  // ==================== UNIT 4 ====================
  {
    code: "GR-U4-01",
    unitId: 4,
    title: "The Past Continuous vs Simple Past (when & while)",
    vietnameseTitle: "Thì Quá khứ tiếp diễn kết hợp Quá khứ đơn",
    difficulty: 2,
    concept:
      "Thì Quá khứ tiếp diễn (was/were + V-ing) diễn tả hành động ĐANG DIỄN RA tại một thời điểm cụ thể trong quá khứ hoặc làm nền cho một hành động ngắn hơn (Quá khứ đơn) xen vào. Cũng diễn tả hai hành động song song trong quá khứ.",
    formula: "S + was/were + V-ing  |  While + S + was/were + V-ing, S + V2/ed  |  S + was/were + V-ing + when + S + V2/ed",
    usages: [
      "Hành động đang diễn ra (Past Continuous) thì hành động khác xen vào (Simple Past): He was texting when he hit another car.",
      "Hai hành động diễn ra đồng thời trong quá khứ: While she was driving, her husband was reading the map.",
      "Hành động đang xảy ra tại một giờ cụ thể trong quá khứ: At 8:00 last night, I was driving home.",
    ],
    signals: ["while + Past Continuous", "when + Simple Past (or Past Continuous)", "at 7 a.m. yesterday", "at that time"],
    examRecognition: [
      "Xác định hành động DÀI (đang diễn ra, nền) → Past Continuous (was/were + V-ing); hành động NGẮN (xen vào, đột ngột) → Simple Past (V2/ed).",
      "Sau 'While' hầu như luôn là Past Continuous (was/were + V-ing).",
      "Chia đúng 'was' (I/He/She/It/số ít) vs 'were' (You/We/They/số nhiều).",
    ],
    affirmativeForm: "I/He/She/It + was + V-ing  |  You/We/They + were + V-ing",
    negativeForm: "S + wasn't / weren't + V-ing",
    questionForm: "Was / Were + S + V-ing?  |  What were you doing when the accident happened?",
    specialCases: [
      "Động từ trạng thái (know, want, believe, own) thường KHÔNG chia tiếp diễn.",
      "Quy tắc gấp đôi phụ âm cuối trước -ing: stop → stopping, hit → hitting, get → getting; KHÔNG gấp đôi w/x/y (fix → fixing, snow → snowing).",
    ],
    memoryTips: [
      "Mẹo tai nạn giao thông Unit 4: 'Đang lái/nhắn tin (was driving/texting) → BÙM! Đâm xe (hit/crashed/had an accident)'. Hành động 'BÙM' ngắn gọn luôn là Quá khứ đơn!",
    ],
    vietnameseTraps: [
      "Chia sai 'I were' thay vì 'I was' trong câu kể quá khứ (chỉ dùng 'If I were' trong điều kiện loại 2 Unit 10!).",
      "Quên trợ động từ was/were (*While I walking down the street → SAI; đúng: While I was walking).",
    ],
    examples: [
      {
        en: "He was driving too fast when he had the accident.",
        vi: "Anh ấy đang lái xe quá nhanh thì gặp tai nạn.",
        difficulty: "easy",
        components: [
          { part: "He was driving", role: "Hành động nền (Past Continuous)", note: "He + was + V-ing" },
          { part: "when he had the accident", role: "Hành động xen vào (Simple Past)", note: "have → had (V2)" },
        ],
      },
      {
        en: "While I was walking down the street, I saw an old friend.",
        vi: "Trong khi tôi đang đi bộ xuống phố, tôi nhìn thấy một người bạn cũ.",
        difficulty: "easy",
        components: [
          { part: "While I was walking", role: "While + Past Continuous", note: "Đang diễn ra" },
          { part: "I saw an old friend", role: "Simple Past", note: "see → saw (xen vào)" },
        ],
      },
      {
        en: "It was raining heavily, and the windshield wipers weren't working.",
        vi: "Trời đang mưa rất to và cần gạt nước lại không hoạt động.",
        difficulty: "medium",
        components: [
          { part: "It was raining", role: "Past Continuous khẳng định", note: "It + was + V-ing" },
          { part: "the windshield wipers weren't working", role: "Past Continuous phủ định", note: "wipers số nhiều → weren't" },
        ],
      },
      {
        en: "While Claudia was picking up the rental car, Alex was calling the hotel.",
        vi: "Trong khi Claudia đang đi lấy xe thuê, Alex đang gọi điện cho khách sạn.",
        difficulty: "medium",
        components: [
          { part: "was picking up", role: "Hành động song song 1", note: "Cả hai đều kéo dài đồng thời" },
          { part: "was calling", role: "Hành động song song 2", note: "Past Continuous song song" },
        ],
      },
      {
        en: "Were you paying attention to the road when the other driver cut you off?",
        vi: "Bạn có đang tập trung nhìn đường lúc tài xế kia tạt đầu xe bạn không?",
        difficulty: "hard",
        components: [
          { part: "Were you paying attention", role: "Câu hỏi Past Continuous", note: "Đảo Were trước you" },
          { part: "when the other driver cut you off", role: "Mệnh đề xen vào Simple Past", note: "cut → cut (V2 bất quy tắc)" },
        ],
      },
    ],
    sourceDoc: "Top Notch Level 2 (3rd Ed.) & Grammar Booster",
    sourcePage: "Textbook p.40–41, 131; FEG p.7–8",
    sourceType: "SOURCE_DOCUMENT",
  },
  {
    code: "GR-U4-02",
    unitId: 4,
    title: "Placement of Direct Objects with Separable Phrasal Verbs",
    vietnameseTitle: "Vị trí tân ngữ trực tiếp với cụm động từ tách được (Phrasal Verbs)",
    difficulty: 2,
    concept:
      "Cụm động từ (Phrasal Verb = Động từ chính + tiểu từ particle) có thể tách rời khi nhận tân ngữ trực tiếp. Nếu tân ngữ là DANH TỪ, nó có thể đứng SAU hoặc GIỮA cụm động từ. Nếu tân ngữ là ĐẠI TỪ (me, you, him, her, it, us, them), nó BẮT BUỘC đứng GIỮA động từ chính và tiểu từ.",
    formula: "Danh từ: V + particle + Noun  HOẶC  V + Noun + particle  |  Đại từ: V + pronoun + particle (BẮT BUỘC)",
    usages: [
      "5 cụm động từ ô tô trọng tâm Top Notch 2 Unit 4: turn on (bật), turn off (tắt), fill up (đổ đầy xăng), pick up (đón/lấy xe), drop off (trả xe/thả khách).",
      "Với danh từ: 'Turn on the headlights' = 'Turn the headlights on' (đều đúng).",
      "Với đại từ: 'Turn them on' (ĐÚNG) — '*Turn on them' (SAI HOÀN TOÀN).",
    ],
    signals: ["turn on", "turn off", "turn up", "turn down", "fill up", "pick up", "drop off", "it / them / him / her / us"],
    examRecognition: [
      "NHÌN TÂN NGỮ trước tiên: Thấy it / them / him / her / us / me → CHỈ CHỌN cấu trúc 'V + pronoun + particle' (fill it up, drop it off, turn them on).",
      "Loại ngay lập tức mọi đáp án có 'on it', 'off it', 'up it', 'off them', 'up us' với cụm động từ tách được!",
      "Đừng nhầm với lỗi diễn đạt trong tài liệu Studocu (*đứng trước phrasal verb → SAI; đúng là đứng GIỮA verb và particle).",
    ],
    affirmativeForm: "I'll fill up the tank. = I'll fill the tank up. = I'll fill it up.",
    negativeForm: "I can't turn the air conditioning off. = I can't turn it off.",
    questionForm: "What time can I pick the car up? = What time can I pick it up?",
    specialCases: [
      "Nếu cụm danh từ tân ngữ rất dài, thường đặt sau tiểu từ để câu dễ nghe (Turn on the headlights that were repaired yesterday).",
      "Trọng âm phát âm Unit 4: nhấn mạnh vào tiểu từ (turn it ON, fill it UP, drop it OFF).",
    ],
    memoryTips: [
      "Mẹo 'KẸP BÁNH MÌ ĐẠI TỪ': Đại từ (it, them, us) nhỏ xíu nên phải được KẸP Ở GIỮA 2 lát bánh mì Verb và Particle → [fill] + (it) + [up]!",
    ],
    vietnameseTraps: [
      "Dịch thẳng từ tiếng Việt 'bật nó lên / tắt nó đi' nhưng lại viết *turn on it / *turn off it (SAI!).",
      "Hiểu nhầm câu giải thích sai trong Studocu ('đứng trước phrasal verb') thành *I it filled up (SAI!).",
    ],
    examples: [
      {
        en: "The car is almost out of gas. Please fill it up.",
        vi: "Xe sắp hết xăng rồi. Làm ơn đổ đầy bình giúp nhé.",
        difficulty: "easy",
        components: [
          { part: "fill", role: "Động từ chính", note: "Cụm động từ fill up" },
          { part: "it", role: "Đại từ tân ngữ", note: "Bắt buộc đứng giữa fill và up" },
          { part: "up", role: "Tiểu từ (Particle)", note: "Đứng cuối" },
        ],
      },
      {
        en: "Could you turn on the windshield wipers? / Could you turn the windshield wipers on?",
        vi: "Bạn có thể bật cần gạt nước kính chắn gió lên không?",
        difficulty: "easy",
        components: [
          { part: "the windshield wipers", role: "Danh từ tân ngữ", note: "Đứng giữa hoặc sau cụm động từ đều đúng" },
        ],
      },
      {
        en: "The taillights aren't working. I can't turn them on.",
        vi: "Đèn hậu không hoạt động. Tôi không thể bật chúng lên được.",
        difficulty: "medium",
        components: [
          { part: "them", role: "Đại từ số nhiều", note: "Thay cho taillights; bắt buộc đứng giữa turn và on" },
        ],
      },
      {
        en: "We have to return the rental car before 6:00, so let's drop it off early at the airport.",
        vi: "Chúng ta phải trả xe thuê trước 6 giờ, nên hãy mang trả nó sớm ở sân bay nhé.",
        difficulty: "medium",
        components: [
          { part: "drop it off", role: "V + pronoun + particle", note: "Không được viết *drop off it" },
        ],
      },
      {
        en: "Thanks for fixing my sedan—what time can I pick it up tomorrow?",
        vi: "Cảm ơn đã sửa chiếc sedan của tôi — mấy giờ ngày mai tôi có thể đến lấy xe?",
        difficulty: "hard",
        components: [
          { part: "pick it up", role: "Câu hỏi với phrasal verb", note: "it vẫn kẹp chặt giữa pick và up" },
        ],
      },
    ],
    sourceDoc: "Top Notch Level 2 (3rd Ed.) & ENT203 Final Exam Grammar (Corrected)",
    sourcePage: "Textbook p.42–43; FEG p.8–9",
    sourceType: "CORRECTED_FROM_SOURCE",
  },

  // ==================== UNIT 5 ====================
  {
    code: "GR-U5-01",
    unitId: 5,
    title: "Quantifiers for Indefinite Quantities (some/any, many/much, a lot of, too/enough, fewer/less)",
    vietnameseTitle: "Lượng từ bất định với danh từ đếm được và không đếm được",
    difficulty: 2,
    concept:
      "Lượng từ xác định số lượng/khối lượng không cụ thể. Điểm cốt lõi là phân biệt Danh từ đếm được số nhiều (combs, razors, nail files) và Danh từ không đếm được (shampoo, soap, toothpaste, sunscreen, makeup, money).",
    formula: "Count plural: some/any, a lot of, many, too many, fewer, enough | Non-count: some/any, a lot of, much, too much, less, enough",
    usages: [
      "some: dùng trong câu khẳng định (cả count plural và non-count) & câu hỏi lời mời/đề nghị lịch sự (Could I get some nail files?).",
      "any: dùng trong câu phủ định và câu hỏi thông thường (There isn't any shampoo left.).",
      "a lot of / lots of: dùng cho CẢ count plural và non-count (phổ biến trong khẳng định & hỏi).",
      "many / too many / fewer: CHỈ dùng cho danh từ đếm được số nhiều (many brands, fewer customers).",
      "much / too much / less: CHỈ dùng cho danh từ không đếm được (much sunscreen, less shampoo).",
      "enough: dùng cho CẢ hai loại (enough soap, enough razors).",
    ],
    signals: ["Danh từ số nhiều (-s/-es: combs, razors, brushes)", "Danh từ không đếm được (shampoo, soap, toothpaste, makeup, lotion, dental floss, hairspray)"],
    examRecognition: [
      "Bước 1: Nhìn danh từ ngay sau chỗ trống → Đếm được số nhiều (có -s) hay Không đếm được (chất lỏng, kem, bột, đồ mỹ phẩm)?",
      "Bước 2: Nhìn thể câu (Khẳng định / Phủ định / Nghi vấn) để chọn some vs any, many vs much.",
      "Nhớ nhóm Non-count rất hay thi ở Unit 5: shampoo, soap, toothpaste, shaving cream, deodorant, sunscreen, makeup, mascara, nail polish, dental floss, hairspray, hand lotion.",
    ],
    affirmativeForm: "We need some sunscreen and a lot of combs.",
    negativeForm: "There isn't much shampoo, and there aren't any razors left.",
    questionForm: "Do you have any toothpaste? / How many toothbrushes do we need?",
    specialCases: [
      "Dùng đơn vị chứa (containers) để biến non-count thành đếm được: a bottle of shampoo, a tube of toothpaste, a bar of soap, a can of shaving cream.",
      "Trong câu khẳng định thường, người bản xứ ưu tiên 'a lot of' hơn 'much' (We have a lot of soap — tự nhiên hơn 'We have much soap').",
      "Phân biệt so sánh ít hơn (Booster p.133): fewer + count plural (fewer brands) vs less + non-count (less lotion).",
    ],
    memoryTips: [
      "Mẹo 'Chữ M-N': maNy → đếm được (N = Number); muCH → không đếm được (CH = Chất lỏng/Chất kem).",
      "Mẹo 'Fewer - Less': FEWER cho vật đếm từng cái (Fewer fingers), LESS cho chất lỏng (Less liquid).",
    ],
    vietnameseTraps: [
      "Tưởng 'soap / toothpaste / makeup / shampoo' đếm được nên viết *many shampoo hoặc *a toothpaste (SAI → phải là much shampoo / a tube of toothpaste).",
      "Dùng 'some' trong câu phủ định thường (*There isn't some soap → SAI; đúng: There isn't any soap).",
    ],
    examples: [
      {
        en: "There isn't much shampoo left in the bottle.",
        vi: "Trong chai không còn nhiều dầu gội nữa.",
        difficulty: "easy",
        components: [
          { part: "There isn't", role: "Câu phủ định số ít", note: "Non-count chia động từ số ít" },
          { part: "much", role: "Lượng từ không đếm được", note: "Đi với shampoo" },
          { part: "shampoo", role: "Danh từ không đếm được", note: "Không thêm -s" },
        ],
      },
      {
        en: "We bought some combs and some sunscreen for the beach trip.",
        vi: "Chúng tôi đã mua vài chiếc lược và một ít kem chống nắng cho chuyến đi biển.",
        difficulty: "easy",
        components: [
          { part: "some combs", role: "some + danh từ đếm được số nhiều", note: "Câu khẳng định" },
          { part: "some sunscreen", role: "some + danh từ không đếm được", note: "some dùng được cho cả hai" },
        ],
      },
      {
        en: "She doesn't want any makeup, and he doesn't need any razors.",
        vi: "Cô ấy không muốn mỹ phẩm nào, và anh ấy cũng không cần dao cạo râu nào.",
        difficulty: "medium",
        components: [
          { part: "doesn't want any makeup", role: "Phủ định + any + non-count", note: "makeup không đếm được" },
          { part: "doesn't need any razors", role: "Phủ định + any + plural count", note: "razors đếm được số nhiều" },
        ],
      },
      {
        en: "This salon has too many customers on Sundays, and there aren't enough stylists.",
        vi: "Salon này có quá đông khách vào Chủ nhật, và không có đủ thợ làm tóc.",
        difficulty: "medium",
        components: [
          { part: "too many customers", role: "Quá nhiều + count plural", note: "Booster Unit 5" },
          { part: "not enough stylists", role: "Không đủ + count plural", note: "enough dùng trước danh từ" },
        ],
      },
      {
        en: "The new store carries fewer brands of lipstick and uses less plastic packaging.",
        vi: "Cửa hàng mới bán ít thương hiệu son môi hơn và dùng ít bao bì nhựa hơn.",
        difficulty: "hard",
        components: [
          { part: "fewer brands", role: "fewer + count plural", note: "brands đếm được" },
          { part: "less plastic packaging", role: "less + non-count", note: "packaging không đếm được" },
        ],
      },
    ],
    sourceDoc: "Top Notch Level 2 (3rd Ed.) & Grammar Booster",
    sourcePage: "Textbook p.52, 132–133; FEG p.9–10",
    sourceType: "SOURCE_DOCUMENT",
  },
  {
    code: "GR-U5-02",
    unitId: 5,
    title: "Indefinite Pronouns (someone / no one / anyone & something / nothing / anything)",
    vietnameseTitle: "Đại từ bất định (someone, no one, anyone & something, nothing, anything)",
    difficulty: 2,
    concept:
      "Đại từ bất định thay thế cho người hoặc vật không xác định cụ thể. Tất cả đại từ bất định luôn đi với ĐỘNG TỪ SỐ ÍT. Lưu ý quan trọng nhất: KHÔNG dùng phủ định kép với 'no one / nothing'.",
    formula: "Khẳng định: someone/something/no one/nothing + V(số ít) | Phủ định: not + ... + anyone/anything | Hỏi: anyone/someone/anything/something",
    usages: [
      "someone / somebody (ai đó) & something (cái gì đó): dùng trong câu khẳng định và câu hỏi lời mời/đề nghị.",
      "no one / nobody (không ai cả) & nothing (không gì cả): dùng trong câu có ĐỘNG TỪ KHẲNG ĐỊNH để mang nghĩa phủ định.",
      "anyone / anybody (bất kỳ ai) & anything (bất cứ thứ gì): dùng trong câu có ĐỘNG TỪ PHỦ ĐỊNH và câu hỏi.",
    ],
    signals: ["is / was / has (luôn số ít!)", "isn't / didn't / can't → anyone / anything", "is / saw / was (nghĩa 'không có') → no one / nothing"],
    examRecognition: [
      "KIỂM TRA ĐỘNG TỪ TRƯỚC CHỖ TRỐNG: Nếu động từ ĐÃ CÓ 'not' (isn't, didn't, can't) → chọn ANYONE / ANYTHING (cấm chọn no one/nothing!).",
      "Nếu động từ KHÔNG CÓ 'not' nhưng ngữ cảnh mang nghĩa 'không có ai/cái gì' → chọn NO ONE / NOTHING.",
      "Động từ chia theo đại từ bất định LUÔN LÀ SỐ ÍT (Someone IS waiting; Nobody KNOWS; Everything IS ready).",
    ],
    affirmativeForm: "Someone is available for a haircut. | No one is waiting right now.",
    negativeForm: "There isn't anyone available at 3:00. | I didn't buy anything at the spa.",
    questionForm: "Can anyone / someone give me a manicure at 4:00? | Is anything wrong?",
    specialCases: [
      "CẤM PHỦ ĐỊNH KÉP: 'There isn't anything' = 'There is nothing'. TUYỆT ĐỐI KHÔNG viết *There isn't nothing hoặc *I didn't see no one.",
      "someone/somebody và no one/nobody đồng nghĩa (no one viết tách 2 từ, không viết *noone).",
    ],
    memoryTips: [
      "Quy tắc 'MỘT DẤU TRỪ': Trong một mệnh đề tiếng Anh chỉ được có 1 từ phủ định: hoặc 'not + any-', hoặc 'động từ khẳng định + no-'. Có 2 dấu trừ = SAI!",
    ],
    vietnameseTraps: [
      "Dịch thẳng 'không có ai cả' thành *There isn't no one (SAI → There isn't anyone / There is no one).",
      "Chia động từ số nhiều sau everyone/someone (*Everyone are here → SAI; đúng: Everyone is here).",
    ],
    examples: [
      {
        en: "Someone is available to cut your hair at 2:30.",
        vi: "Có nhân viên rảnh để cắt tóc cho bạn lúc 2 giờ 30.",
        difficulty: "easy",
        components: [
          { part: "Someone", role: "Đại từ bất định (khẳng định)", note: "Ngôi 3 số ít" },
          { part: "is", role: "Động từ số ít", note: "Không dùng are" },
        ],
      },
      {
        en: "I knocked on the door, but there was no one inside.",
        vi: "Tôi đã gõ cửa, nhưng không có ai ở bên trong.",
        difficulty: "easy",
        components: [
          { part: "there was", role: "Động từ khẳng định số ít", note: "Chưa có not" },
          { part: "no one", role: "Đại từ mang nghĩa phủ định", note: "Tạo thành 1 dấu phủ định duy nhất" },
        ],
      },
      {
        en: "There isn't anyone waiting for a facial right now.",
        vi: "Hiện tại không có ai đang chờ chăm sóc da mặt cả.",
        difficulty: "medium",
        components: [
          { part: "isn't", role: "Động từ phủ định", note: "Đã chứa not" },
          { part: "anyone", role: "Đại từ bất định cho phủ định", note: "Cấm dùng no one sau isn't" },
        ],
      },
      {
        en: "Can someone or anyone recommend a good dermatologist?",
        vi: "Có ai có thể giới thiệu cho tôi một bác sĩ da liễu giỏi không?",
        difficulty: "medium",
        components: [
          { part: "Can someone / anyone", role: "Câu hỏi đề nghị", note: "Cả someone và anyone đều hợp lệ trong câu hỏi" },
        ],
      },
      {
        en: "There isn't anything in the store that can make you look ten years younger overnight.",
        vi: "Không có thứ gì trong cửa hàng có thể khiến bạn trẻ ra mười tuổi chỉ sau một đêm.",
        difficulty: "hard",
        components: [
          { part: "isn't anything", role: "= is nothing", note: "Tránh bẫy phủ định kép *isn't nothing" },
        ],
      },
    ],
    sourceDoc: "Top Notch Level 2 (3rd Ed.) & Grammar Booster",
    sourcePage: "Textbook p.54, 133–134; FEG p.10–11",
    sourceType: "SOURCE_DOCUMENT",
  },

  // ==================== UNIT 6 ====================
  {
    code: "GR-U6-01",
    unitId: 6,
    title: "Used to / didn't use to vs Be used to / Get used to (+ would)",
    vietnameseTitle: "Phân biệt used to + V0, be/get used to + V-ing/N và would + V0",
    difficulty: 3,
    concept:
      "Ba cấu trúc rất dễ nhầm trong đề thi ENT203: (1) 'used to + V0' chỉ thói quen/trạng thái trong quá khứ NAY KHÔNG CÒN NỮA; (2) 'be used to + V-ing/N' nghĩa là ĐÃ QUEN VỚI; (3) 'get used to + V-ing/N' nghĩa là ĐANG DẦN QUEN VỚI.",
    formula: "S + used to + V0 (Phủ định: didn't use to + V0) | S + be/get + used to + V-ing/Noun",
    usages: [
      "used to + V0: thói quen HOẶC trạng thái quá khứ đã chấm dứt (I used to eat fast food, but now I eat salads. / I used to be overweight.)",
      "be used to + V-ing/N: đã quen thuộc, không còn bỡ ngỡ (chia 'be' theo mọi thì; 'used' KHÔNG BAO GIỜ mất chữ -d).",
      "get used to + V-ing/N: quá trình thích nghi dần (chia 'get' theo mọi thì; 'used' KHÔNG BAO GIỜ mất chữ -d).",
      "would + V0 (Booster p.135): chỉ hành động lặp đi lặp lại trong quá khứ — KHÔNG dùng cho trạng thái (be, have, live, like, hate).",
    ],
    signals: ["...but now I don't / ...but now I do", "when I was a child", "be/get + ___ + V-ing/Noun", "didn't / Did ... use to"],
    examRecognition: [
      "BẪY #1: Sau 'didn't' và 'Did + S', 'used to' PHẢI bỏ -d thành 'use to' (I didn't use to like broccoli. / Did you use to drink coffee?).",
      "BẪY #2: Thấy 'am/is/are/was/were' hoặc 'get/got/will get' đứng trước → 'used to' luôn giữ -d và theo sau PHẢI là V-ing hoặc Danh từ!",
      "BẪY #3: Thấy '...but now...' đối lập quá khứ – hiện tại → chọn 'used to + V0' / 'didn't use to + V0'.",
      "BẪY #4 (Booster): Động từ trạng thái (be, have, like) trong quá khứ CHỈ dùng 'used to', cấm dùng 'would' (*I would have a big kitchen → SAI).",
    ],
    affirmativeForm: "I used to love candy. | She is used to eating spicy food. | You'll get used to living here.",
    negativeForm: "I didn't use to eat vegetables. | He wasn't used to the hot weather. | We couldn't get used to the noise.",
    questionForm: "Did you use to skip breakfast? | Are you used to cooking? | Has Tom gotten used to driving on the left?",
    specialCases: [
      "Trong 'be/get used to', từ 'used' là TÍNH TỪ nên trong phủ định/câu hỏi KHÔNG bỏ -d (*Is he use to...? → SAI; đúng: Is he used to...?).",
      "Sửa lỗi nghiêm trọng trong tài liệu Studocu: KHÔNG nói '*read to the book' (đúng: read books), KHÔNG nói '*S + not get usd to', và chủ ngữ 'Tom' phải dùng 'Has Tom gotten used to...' (không dùng 'Have Tom').",
    ],
    memoryTips: [
      "Nhìn trước 'used to': KHÔNG có be/get → cộng V0 (đã từng). CÓ be/get → cộng V-ing/Noun (quen với).",
      "Mẹo bỏ -d: Có 'did / didn't' gánh quá khứ rồi → 'use to' bỏ -d!",
    ],
    vietnameseTraps: [
      "Viết *I didn't used to like coffee hoặc *Did you used to...? (quên bỏ -d sau did).",
      "Viết *I am used to eat spicy food (dùng V0 thay vì V-ing sau 'be used to').",
      "Viết *I'm used to eat meat khi thực ra muốn nói 'ngày xưa tôi từng ăn thịt' (I used to eat meat).",
    ],
    examples: [
      {
        en: "I used to eat a lot of junk food, but now I follow a balanced diet.",
        vi: "Trước đây tôi từng ăn rất nhiều đồ ăn vặt, nhưng giờ tôi theo chế độ ăn cân bằng.",
        difficulty: "easy",
        components: [
          { part: "I used to eat", role: "Thói quen quá khứ (+ V0)", note: "Không còn ở hiện tại" },
          { part: "but now I follow", role: "Vế đối lập hiện tại", note: "Dấu hiệu kinh điển của used to" },
        ],
      },
      {
        en: "I didn't use to like coffee, but now I drink it every morning.",
        vi: "Trước đây tôi không thích cà phê, nhưng giờ sáng nào tôi cũng uống.",
        difficulty: "easy",
        components: [
          { part: "didn't use to", role: "Phủ định của used to", note: "Bỏ -d vì đã có didn't" },
          { part: "like", role: "V0 nguyên thể", note: "Động từ trạng thái" },
        ],
      },
      {
        en: "Did your family use to have dinner together every night?",
        vi: "Trước đây gia đình bạn có thường ăn tối cùng nhau mỗi tối không?",
        difficulty: "medium",
        components: [
          { part: "Did ... use to", role: "Câu hỏi quá khứ", note: "Bỏ -d sau Did" },
          { part: "have", role: "V0", note: "Nguyên thể" },
        ],
      },
      {
        en: "She is used to cooking healthy meals, and her children are getting used to eating broccoli.",
        vi: "Cô ấy đã quen với việc nấu các bữa ăn lành mạnh, và các con cô đang dần quen ăn bông cải xanh.",
        difficulty: "medium",
        components: [
          { part: "is used to cooking", role: "be used to + V-ing", note: "Đã quen rồi; giữ nguyên -d" },
          { part: "are getting used to eating", role: "get used to + V-ing", note: "Đang dần thích nghi" },
        ],
      },
      {
        en: "Has Tom gotten used to driving on the left yet?",
        vi: "Tom đã quen với việc lái xe bên trái chưa?",
        difficulty: "hard",
        components: [
          { part: "Has Tom gotten used to", role: "Present Perfect + get used to", note: "Sửa lỗi Studocu 'Have Tom' → 'Has Tom'" },
          { part: "driving", role: "Gerund (V-ing)", note: "'to' ở đây là giới từ nên đi với V-ing" },
        ],
      },
    ],
    sourceDoc: "Top Notch Level 2 (3rd Ed.) & Grammar Booster (Corrected from FEG)",
    sourcePage: "Textbook p.64, 134–135; FEG p.11–15",
    sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "GR-U6-02",
    unitId: 6,
    title: "Negative Yes/No Questions & Short-Answer Polarity",
    vietnameseTitle: "Câu hỏi Yes/No phủ định & Quy tắc trả lời chuẩn (Chống bẫy tiếng Việt)",
    difficulty: 3,
    concept:
      "Câu hỏi Yes/No dạng phủ định dùng để xác nhận điều người hỏi tin là đúng, bày tỏ sự ngạc nhiên, hoặc đưa ra lời mời/phàn nàn mạnh mẽ hơn. QUY TẮC VÀNG: Trả lời câu hỏi Yes/No phủ định GIỐNG HỆT câu hỏi khẳng định — dựa vào SỰ THẬT là CÓ (Yes) hay KHÔNG (No), tuyệt đối KHÔNG dịch kiểu tiếng Việt 'Vâng, không phải'.",
    formula: "Aren't / Isn't / Don't / Doesn't / Didn't / Haven't / Can't + S + ...?",
    usages: [
      "Xác nhận thông tin mình nghĩ là đúng: Isn't Jane a vegetarian? (Chẳng phải Jane ăn chay sao?)",
      "Bày tỏ sự ngạc nhiên: Aren't you allergic to seafood? Why are you eating shrimp?",
      "Đưa lời mời/đề nghị lịch sự hơn: Won't you stay for dinner? / Wouldn't you like some dessert?",
      "Bày tỏ phàn nàn: Can't the restaurant turn down the music?",
    ],
    signals: ["Isn't / Aren't / Wasn't / Weren't", "Don't / Doesn't / Didn't", "Haven't / Hasn't", "Can't / Won't / Wouldn't"],
    examRecognition: [
      "BẪY LỚN NHẤT ENT203 (đã phát hiện lỗi dạy ngược trong Studocu!): Đọc câu giải thích phía sau chỗ trống để biết SỰ THẬT là Khẳng định hay Phủ định.",
      "Ví dụ: A: Isn't Jeremy a lawyer? — B: ___. He's not a lawyer. → Sự thật là KHÔNG PHẢI → CHỌN 'No, he isn't.' (TUYỆT ĐỐI KHÔNG chọn 'Yes').",
      "Ví dụ: A: Doesn't Bob have two brothers? — B: ___. He has two younger brothers. → Sự thật là CÓ → CHỌN 'Yes, he does.'",
      "KHÔNG bao giờ viết tắt câu trả lời ngắn khẳng định (*Yes, he's → SAI; đúng: Yes, he is.).",
    ],
    affirmativeForm: "Q: Don't you like spicy food? → Fact = I like it → Answer: Yes, I do.",
    negativeForm: "Q: Don't you like spicy food? → Fact = I don't like it → Answer: No, I don't.",
    questionForm: "Contracted: Isn't she a vegan? | Formal uncontracted: Is she not a vegan?",
    specialCases: [
      "Dạng trang trọng không viết tắt: đặt 'not' SAU chủ ngữ (Is that not the oldest café on this street? — KHÔNG viết *Is not that...).",
      "Trong câu hỏi với ngôi 'I' và 'be': dùng 'Aren't I...?' (Aren't I right?), KHÔNG dùng *Amn't I.",
    ],
    memoryTips: [
      "Mẹo 'XÓA NOT TRONG ĐẦU': Gặp 'Isn't he happy?' → Tự xóa chữ n't thành 'Is he happy?' rồi trả lời bình thường: Nếu anh ấy vui → 'Yes, he is.'; Nếu anh ấy không vui → 'No, he isn't.'!",
    ],
    vietnameseTraps: [
      "BỊ LỪA BỞI BÀI DẠY SAI TRONG FILE STUDOCU: File FEG p.16–17 viết sai 'Didn't she come? - Yes, she did (Vâng, cô ấy đã không đến)'. SỰ THẬT: 'Yes, she did' = Cô ấy ĐÃ ĐẾN; 'No, she didn't' = Cô ấy KHÔNG ĐẾN!",
      "Viết tắt sai *Yes, he's / *Yes, I'm ở cuối câu trả lời ngắn.",
    ],
    examples: [
      {
        en: "A: Isn't Jane a vegetarian? — B: Yes, she is. She never eats meat.",
        vi: "A: Chẳng phải Jane là người ăn chay sao? — B: Đúng rồi, cô ấy ăn chay. Cô ấy không bao giờ ăn thịt.",
        difficulty: "easy",
        components: [
          { part: "Isn't Jane a vegetarian?", role: "Negative Yes/No Question", note: "Xác nhận thông tin" },
          { part: "Yes, she is.", role: "Câu trả lời khẳng định sự thật", note: "Không viết tắt *Yes, she's" },
        ],
      },
      {
        en: "A: Isn't Jeremy a lawyer? — B: No, he isn't. He's a nutritionist.",
        vi: "A: Jeremy không phải luật sư à? — B: Đúng vậy, anh ấy không phải luật sư. Anh ấy là chuyên gia dinh dưỡng.",
        difficulty: "easy",
        components: [
          { part: "No, he isn't.", role: "Phủ định sự thật", note: "Dù tiếng Việt nói 'Đúng vậy, không phải', tiếng Anh BẮT BUỘC dùng No + phủ định" },
        ],
      },
      {
        en: "A: Didn't she come to the dinner party? — B: Yes, she did! She arrived at 8:00.",
        vi: "A: Cô ấy không đến bữa tiệc tối à? — B: Có chứ, cô ấy có đến! Cô ấy tới lúc 8 giờ.",
        difficulty: "medium",
        components: [
          { part: "Didn't she come", role: "Negative QKĐ", note: "Chú ý sửa lỗi dịch ngược từ tài liệu Studocu" },
          { part: "Yes, she did!", role: "Khẳng định hành động ĐÃ xảy ra", note: "Cô ấy đã đến thật" },
        ],
      },
      {
        en: "Aren't you allergic to shellfish? Why are you eating those shrimp?",
        vi: "Bạn không bị dị ứng hải sản có vỏ à? Sao bạn lại đang ăn tôm thế?",
        difficulty: "medium",
        components: [
          { part: "Aren't you allergic to shellfish?", role: "Biểu đạt sự ngạc nhiên", note: "allergic to + danh từ" },
        ],
      },
      {
        en: "Wouldn't you like to try some homemade mango salad before we leave?",
        vi: "Bạn không muốn thử một chút gỏi xoài nhà làm trước khi chúng ta rời đi sao?",
        difficulty: "hard",
        components: [
          { part: "Wouldn't you like to try", role: "Lời mời nhiệt tình hơn", note: "Mạnh hơn Would you like to try?" },
        ],
      },
    ],
    sourceDoc: "Top Notch Level 2 (3rd Ed.) & Grammar Booster (Critical Fix from FEG p.16–17)",
    sourcePage: "Textbook p.66, 135–136; FEG p.15–17",
    sourceType: "CORRECTED_FROM_SOURCE",
  },

  // ==================== UNIT 7 ====================
  {
    code: "GR-U7-01",
    unitId: 7,
    title: "Gerunds (V-ing) and Infinitives (to V / V0)",
    vietnameseTitle: "Danh động từ (Gerunds) và Động từ nguyên mẫu (Infinitives)",
    difficulty: 3,
    concept:
      "Danh động từ (V-ing) và Động từ nguyên mẫu có 'to' (to + V0) đều có thể đóng vai trò như danh từ (chủ ngữ, bổ ngữ, tân ngữ). Sau mỗi động từ chính sẽ yêu cầu bắt buộc đi với V-ing, to V, V0, hoặc cả hai (có/không đổi nghĩa).",
    formula: "V + V-ing (enjoy, avoid, mind, suggest, finish, keep, practice, spend time) | V + to V (want, decide, plan, hope, agree, expect, afford, refuse, learn)",
    usages: [
      "Nhóm BẮT BUỘC + V-ing: enjoy, avoid, mind, finish, practice, suggest, consider, keep, miss, admit, deny, postpone, risk, spend/waste time, can't stand, can't help.",
      "Nhóm BẮT BUỘC + to V: want, plan, decide, hope, need, agree, refuse, promise, learn, expect, afford, manage, seem, would like.",
      "Nhóm đi với CẢ HAI (nghĩa gần như không đổi): like, love, hate, start, begin, continue, prefer.",
      "Nhóm ĐỔI NGHĨA: stop (V-ing: bỏ hẳn vs to V: dừng để làm việc khác); remember/forget (V-ing: việc đã xảy ra vs to V: việc cần làm); try (V-ing: thử vs to V: cố gắng).",
      "Negative Gerund (Booster p.136): đặt 'not' hoặc 'never' ngay trước V-ing (I like not going to bed late).",
    ],
    signals: ["enjoy / avoid / mind / suggest / spend time + ___", "decide / plan / hope / agree / afford + ___", "too + adj + to V", "adj + enough + to V"],
    examRecognition: [
      "Học thuộc 10 động từ vàng hay thi nhất: +V-ing (enjoy, avoid, mind, suggest, finish, practice, spend time) vs +to V (decide, plan, hope, agree, expect, want, refuse, afford).",
      "Thấy 'spend time / waste time' → CHỌN NGAY V-ing (sửa lỗi Speaking PDF '*spend time to help' → 'spend time helping').",
      "Thấy 'make / let / had better / would rather' → chọn V0 nguyên thể không to.",
    ],
    affirmativeForm: "She suggested going to the beach. | We decided to study together.",
    negativeForm: "I enjoy not waking up early on Sundays. | He decided not to argue.",
    questionForm: "Do you mind opening the window? | What do you plan to study?",
    specialCases: [
      "Need + to V (chủ động: I need to wash my car) vs Need + V-ing = need + to be + V3 (bị động: My car needs washing).",
      "Không dùng 'a fun' (*What a fun to be here → SAI; đúng: It's fun to be here / What fun!).",
      "Nghĩa chuẩn của 'afford' là 'đủ khả năng chi trả', KHÔNG phải 'ban cho' như lỗi Studocu.",
    ],
    memoryTips: [
      "Mẹo 'M-E-A-S-F-P' (+ V-ing): Mind, Enjoy, Avoid, Suggest, Finish, Practice (+ Spend time).",
      "Mẹo hướng tương lai (+ to V): Đa số động từ chỉ dự định tương lai (want, plan, hope, decide, promise, expect, agree) đều đi với 'to V'!",
    ],
    vietnameseTraps: [
      "Viết *suggest to go (SAI → suggest going), *avoid to eat (SAI → avoid eating), *spend time to help (SAI → spend time helping).",
      "Chia sai thì động từ chính hoặc quên -s (*He waste his time doing → He wastes his time doing).",
    ],
    examples: [
      {
        en: "She suggested going to the beach to relax after final exams.",
        vi: "Cô ấy đề nghị đi biển để thư giãn sau kỳ thi cuối kỳ.",
        difficulty: "easy",
        components: [
          { part: "suggested", role: "Động từ nhóm + V-ing", note: "Cấm dùng *suggested to go" },
          { part: "going", role: "Gerund (tân ngữ)", note: "V-ing" },
        ],
      },
      {
        en: "We decided to plan a surprise birthday party for our introverted friend.",
        vi: "Chúng tôi quyết định lên kế hoạch tiệc sinh nhật bất ngờ cho người bạn hướng nội.",
        difficulty: "easy",
        components: [
          { part: "decided", role: "Động từ nhóm + to V", note: "Dự định/quyết định" },
          { part: "to plan", role: "To-infinitive", note: "to + V0" },
        ],
      },
      {
        en: "I usually spend time helping my mother cook dinner in the evening.",
        vi: "Tôi thường dành thời gian giúp mẹ nấu bữa tối.",
        difficulty: "medium",
        components: [
          { part: "spend time", role: "Cấu trúc spend + time + V-ing", note: "Sửa lỗi Speaking PDF 'spend time to help'" },
          { part: "helping", role: "Gerund", note: "Bắt buộc V-ing" },
        ],
      },
      {
        en: "He stopped smoking last year, and on the way home today he stopped to buy fruit.",
        vi: "Anh ấy đã bỏ thuốc lá năm ngoái, và trên đường về nhà hôm nay anh dừng lại để mua trái cây.",
        difficulty: "medium",
        components: [
          { part: "stopped smoking", role: "stop + V-ing", note: "Bỏ hẳn một thói quen" },
          { part: "stopped to buy", role: "stop + to V", note: "Dừng hành động đang đi để làm việc khác" },
        ],
      },
      {
        en: "Avoiding too much criticism helps siblings develop stronger self-confidence.",
        vi: "Tránh chỉ trích quá mức giúp anh chị em phát triển sự tự tin vững vàng hơn.",
        difficulty: "hard",
        components: [
          { part: "Avoiding too much criticism", role: "Gerund phrase làm Chủ ngữ", note: "Chủ ngữ danh động từ luôn chia động từ số ít (helps)" },
          { part: "helps ... develop", role: "help + O + (to) V0", note: "Từ vựng Unit 7" },
        ],
      },
    ],
    sourceDoc: "Top Notch Level 2 (3rd Ed.) & Grammar Booster (Corrected from FEG & Speaking)",
    sourcePage: "Textbook p.76, 136–137; FEG p.18–22",
    sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "GR-U7-02",
    unitId: 7,
    title: "Gerunds as Objects of Prepositions",
    vietnameseTitle: "Danh động từ (V-ing) làm tân ngữ của giới từ",
    difficulty: 2,
    concept:
      "Bất cứ khi nào một động từ đứng ngay sau GIỚI TỪ (in, on, at, of, for, about, with, from, without, before, after, by, và đặc biệt là giới từ 'to' trong một số cụm cố định), động từ đó BẮT BUỘC ở dạng Gerund (V-ing).",
    formula: "Adj / Verb / Noun + Preposition + V-ing (hoặc + not/never + V-ing)",
    usages: [
      "Tính từ + giới từ + V-ing: interested in, good/bad at, tired of, sick of, excited about, worried about, happy about, afraid of, bored with, responsible for, capable of.",
      "Động từ + giới từ + V-ing: apologize for, complain about, talk/think/dream about, believe in, succeed in, insist on, thank (sb) for, prevent/stop (sb) from.",
      "Cụm kết thúc bằng giới từ 'TO' + V-ing (BẪY THI!): look forward to, be used to, get used to, be accustomed to, object to, be committed to, in addition to.",
    ],
    signals: ["interested in", "good at", "tired of", "sick of", "excited about", "worried about", "apologize for", "look forward to", "instead of", "without"],
    examRecognition: [
      "Thấy bất kỳ giới từ nào trước chỗ trống → 99% chọn V-ing!",
      "Cẩn thận bẫy 'to' là GIỚI TỪ: 'I look forward to HEARING from you' (ĐÚNG), '*look forward to hear' (SAI!).",
      "Nhớ đúng cặp giới từ hay thi: good AT, interested IN, tired/sick OF, worried/excited ABOUT, apologize FOR.",
    ],
    affirmativeForm: "She is excited about starting her new job. | I look forward to meeting you.",
    negativeForm: "I'm sick of not being able to sleep well. | They complained about never having enough time.",
    questionForm: "Are you interested in learning psychology? | What are you worried about doing?",
    specialCases: [
      "Sửa lỗi chính tả từ tài liệu Studocu: 'have an EXCUSE for' (không phải *accuse), 'IN ADDITION to' (không phải *Indition), 'be COMMITTED to' (hai chữ t), 'dream ABOUT/OF' (không phải *dream talk about).",
    ],
    memoryTips: [
      "Câu thần chú 1 dòng: 'SAU GIỚI TỪ LÀ V-ING — kể cả Look Forward TO + V-ing!'",
    ],
    vietnameseTraps: [
      "Nhầm giới từ 'good in' thay vì 'good at' (*He is good in math → SAI; đúng: good at solving math problems).",
      "Thấy chữ 'to' trong 'look forward to' hoặc 'object to' rồi chọn V0 theo phản xạ.",
    ],
    examples: [
      {
        en: "My brother is very good at solving difficult math problems.",
        vi: "Anh trai tôi rất giỏi giải các bài toán khó.",
        difficulty: "easy",
        components: [
          { part: "good at", role: "Tính từ + giới từ cố định", note: "Không dùng 'good in'" },
          { part: "solving", role: "Gerund sau giới từ", note: "V-ing" },
        ],
      },
      {
        en: "He is interested in reading psychology books, and she is tired of working late.",
        vi: "Anh ấy thích đọc sách tâm lý, còn cô ấy đã chán việc làm muộn.",
        difficulty: "easy",
        components: [
          { part: "interested in reading", role: "in + V-ing", note: "Cặp giới từ chuẩn" },
          { part: "tired of working", role: "of + V-ing", note: "Cặp giới từ chuẩn" },
        ],
      },
      {
        en: "She apologized for being late and thanked everyone for waiting.",
        vi: "Cô ấy xin lỗi vì đến trễ và cảm ơn mọi người vì đã chờ đợi.",
        difficulty: "medium",
        components: [
          { part: "apologized for being", role: "Verb + for + V-ing", note: "Xin lỗi vì việc gì" },
          { part: "thanked ... for waiting", role: "Verb + O + for + V-ing", note: "Cảm ơn vì việc gì" },
        ],
      },
      {
        en: "We are looking forward to hearing your presentation on birth order.",
        vi: "Chúng tôi rất mong chờ được nghe bài thuyết trình của bạn về thứ tự sinh nở.",
        difficulty: "medium",
        components: [
          { part: "looking forward to", role: "Cụm kết thúc bằng giới từ 'to'", note: "Bẫy thi rất hay ra" },
          { part: "hearing", role: "Gerund (V-ing)", note: "KHÔNG dùng 'to hear'" },
        ],
      },
      {
        en: "I'm sick of not having enough time to socialize with my friends.",
        vi: "Tôi chán ngấy cảnh không có đủ thời gian để giao lưu với bạn bè.",
        difficulty: "hard",
        components: [
          { part: "sick of", role: "Adj + preposition", note: "Đồng nghĩa tired of (mạnh hơn)" },
          { part: "not having", role: "Negative gerund", note: "not đứng ngay trước V-ing" },
        ],
      },
    ],
    sourceDoc: "Top Notch Level 2 (3rd Ed.) & ENT203 Final Exam Grammar (Corrected)",
    sourcePage: "Textbook p.78, 136–137; FEG p.22–24",
    sourceType: "CORRECTED_FROM_SOURCE",
  },

  // ==================== UNIT 8 ====================
  {
    code: "GR-U8-01",
    unitId: 8,
    title: "The Passive Voice (Multi-Tense Statements & Transitive vs Intransitive)",
    vietnameseTitle: "Câu bị động đa thì & Phân biệt nội động từ – ngoại động từ",
    difficulty: 3,
    concept:
      "Câu bị động (Passive Voice) nhấn mạnh đối tượng CHỊU TÁC ĐỘNG của hành động (tác phẩm nghệ thuật, công trình, sản phẩm) hơn là người thực hiện. CHỈ ngoại động từ (Transitive Verbs — có tân ngữ trực tiếp) mới chuyển được sang bị động.",
    formula: "S (đối tượng chịu tác động) + be (chia theo thì) + V3/ed (+ by + tác nhân / with + công cụ)",
    usages: [
      "Simple Present Passive: S + am/is/are + V3/ed (Millions of cars are produced every year.)",
      "Simple Past Passive: S + was/were + V3/ed (The Mona Lisa was painted by Leonardo da Vinci.)",
      "Present Continuous Passive: S + am/is/are + being + V3/ed (New sculptures are being exhibited this week.)",
      "Present Perfect Passive: S + have/has + been + V3/ed (His paintings have been bought by collectors.)",
      "Future & Modals Passive: S + will / be going to / can / must + be + V3/ed (The vase can be seen at the Louvre.)",
      "Bỏ 'by + O' khi tác nhân không quan trọng/không rõ (by someone, by people, by them).",
    ],
    signals: ["by + tác giả/nghệ sĩ", "be made of/in", "Chủ ngữ là vật (painting, statue, building, car, pottery) không tự thực hiện động từ"],
    examRecognition: [
      "Kiểm tra CHỦ NGỮ có tự làm được hành động không? (The Eiffel Tower không thể tự 'build/complete' → PHẢI dùng bị động 'was completed').",
      "Xác định THÌ qua dấu hiệu thời gian (in 1889 → was/were V3; every year → am/is/are V3; since 2010 → have/has been V3; next month → will be / is going to be V3).",
      "Kiểm tra số ít / số nhiều của chủ ngữ mới! (Millions of cars → ARE produced, không phải is).",
      "NỘI ĐỘNG TỪ (arrive, happen, die, live, come, go, stay, seem, sleep, rain) KHÔNG BAO GIỜ chia bị động (*was arrived / *was happened → SAI 100%).",
    ],
    affirmativeForm: "Guernica was painted by Pablo Picasso in 1937.",
    negativeForm: "Photography isn't allowed inside this gallery.",
    questionForm: "When was the Grand Pyramid at the Louvre designed?",
    specialCases: [
      "Dùng 'by' cho tác nhân trực tiếp (painted by Monet), dùng 'with' cho công cụ/vật liệu (carved with a knife / filled with water).",
      "Sửa lỗi công thức tài liệu Studocu: KHÔNG thêm '+ O' sau V3/ed (*S + tobe + V3 + O → SAI cho đơn tân ngữ; đúng: S + be + V3/ed).",
    ],
    memoryTips: [
      "Công thức bất biến: 'Bị động = BE + V3'. Thì gì thì chia BE theo thì đó: Hiện tại (is/are), Quá khứ (was/were), Tiếp diễn (be + being), Hoàn thành (have/has been), Tương lai (will be)!",
    ],
    vietnameseTraps: [
      "Chia bị động cho động từ 'happen / arrive / die' (*The accident was happened yesterday → SAI; đúng: The accident happened yesterday).",
      "Quên 'be' hoặc quên V3 (*The tower completed in 1889 → SAI; đúng: was completed).",
    ],
    examples: [
      {
        en: "The Eiffel Tower was completed in 1889.",
        vi: "Tháp Eiffel được hoàn thành vào năm 1889.",
        difficulty: "easy",
        components: [
          { part: "The Eiffel Tower", role: "Chủ ngữ vật (số ít)", note: "Chịu tác động xây dựng" },
          { part: "was completed", role: "Simple Past Passive", note: "Có mốc 'in 1889' → was + V3" },
        ],
      },
      {
        en: "Millions of cars are produced in this factory every year.",
        vi: "Hàng triệu chiếc ô tô được sản xuất tại nhà máy này mỗi năm.",
        difficulty: "easy",
        components: [
          { part: "Millions of cars", role: "Chủ ngữ số nhiều", note: "Đi với are" },
          { part: "are produced", role: "Simple Present Passive", note: "Thói quen/sự thật 'every year'" },
        ],
      },
      {
        en: "These silver bracelets were handmade by local artisans in Mexico.",
        vi: "Những chiếc vòng tay bạc này được làm thủ công bởi các nghệ nhân địa phương ở Mexico.",
        difficulty: "medium",
        components: [
          { part: "were handmade", role: "Past Passive số nhiều", note: "bracelets số nhiều → were" },
          { part: "by local artisans", role: "Tác nhân (by-phrase)", note: "Giữ lại vì thông tin quan trọng" },
        ],
      },
      {
        en: "Ten rare ceramic sculptures are going to be exhibited at the gallery next month.",
        vi: "Mười tác phẩm điêu khắc gốm quý hiếm sẽ được trưng bày tại phòng tranh vào tháng tới.",
        difficulty: "medium",
        components: [
          { part: "are going to be exhibited", role: "Be going to Passive", note: "be going to + be + V3" },
        ],
      },
      {
        en: "The traveling collection arrives tomorrow, and its pieces have been insured for millions of dollars.",
        vi: "Bộ sưu tập lưu động sẽ đến vào ngày mai, và các tác phẩm của nó đã được bảo hiểm hàng triệu đô la.",
        difficulty: "hard",
        components: [
          { part: "arrives", role: "Nội động từ (Intransitive)", note: "KHÔNG chia bị động (*is arrived → SAI)" },
          { part: "have been insured", role: "Present Perfect Passive", note: "pieces số nhiều → have been + V3" },
        ],
      },
    ],
    sourceDoc: "Top Notch Level 2 (3rd Ed.) & Grammar Booster (Corrected from FEG)",
    sourcePage: "Textbook p.88, 137–138; FEG p.24–26",
    sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "GR-U8-02",
    unitId: 8,
    title: "Passive Voice Questions & Passive Participial Phrases",
    vietnameseTitle: "Câu hỏi bị động (Yes/No & Wh-) và Cụm phân từ bị động (Unit 8)",
    difficulty: 2,
    concept:
      "Để tạo câu hỏi bị động, đảo TRỢ ĐỘNG TỪ ĐẦU TIÊN (Am/Is/Are/Was/Were/Have/Has/Will/Can) ra trước chủ ngữ, phần còn lại (being/been/be + V3) giữ nguyên sau chủ ngữ. Đồng thời nắm vững các cụm phân từ bị động mô tả nghệ thuật trong Unit 8.",
    formula: "(Wh-) + Aux1 + S + (being / been / be) + V3/ed ...? | be made of / be inspired by / be influenced by / be fascinated by / be moved by",
    usages: [
      "Câu hỏi Yes/No bị động: Was the Mona Lisa painted by da Vinci? / Has the sculpture been sold?",
      "Câu hỏi Wh- bị động: Where were these ceramic bowls made? / Who was Guernica painted by?",
      "Passive Participial Phrases (Unit 8 Lesson 4): be inspired by (được truyền cảm hứng bởi), be influenced by (bị ảnh hưởng bởi), be interested in (quan tâm đến), be fascinated by (bị mê hoặc bởi), be moved by (xúc động bởi).",
    ],
    signals: ["Where were ... made?", "When was ... built?", "Who was ... painted by?", "be made of + chất liệu", "be inspired/influenced/moved by"],
    examRecognition: [
      "CHỈ đảo trợ động từ ĐẦU TIÊN lên trước chủ ngữ: 'Has the painting been sold?' (ĐÚNG), KHÔNG viết '*Has been the painting sold?'.",
      "Chú ý giới từ cố định: made OF (vật liệu giữ nguyên bản chất: wood, gold, ceramic), interested IN, inspired/influenced/fascinated/moved BY.",
    ],
    affirmativeForm: "These bowls are made of ceramic. | His style is influenced by traditional Japanese art.",
    negativeForm: "This statue wasn't carved out of marble.",
    questionForm: "Where were these pottery bowls made? | Is Kurosawa's film being shown tonight?",
    specialCases: [
      "Khi hỏi chất liệu: 'What are these figures made of?' (Giới từ 'of' đứng cuối câu hỏi).",
      "Phân biệt 'made of' (nhìn thấy nguyên liệu gốc: made of wood/silver/jade) vs 'made from' (nguyên liệu đã biến đổi hóa học: paper is made from wood).",
    ],
    memoryTips: [
      "Mẹo đảo câu hỏi bị động dài: Tách chuỗi trợ động từ thành [Từ 1] + [Phần đuôi] → Chỉ đưa [Từ 1] ra trước chủ ngữ! VD: [Will] the statue [be repaired]?",
    ],
    vietnameseTraps: [
      "Đảo cả cụm 'has been' hoặc 'will be' lên trước chủ ngữ (*Will be the museum opened? → SAI; đúng: Will the museum be opened?).",
      "Quên 'be' trong câu hỏi có modal (*Can Las Meninas seen at the Prado? → SAI; đúng: Can Las Meninas be seen...?).",
    ],
    examples: [
      {
        en: "Where were these terracotta bowls made?",
        vi: "Những chiếc bát đất nung này được làm ở đâu?",
        difficulty: "easy",
        components: [
          { part: "Where", role: "Từ để hỏi", note: "Hỏi địa điểm" },
          { part: "were", role: "Trợ động từ QKĐ số nhiều", note: "bowls số nhiều" },
          { part: "made", role: "V3 của make", note: "Đứng sau chủ ngữ" },
        ],
      },
      {
        en: "What is this traditional necklace made of?",
        vi: "Chiếc vòng cổ truyền thống này được làm bằng chất liệu gì?",
        difficulty: "easy",
        components: [
          { part: "What ... made of?", role: "Câu hỏi chất liệu bị động", note: "made of + chất liệu" },
        ],
      },
      {
        en: "Is a new photography exhibit going to be opened this week?",
        vi: "Một triển lãm nhiếp ảnh mới sắp được khai mạc tuần này phải không?",
        difficulty: "medium",
        components: [
          { part: "Is", role: "Trợ động từ đầu tiên", note: "Chỉ đảo 'Is' lên đầu" },
          { part: "going to be opened", role: "Phần đuôi bị động", note: "Giữ nguyên sau chủ ngữ" },
        ],
      },
      {
        en: "Many modern architects have been strongly influenced by I. M. Pei's glass designs.",
        vi: "Nhiều kiến trúc sư hiện đại đã chịu ảnh hưởng sâu sắc bởi các thiết kế kính của I. M. Pei.",
        difficulty: "medium",
        components: [
          { part: "have been ... influenced by", role: "Passive Participial Phrase", note: "influenced đi với giới từ by" },
        ],
      },
      {
        en: "Were visitors deeply moved by Frida Kahlo's self-portraits at the museum?",
        vi: "Khách tham quan có thực sự xúc động trước các bức chân dung tự họa của Frida Kahlo tại bảo tàng không?",
        difficulty: "hard",
        components: [
          { part: "Were visitors ... moved by", role: "Câu hỏi bị động cảm xúc", note: "be moved by = xúc động bởi" },
        ],
      },
    ],
    sourceDoc: "Top Notch Level 2 (3rd Ed.) & Grammar Booster",
    sourcePage: "Textbook p.90, 94, 138; FEG p.26–27",
    sourceType: "SOURCE_DOCUMENT",
  },

  // ==================== UNIT 9 ====================
  {
    code: "GR-U9-01",
    unitId: 9,
    title: "The Infinitive of Purpose (to / in order to / so as to / for)",
    vietnameseTitle: "Động từ nguyên mẫu chỉ mục đích (to, in order to, so as to, for)",
    difficulty: 2,
    concept:
      "Dùng 'to + V0' (hoặc trang trọng hơn: 'in order to + V0', 'so as to + V0') để trả lời câu hỏi 'Tại sao / Để làm gì?'. Dùng 'for + Danh từ / V-ing' khi nói mục đích/công dụng của sự vật.",
    formula: "Khẳng định: to / in order to / so as to + V0  |  Phủ định: in order NOT to / so as NOT to + V0  |  Công dụng: for + Noun / V-ing",
    usages: [
      "to + V0: cách phổ biến nhất để nói mục đích hành động (I clicked the icon to open the file.)",
      "in order to + V0 / so as to + V0: trang trọng hơn, nhấn mạnh mục đích (She scrolled down in order to read the message.)",
      "Mục đích phủ định: BẮT BUỘC dùng 'in order not to + V0' hoặc 'so as not to + V0' (She wore headphones in order not to disturb anyone).",
      "for + Noun / V-ing (Booster p.139): She emailed me for some advice. / I use my phone for emailing clients.",
    ],
    signals: ["Why did you...?", "use [device] + ___ + V0 / N", "click / scroll / log on / go online + ___"],
    examRecognition: [
      "BẪY KINH ĐIỂN #1: TUYỆT ĐỐI KHÔNG chọn 'for + to V' (*for to send) hoặc 'for + V0' (*for buy)!",
      "BẪY KINH ĐIỂN #2 (đã sửa lỗi từ Studocu!): KHÔNG dùng 'not to + V0' đứng trơ trọi để chỉ mục đích phủ định (*I left early not to be late → SAI; đúng: in order not to be late / so as not to be late).",
      "Nhìn từ sau chỗ trống: nếu là V0 → chọn 'to / in order to'; nếu là Danh từ (information, advice, clothes) hoặc V-ing → chọn 'for'.",
    ],
    affirmativeForm: "I use the Internet to research school projects. | I shop online for electronics.",
    negativeForm: "Back up your files in order not to lose important data.",
    questionForm: "Why did you install anti-virus software? — To protect my computer from malware.",
    specialCases: [
      "Khi chủ ngữ của mục đích khác chủ ngữ chính: S + V + in order for + O + (not) + to + V0 (He closed the window in order for me not to catch a cold).",
      "Không đặt 'so as to' ở đầu câu trong một số ngữ cảnh giao tiếp tự nhiên (ưu tiên 'In order to' hoặc 'To' ở đầu câu).",
    ],
    memoryTips: [
      "Công thức 2 giây: 'TO + V0' (hành động) vs 'FOR + Danh từ / V-ing' (đồ vật/công dụng). Thấy 'FOR TO' = GẠCH NGAY!",
    ],
    vietnameseTraps: [
      "Dịch 'để mua' thành *for buy hoặc *for to buy (SAI → to buy).",
      "Học theo công thức lỗi trong Studocu 'S + V + (not) + to + V' dẫn tới câu sai ngữ pháp cho mục đích phủ định.",
    ],
    examples: [
      {
        en: "Click the printer icon to print your document.",
        vi: "Nhấp vào biểu tượng máy in để in tài liệu của bạn.",
        difficulty: "easy",
        components: [
          { part: "Click the printer icon", role: "Hành động chính", note: "Câu mệnh lệnh" },
          { part: "to print", role: "Infinitive of purpose", note: "to + V0 trả lời 'để làm gì'" },
        ],
      },
      {
        en: "We both log on to the Internet for news and information.",
        vi: "Cả hai chúng tôi đều đăng nhập Internet để tìm tin tức và thông tin.",
        difficulty: "easy",
        components: [
          { part: "for news and information", role: "for + cụm danh từ (Booster)", note: "Sau for là danh từ, không dùng to" },
        ],
      },
      {
        en: "She wore headphones in order not to disturb her roommates.",
        vi: "Cô ấy đeo tai nghe để không làm phiền bạn cùng phòng.",
        difficulty: "medium",
        components: [
          { part: "in order not to disturb", role: "Mục đích phủ định chuẩn", note: "Bắt buộc có 'in order' hoặc 'so as' trước 'not to'" },
        ],
      },
      {
        en: "Matt created a website for keeping in touch with his family abroad.",
        vi: "Matt tạo một trang web cho việc giữ liên lạc với gia đình ở nước ngoài.",
        difficulty: "medium",
        components: [
          { part: "for keeping in touch", role: "for + V-ing (công dụng)", note: "Từ Grammar Booster p.139" },
        ],
      },
      {
        en: "In order to prevent hackers from stealing your data, use a strong password and avoid clicking suspicious attachments.",
        vi: "Để ngăn tin tặc đánh cắp dữ liệu, hãy dùng mật khẩu mạnh và tránh nhấp vào tệp đính kèm đáng ngờ.",
        difficulty: "hard",
        components: [
          { part: "In order to prevent", role: "Cụm mục đích đầu câu", note: "Có dấu phẩy ngăn cách mệnh đề chính" },
          { part: "from stealing", role: "prevent + O + from + V-ing", note: "Tích hợp kiến thức Unit 7 + Unit 9" },
        ],
      },
    ],
    sourceDoc: "Top Notch Level 2 (3rd Ed.) & Grammar Booster (Corrected from FEG p.28)",
    sourcePage: "Textbook p.100, 139; FEG p.27–29",
    sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "GR-U9-02",
    unitId: 9,
    title: "Comparisons with as...as (just, almost, not quite, not nearly) & Comparatives/Superlatives",
    vietnameseTitle: "So sánh ngang bằng as...as (kèm trạng từ mức độ) & So sánh hơn/nhất",
    difficulty: 2,
    concept:
      "So sánh bằng dùng 'as + adj/adv nguyên thể + as' kèm các bổ ngữ mức độ đặc trưng của Top Notch 2 Unit 9: just as (y hệt), almost as (gần bằng), not quite as (kém một chút), not nearly as (kém xa). Ngoài ra ôn tập toàn diện So sánh hơn (-er/more...than) và So sánh nhất (the -est/the most).",
    formula: "(just / almost / not quite / not nearly) + as + adj/adv + as  |  adj-er / more + adj + than  |  the + adj-est / the most + adj",
    usages: [
      "just as ... as: hoàn toàn ngang bằng (The Jax 10 is just as fast as the Jax 20.)",
      "almost as ... as: gần bằng (My tablet is almost as light as yours.)",
      "not quite as ... as: hơi kém hơn một chút (This monitor isn't quite as big as that one.)",
      "not nearly as ... as: kém hơn RẤT nhiều (Dial-up is not nearly as fast as fiber Internet.)",
      "So sánh hơn (2 đối tượng): short adj-er + than / more + long adj + than.",
      "So sánh nhất (từ 3 đối tượng trở lên): the + short adj-est / the most + long adj.",
    ],
    signals: ["as ... as", "just / almost / not quite / not nearly", "than", "of all / in the world / the three"],
    examRecognition: [
      "BẪY #1: Bên trong 'as ___ as' LUÔN là tính từ/trạng từ NGUYÊN THỂ — CẤM dùng -er hay more (*not as heavier as → SAI; đúng: not as heavy as).",
      "BẪY #2: Cặp chuẩn là 'as ... AS' và 'more/-er ... THAN' — CẤM trộn lẫn (*more expensive as / *as many problems than → SAI!).",
      "BẪY #3 (đã sửa lỗi Studocu!): KHÔNG dùng 'so ... as' trong câu khẳng định; chỉ dùng 'not so ... as' ở câu phủ định.",
      "BẪY #4: Bất quy tắc: good/well → better → the best; bad/badly → worse → the worst; little → less → the least; far → farther/further; old → older/elder → the oldest/the eldest.",
    ],
    affirmativeForm: "The new laptop is just as powerful as the desktop. | It runs faster than my old one.",
    negativeForm: "This smartphone is not nearly as expensive as the flagship model.",
    questionForm: "Is the Rico scanner as quiet as the Pace scanner?",
    specialCases: [
      "Tính từ 2 âm tiết kết thúc bằng -y, -le, -ow, -er, -et (happy, simple, narrow, clever, quiet) có thể thêm -er/-est.",
      "Quy tắc gấp đôi phụ âm (C-V-C) ngoại trừ chữ 'w' (sửa lỗi Studocu '*expect w' → 'EXCEPT w'): big → bigger, thin → thinner, slow → slower.",
      "Chú ý sửa lỗi dịch ngược trong Studocu: 'thick' = DÀY (thicker = dày hơn, thickest = dày nhất), KHÔNG phải 'mỏng'!",
    ],
    memoryTips: [
      "Thang mức độ Unit 9 từ cao xuống thấp: just as (100%) > almost as (95%) > not quite as (85%) > not nearly as (30%)!",
      "Mẹo chống trộn cặp: 'AS đi với AS — ER/MORE đi với THAN'!",
    ],
    vietnameseTraps: [
      "Quên chữ 'as' đầu tiên (*This phone is not expensive as that one → SAI; đúng: not AS expensive AS).",
      "Quên 'the' trước so sánh nhất (*It is most powerful computer → SAI; đúng: the most powerful computer).",
    ],
    examples: [
      {
        en: "The new Jax 10 monitor is just as sharp as the more expensive Jax 20.",
        vi: "Màn hình Jax 10 mới sắc nét y hệt mẫu Jax 20 đắt tiền hơn.",
        difficulty: "easy",
        components: [
          { part: "just as sharp as", role: "So sánh bằng tuyệt đối", note: "sharp giữ nguyên thể" },
        ],
      },
      {
        en: "This tablet isn't nearly as heavy as my old laptop.",
        vi: "Chiếc máy tính bảng này nhẹ hơn rất nhiều (không nặng gần bằng) laptop cũ của tôi.",
        difficulty: "easy",
        components: [
          { part: "isn't nearly as heavy as", role: "Chênh lệch lớn (not nearly as...as)", note: "heavy nguyên thể, KHÔNG dùng heavier" },
        ],
      },
      {
        en: "This textbook is thicker than that one, and it is the thickest book on the shelf.",
        vi: "Cuốn giáo trình này dày hơn cuốn kia, và nó là cuốn sách dày nhất trên kệ.",
        difficulty: "medium",
        components: [
          { part: "thicker than", role: "So sánh hơn (dày hơn)", note: "Sửa lỗi dịch ngược 'mỏng hơn' của Studocu" },
          { part: "the thickest", role: "So sánh nhất (dày nhất)", note: "Có mạo từ the" },
        ],
      },
      {
        en: "My new computer operates more quietly than the old one, and it starts up the most quickly of all three.",
        vi: "Máy tính mới của tôi chạy êm hơn máy cũ, và khởi động nhanh nhất trong cả ba máy.",
        difficulty: "medium",
        components: [
          { part: "operates more quietly than", role: "So sánh hơn trạng từ (Booster)", note: "Bổ nghĩa cho động từ operates" },
          { part: "the most quickly", role: "So sánh nhất trạng từ", note: "So sánh 3 đối tượng" },
        ],
      },
      {
        en: "The budget smartphone is almost as fast as the flagship model, though its camera is not quite as clear.",
        vi: "Chiếc điện thoại tầm trung nhanh gần bằng mẫu cao cấp, dù camera của nó kém sắc nét hơn một chút.",
        difficulty: "hard",
        components: [
          { part: "almost as fast as", role: "Gần bằng (~95%)", note: "Bổ ngữ Unit 9" },
          { part: "not quite as clear", role: "Hơi kém một chút (~85%)", note: "Lược bỏ 'as...' ở cuối khi ngữ cảnh đã rõ" },
        ],
      },
    ],
    sourceDoc: "Top Notch Level 2 (3rd Ed.) & Grammar Booster (Corrected from FEG p.29–35)",
    sourcePage: "Textbook p.102, 139–140; FEG p.29–35",
    sourceType: "CORRECTED_FROM_SOURCE",
  },

  // ==================== UNIT 10 ====================
  {
    code: "GR-U10-01",
    unitId: 10,
    title: "The Unreal Conditional (Type 2 — Counterfactual Present/Future)",
    vietnameseTitle: "Câu điều kiện không có thật (Loại 2 — Giả định đạo đức)",
    difficulty: 3,
    concept:
      "Câu điều kiện không có thật (Unreal Conditional — Type 2) diễn tả tình huống giả định TRÁI VỚI THỰC TẾ ở hiện tại hoặc rất khó xảy ra, đặc biệt dùng để thảo luận tình huống đạo đức (What would you do if...?).",
    formula: "If + S + V2/ed (to be: were / weren't), S + would / could (not) + V0",
    usages: [
      "Giả định trái thực tế hiện tại: If I found a wallet on the street, I would return it to the owner.",
      "Đặt câu hỏi xử lý tình huống đạo đức: What would you do if the server undercharged you?",
      "Đưa lời khuyên giả định: If I were you, I would tell the truth.",
    ],
    signals: ["If I were you", "What would you do if...?", "would / wouldn't / could + V0 in main clause", "Simple Past in if-clause"],
    examRecognition: [
      "Nhìn 2 vế câu phải KHỚP NHAU: vế IF chia Quá khứ đơn (V2/ed hoặc were) ↔ vế CHÍNH chia 'would/could + V0'.",
      "BẪY #1: KHÔNG BAO GIỜ đặt 'would' bên trong mệnh đề IF (*If I would find a wallet... → SAI 100%).",
      "BẪY #2: Động từ 'to be' trong mệnh đề IF dùng 'were' cho TẤT CẢ các ngôi trong văn phong chuẩn/thi cử (If I were, If he were, If it were).",
      "Phân biệt với Loại 1 (Unit 3): Loại 1 = If + Hiện tại, will + V0 (có thật); Loại 2 = If + Quá khứ, would + V0 (giả định/không thật).",
    ],
    affirmativeForm: "If I won a million dollars, I would donate part of it to charity.",
    negativeForm: "If we didn't tell the waiter about the mistake, he would have to pay for it.",
    questionForm: "What would you do if a clerk gave you too much change?",
    specialCases: [
      "Dùng dấu phẩy khi vế If đứng trước; KHÔNG dùng dấu phẩy khi vế If đứng sau (I would return the coat if I found it).",
      "Phát âm Unit 10: 'would you' nối âm /d/ + /j/ thành /dʒ/ ('wuh-joo').",
    ],
    memoryTips: [
      "Mẹo nhớ Loại 2: 'LÙI 1 THÌ — Hiện tại lùi thành Quá khứ (V2/were), WILL lùi thành WOULD!'",
      "Giống Loại 1: Mệnh đề IF dị ứng với WILL và WOULD!",
    ],
    vietnameseTraps: [
      "Trộn Loại 1 với Loại 2 (*If I found a wallet, I will return it → SAI; đúng: would return).",
      "Đặt 'would' vào cả hai vế (*If I would have time, I would help → SAI; đúng: If I had time, I would help).",
    ],
    examples: [
      {
        en: "If I were you, I would tell the manager about the billing mistake.",
        vi: "Nếu tôi là bạn, tôi sẽ nói với quản lý về sai sót trên hóa đơn.",
        difficulty: "easy",
        components: [
          { part: "If I were you,", role: "If-clause (were cho mọi ngôi)", note: "Giả định không có thật" },
          { part: "I would tell", role: "Result-clause (would + V0)", note: "Lời khuyên lịch sự" },
        ],
      },
      {
        en: "If I won a million dollars, I would travel around the world.",
        vi: "Nếu tôi trúng một triệu đô la, tôi sẽ đi du lịch vòng quanh thế giới.",
        difficulty: "easy",
        components: [
          { part: "won", role: "Simple Past (V2 của win)", note: "Giả định khó xảy ra" },
          { part: "would travel", role: "would + V0", note: "Kết quả giả định" },
        ],
      },
      {
        en: "What would you do if the server forgot to charge you for dessert?",
        vi: "Bạn sẽ làm gì nếu nhân viên phục vụ quên tính tiền món tráng miệng của bạn?",
        difficulty: "medium",
        components: [
          { part: "What would you do", role: "Câu hỏi vế chính", note: "Đảo would trước you" },
          { part: "if the server forgot", role: "If-clause (V2 của forget)", note: "Không dấu phẩy vì If đứng sau" },
        ],
      },
      {
        en: "If we didn't return the lost suitcase, we would feel guilty.",
        vi: "Nếu chúng ta không trả lại chiếc vali bị mất, chúng ta sẽ cảm thấy áy náy.",
        difficulty: "medium",
        components: [
          { part: "didn't return", role: "Phủ định QKĐ trong If-clause", note: "didn't + V0" },
          { part: "would feel guilty", role: "Result-clause", note: "Cảm giác giả định" },
        ],
      },
      {
        en: "She could help more homeless families if she had a larger budget.",
        vi: "Cô ấy có thể giúp được nhiều gia đình vô gia cư hơn nếu cô có ngân sách lớn hơn.",
        difficulty: "hard",
        components: [
          { part: "could help", role: "could + V0 (khả năng giả định)", note: "Hợp lệ trong Type 2" },
          { part: "if she had", role: "Simple Past của have", note: "Thực tế hiện tại chưa có" },
        ],
      },
    ],
    sourceDoc: "Top Notch Level 2 (3rd Ed.) & ENT203 Final Exam Grammar (Corrected)",
    sourcePage: "Textbook p.112–113; FEG p.36–37",
    sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "GR-U10-02",
    unitId: 10,
    title: "Possessive Pronouns, Whose & Possessive Nouns",
    vietnameseTitle: "Đại từ sở hữu (mine, yours, his, hers, ours, theirs), Whose & Sở hữu cách",
    difficulty: 1,
    concept:
      "Tính từ sở hữu (my, your, his, her, its, our, their) LUÔN đứng trước danh từ. Đại từ sở hữu (mine, yours, his, hers, ours, theirs) THAY THẾ cho (Tính từ sở hữu + Danh từ) và đứng ĐỘC LẬP, không có danh từ theo sau. 'Whose' dùng để hỏi đồ vật thuộc về ai.",
    formula: "Possessive Adj + Noun (my coat)  =  Possessive Pronoun (mine)  |  Whose + Noun + be + this/these?",
    usages: [
      "Tránh lặp danh từ: That's my jacket. → That jacket is mine.",
      "Trả lời câu hỏi 'Whose': Whose keys are these? — They are hers (= her keys).",
      "Làm rõ câu hỏi 'Which': Which suitcase is yours? — The blue one is mine.",
      "Sở hữu cách danh từ (Booster p.141–142): số ít + 's (John's keys), số nhiều tận cùng -s + ' (the two girls' keys), số nhiều bất quy tắc + 's (the women's room).",
    ],
    signals: ["Whose + Noun", "Chỗ trống đứng cuối câu hoặc làm chủ ngữ KHÔNG có danh từ đi kèm", "Chỗ trống đứng NGAY TRƯỚC danh từ"],
    examRecognition: [
      "NHÌN NGAY SAU CHỖ TRỐNG: Có Danh từ → chọn Tính từ sở hữu (my, your, his, her, our, their). KHÔNG có Danh từ → chọn Đại từ sở hữu (mine, yours, his, hers, ours, theirs)!",
      "CẢNH BÁO SỬA LỖI STUDOCU: Tiếng Anh KHÔNG có đại từ sở hữu độc lập 'its'! (Chỉ có 6 đại từ sở hữu chuẩn: mine, yours, his, hers, ours, theirs).",
      "Phân biệt 'Whose' (của ai) vs 'Who's' (= Who is / Who has).",
    ],
    affirmativeForm: "This is my umbrella. / This umbrella is mine. / Ours is the black car.",
    negativeForm: "That suitcase isn't theirs; it's ours.",
    questionForm: "Whose coat is this? / Is this wallet yours or hers?",
    specialCases: [
      "KHÔNG thêm dấu nháy đơn vào đại từ sở hữu (*your's, *her's, *our's, *their's → SAI 100%).",
      "Sở hữu chung của 2 người: thêm 's vào tên người cuối cùng (Sarah and Tom's children).",
    ],
    memoryTips: [
      "Mẹo 'CÓ DANH THÌ DÙNG TÍNH — MỘT MÌNH THÌ DÙNG ĐẠI': my + [coat] (có danh từ) vs mine [chấm hết] (đứng một mình)!",
    ],
    vietnameseTraps: [
      "Viết *This is mine book (dùng đại từ sở hữu trước danh từ → SAI; đúng: my book).",
      "Nhầm *Who keys are these? thay vì 'Whose keys are these?'.",
      "Viết dấu phẩy trên vào 'hers / yours / theirs' (*her's → SAI).",
    ],
    examples: [
      {
        en: "Whose keys are these on the counter? — They are mine.",
        vi: "Những chiếc chìa khóa trên quầy này là của ai? — Chúng là của tôi.",
        difficulty: "easy",
        components: [
          { part: "Whose keys", role: "Whose + danh từ", note: "Hỏi quyền sở hữu" },
          { part: "mine", role: "Đại từ sở hữu (= my keys)", note: "Đứng cuối câu, không có danh từ sau" },
        ],
      },
      {
        en: "Excuse me, I think you forgot something. Isn't this jacket hers?",
        vi: "Xin lỗi, tôi nghĩ bạn để quên đồ. Chiếc áo khoác này không phải của cô ấy sao?",
        difficulty: "easy",
        components: [
          { part: "hers", role: "Đại từ sở hữu (= her jacket)", note: "Không có dấu nháy đơn" },
        ],
      },
      {
        en: "Is this our suitcase? — No, I already got our suitcase, so this one can't be ours.",
        vi: "Đây có phải vali của chúng ta không? — Không, tôi đã lấy vali của mình rồi, nên cái này không thể là của chúng ta.",
        difficulty: "medium",
        components: [
          { part: "our suitcase", role: "Tính từ sở hữu + danh từ", note: "Có danh từ 'suitcase' theo sau" },
          { part: "ours", role: "Đại từ sở hữu", note: "Đứng độc lập cuối câu" },
        ],
      },
      {
        en: "Is that their car? — No, theirs is the silver sedan parked over there.",
        vi: "Đó có phải xe của họ không? — Không, xe của họ là chiếc sedan màu bạc đậu đằng kia.",
        difficulty: "medium",
        components: [
          { part: "theirs", role: "Đại từ sở hữu làm Chủ ngữ", note: "= their car (số ít → is)" },
        ],
      },
      {
        en: "The two girls' backpacks were left in the women's lounge, next to Sarah and Tom's coats.",
        vi: "Ba lô của hai cô gái bị bỏ quên ở phòng chờ nữ, cạnh áo khoác của Sarah và Tom.",
        difficulty: "hard",
        components: [
          { part: "The two girls'", role: "Số nhiều tận cùng -s + '", note: "Grammar Booster p.141–142" },
          { part: "the women's", role: "Số nhiều bất quy tắc + 's", note: "women không tận cùng -s" },
          { part: "Sarah and Tom's", role: "Sở hữu chung", note: "Thêm 's vào người cuối" },
        ],
      },
    ],
    sourceDoc: "Top Notch Level 2 (3rd Ed.) & Grammar Booster (Corrected from FEG p.37)",
    sourcePage: "Textbook p.114–115, 141–142; FEG p.37–38",
    sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "GR-U10-03",
    unitId: 10,
    title: "Advice & Obligation Modals (should, ought to, had better, have to, must, be supposed to)",
    vietnameseTitle: "Động từ khuyết thiếu chỉ Lời khuyên & Nghĩa vụ (Unit 10 Grammar Booster)",
    isBooster: true,
    difficulty: 2,
    concept:
      "Mở rộng chuẩn Top Notch 2 Unit 10 Grammar Booster (đồng thời đính chính việc tài liệu tóm tắt Studocu xếp nhầm 'had better' sang Unit 3): phân biệt mức độ từ lời khuyên nhẹ (should / ought to), lời khuyên mạnh có hậu quả (had better), kỳ vọng xã hội (be supposed to), đến nghĩa vụ bắt buộc (have to / must) và sự cấm đoán (must not vs don't have to).",
    formula: "S + should / ought to / had better (not) / must (not) / (don't) have to / be (not) supposed to + V0",
    usages: [
      "should / ought to + V0: lời khuyên, ý kiến đạo đức (You should / ought to return the wallet.)",
      "had better (not) + V0: lời khuyên mạnh, hàm ý có HẬU QUẢ XẤU nếu không làm (You'd better tell the waiter, or he'll have to pay.)",
      "have to / must + V0: nghĩa vụ bắt buộc, không có lựa chọn khác (Drivers must obey the speed limit.)",
      "must not + V0: CẤM ĐOÁN (prohibition) — Passengers must not leave baggage unattended.",
      "don't / doesn't have to + V0: KHÔNG CẦN THIẾT (lack of obligation) — You don't have to pay if you return it.",
      "be (not) supposed to + V0: được kỳ vọng theo quy tắc/phép lịch sự (Guests are supposed to check out by noon.)",
    ],
    signals: ["had better (not) + V0", "ought to + V0", "must not (cấm) vs don't have to (không bắt buộc)", "be supposed to"],
    examRecognition: [
      "BẪY #1: Sau 'had better (not)' LUÔN là V0 nguyên thể — KHÔNG thêm 'to' (*had better to wear → SAI; đúng: had better wear).",
      "BẪY #2: Phủ định của 'had better' là 'had better NOT + V0' (KHÔNG dùng *hadn't better).",
      "BẪY #3: Phân biệt 'must not' (CẤM làm!) với 'don't have to' (KHÔNG BẮT BUỘC làm, thích thì làm).",
      "Trong tiếng Anh Mỹ, rất ít dùng 'ought to' ở thể phủ định và câu hỏi — dùng 'shouldn't / Should...?' thay thế.",
    ],
    affirmativeForm: "You had better wear a coat. | Students have to take the final exam.",
    negativeForm: "You had better not leave bags unattended. | You don't have to pay in cash. | You must not smoke here.",
    questionForm: "Should we tell the cashier? | Do I have to make a reservation?",
    specialCases: [
      "had better viết tắt là 'd better (You'd better hurry) — dù có chữ 'had' nhưng mang nghĩa HIỆN TẠI/TƯƠNG LAI, không phải quá khứ!",
    ],
    memoryTips: [
      "Thang sức mạnh: should/ought to (nên) < be supposed to (theo lệ là) < had better (tốt hơn là, không thì toang) < have to/must (bắt buộc).",
      "Cấm vs Không cần: MUST NOT = Biển báo đỏ CẤM; DON'T HAVE TO = Miễn phí/tùy chọn!",
    ],
    vietnameseTraps: [
      "Thêm 'to' sau 'had better' (*You had better to leave early → SAI).",
      "Nhầm 'You must not pay' (Cấm trả tiền!) khi thực ra muốn nói 'Bạn không cần phải trả tiền' (You don't have to pay).",
    ],
    examples: [
      {
        en: "It's getting cold outside. You had better wear a warm coat.",
        vi: "Ngoài trời đang trở lạnh. Tốt hơn hết bạn nên mặc áo khoác ấm.",
        difficulty: "easy",
        components: [
          { part: "had better", role: "Lời khuyên mạnh (có hậu quả lạnh/ốm)", note: "Không đổi dạng theo ngôi" },
          { part: "wear", role: "V0 nguyên thể", note: "Tuyệt đối không dùng 'to wear'" },
        ],
      },
      {
        en: "You'd better not leave your suitcase unattended at the airport.",
        vi: "Tốt hơn hết bạn đừng để vali không có người trông ở sân bay.",
        difficulty: "easy",
        components: [
          { part: "'d better not", role: "Phủ định chuẩn của had better", note: "not đứng sau better" },
          { part: "leave", role: "V0", note: "Nguyên thể" },
        ],
      },
      {
        en: "Passengers must not walk across the train tracks; it is strictly illegal.",
        vi: "Hành khách tuyệt đối không được đi ngang qua đường ray tàu hỏa; điều đó hoàn toàn bất hợp pháp.",
        difficulty: "medium",
        components: [
          { part: "must not walk", role: "Sự cấm đoán (Prohibition)", note: "KHÔNG thay bằng don't have to" },
        ],
      },
      {
        en: "You don't have to buy the shoes if they don't fit comfortably.",
        vi: "Bạn không bắt buộc phải mua đôi giày đó nếu đi không thấy thoải mái.",
        difficulty: "medium",
        components: [
          { part: "don't have to buy", role: "Không có nghĩa vụ (Lack of obligation)", note: "Khác hoàn toàn với must not" },
        ],
      },
      {
        en: "Hotel guests are supposed to leave their room keys at the front desk when checking out, and they ought to report any lost items immediately.",
        vi: "Khách lưu trú được kỳ vọng gửi lại chìa khóa phòng tại lễ tân khi trả phòng, và họ nên báo ngay bất kỳ món đồ nào bị mất.",
        difficulty: "hard",
        components: [
          { part: "are supposed to leave", role: "Kỳ vọng quy định", note: "be supposed to + V0" },
          { part: "ought to report", role: "Lời khuyên đạo đức/trách nhiệm", note: "ought to + V0" },
        ],
      },
    ],
    sourceDoc: "Top Notch Level 2 (3rd Ed.) Grammar Booster (Re-aligned from TLOT Unit 3)",
    sourcePage: "Textbook p.140–141; TLOT p.2",
    sourceType: "CORRECTED_FROM_SOURCE",
  },
];
