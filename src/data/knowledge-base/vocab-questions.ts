import { QuestionPool, QuestionSeed, VocabularySeed } from "./types";
import { VOCABULARY_U1_U5 } from "./vocabulary-u1-u5";
import { VOCABULARY_U6_U10 } from "./vocabulary-u6-u10";

const ALL_VOCAB: VocabularySeed[] = [...VOCABULARY_U1_U5, ...VOCABULARY_U6_U10];

// Hand-authored high-yield Confusable Words, Collocations & Audit-Trap Vocabulary Questions (40 items, 4 per Unit)
const HAND_CRAFTED_VOCAB_TRAPS: QuestionSeed[] = [
  // Unit 1
  {
    code: "VQ-TRAP-U1-01", unitId: 1, skill: "VOCABULARY", pool: "PRACTICE", questionType: "MCQ",
    prompt: "Choose the correct word: 'Taking off your shoes indoors is a polite local ______ in Vietnam and Japan.'",
    options: ["costume", "custom", "customer", "customary"],
    correctAnswer: "custom", acceptedAnswers: ["custom"],
    explanationVi: "'custom' (danh từ) = phong tục, tập quán. Đừng nhầm với 'costume' (trang phục hóa trang) hay 'customer' (khách hàng).",
    formulaRef: "custom (n) ≠ costume (n) ≠ customer (n)",
    componentAnalysisVi: "local + custom (danh từ phong tục).",
    distractorAnalysisVi: "'costume' = trang phục biểu diễn; 'customer' = khách hàng; 'customary' là tính từ.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "custom",
    sourceDoc: "Top Notch 2 Unit 1 & Correction Log", sourcePage: "Unit 1", sourceType: "AI_AUTHORED",
  },
  {
    code: "VQ-TRAP-U1-02", unitId: 1, skill: "VOCABULARY", pool: "PRACTICE", questionType: "MCQ",
    prompt: "Which phrase correctly means 'dẫn du khách đi tham quan xung quanh thành phố'?",
    options: ["around a visitor", "show a visitor around", "exchange a visitor", "bow a visitor"],
    correctAnswer: "show a visitor around", acceptedAnswers: ["show a visitor around"],
    explanationVi: "Cụm động từ chuẩn là 'show (someone) around' (sửa lỗi file từ vựng gốc chỉ ghi mỗi từ 'Around').",
    formulaRef: "show + someone + around (+ place)",
    componentAnalysisVi: "show + a visitor + around.",
    distractorAnalysisVi: "'around' đứng một mình là giới từ/trạng từ, không thể làm động từ.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "show around",
    sourceDoc: "Correction Log COR-V01", sourcePage: "Vocab p.2", sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "VQ-TRAP-U1-03", unitId: 1, skill: "VOCABULARY", pool: "MASTERY_TEST", questionType: "MCQ",
    prompt: "Asking how much money a stranger makes is considered a ______ topic during small talk.",
    options: ["familiar", "taboo", "thrilling", "formal"],
    correctAnswer: "taboo", acceptedAnswers: ["taboo"],
    explanationVi: "'taboo' = kiêng kỵ, cấm kỵ trong giao tiếp văn hóa.",
    formulaRef: "taboo topic / cultural taboo",
    componentAnalysisVi: "a taboo topic (chủ đề kiêng kỵ).",
    distractorAnalysisVi: "'familiar' (quen thuộc), 'thrilling' (hồi hộp), 'formal' (trang trọng) đều sai nghĩa.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "taboo",
    sourceDoc: "Top Notch 2 Unit 1", sourcePage: "TN2 p.8–9", sourceType: "SOURCE_DOCUMENT",
  },
  {
    code: "VQ-TRAP-U1-04", unitId: 1, skill: "VOCABULARY", pool: "DIAGNOSTIC", questionType: "MCQ",
    prompt: "In business meetings, colleagues usually ______ firmly and exchange business cards.",
    options: ["shake hand", "shake hands", "shaking hand", "shook hand"],
    correctAnswer: "shake hands", acceptedAnswers: ["shake hands"],
    explanationVi: "Cụm cố định luôn dùng danh từ số nhiều 'shake hands' (sửa lỗi gốc 'Shake hand').",
    formulaRef: "shake hands (ALWAYS plural 'hands')",
    componentAnalysisVi: "colleagues usually + shake hands.",
    distractorAnalysisVi: "'shake hand' số ít sai collocation tiếng Anh chuẩn.",
    errorCategory: "VOCABULARY", difficulty: 1, vocabWordRef: "shake hands",
    sourceDoc: "Correction Log COR-V01", sourcePage: "Vocab p.1", sourceType: "CORRECTED_FROM_SOURCE",
  },
  // Unit 2
  {
    code: "VQ-TRAP-U2-01", unitId: 2, skill: "VOCABULARY", pool: "PRACTICE", questionType: "MCQ",
    prompt: "What does 'I can't stand violent horror movies' mean?",
    options: ["Tôi rất thích phim kinh dị bạo lực.", "Tôi có thể chịu đựng được phim kinh dị bạo lực.", "Tôi không thể chịu nổi / rất ghét phim kinh dị bạo lực.", "Tôi không thể đứng xem phim kinh dị."],
    correctAnswer: "Tôi không thể chịu nổi / rất ghét phim kinh dị bạo lực.", acceptedAnswers: ["Tôi không thể chịu nổi / rất ghét phim kinh dị bạo lực."],
    explanationVi: "'can't stand' = ghét cay ghét đắng, không thể chịu nổi (khắc phục lỗi dịch ngược 'chịu đựng' trong file Từ vựng gốc p.5!).",
    formulaRef: "can't stand + N / V-ing = strongly dislike",
    componentAnalysisVi: "can't stand = detest / hate.",
    distractorAnalysisVi: "B là lỗi dịch sai từ file Studocu gốc.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "can't stand",
    sourceDoc: "Correction Log COR-V02", sourcePage: "Vocab p.5", sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "VQ-TRAP-U2-02", unitId: 2, skill: "VOCABULARY", pool: "PRACTICE", questionType: "MCQ",
    prompt: "Choose the grammatically correct phrase (fixing the Studocu error): 'Parents want to limit children's ______.'",
    options: ["exposure to violent", "exposure to violence", "expose to violent", "exposure violent"],
    correctAnswer: "exposure to violence", acceptedAnswers: ["exposure to violence"],
    explanationVi: "Sau giới từ 'to' trong 'exposure to' phải dùng DANH TỪ 'violence' (sự bạo lực), không dùng tính từ 'violent' (sửa lỗi Vocab p.7).",
    formulaRef: "exposure to + Noun (violence)",
    componentAnalysisVi: "exposure (n) + to (prep) + violence (n).",
    distractorAnalysisVi: "'exposure to violent' là lỗi ngữ pháp trong file Vocab PDF p.7.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "exposure to violence",
    sourceDoc: "Correction Log COR-V02", sourcePage: "Vocab p.7", sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "VQ-TRAP-U2-03", unitId: 2, skill: "VOCABULARY", pool: "MASTERY_TEST", questionType: "MCQ",
    prompt: "Identify the correct part of speech of 'tragedy' and 'spectacular' (fixing Studocu POS errors):",
    options: ["tragedy (adj) / spectacular (noun)", "tragedy (noun) / spectacular (adj)", "tragedy (verb) / spectacular (adv)", "tragedy (noun) / spectacular (noun)"],
    correctAnswer: "tragedy (noun) / spectacular (adj)", acceptedAnswers: ["tragedy (noun) / spectacular (adj)"],
    explanationVi: "'tragedy' là danh từ (bi kịch — tính từ là 'tragic'); 'spectacular' là tính từ (ngoạn mục). File Studocu cũ ghi ngược cả hai!",
    formulaRef: "tragedy (n) | spectacular (adj)",
    componentAnalysisVi: "end in tragedy (n); a spectacular sunset (adj).",
    distractorAnalysisVi: "A là lỗi POS gốc trong Studocu Vocab p.4–5.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "spectacular",
    sourceDoc: "Correction Log COR-V02", sourcePage: "Vocab p.4–5", sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "VQ-TRAP-U2-04", unitId: 2, skill: "VOCABULARY", pool: "DIAGNOSTIC", questionType: "MCQ",
    prompt: "The documentary raised deep questions about society; it was truly ______.",
    options: ["silly", "thought-provoking", "overslept", "bloody"],
    correctAnswer: "thought-provoking", acceptedAnswers: ["thought-provoking"],
    explanationVi: "'thought-provoking' (gợi nhiều suy ngẫm — chú ý chính tả có chữ 't' ở 'thought', sửa lỗi 'Though-provoking' ở Vocab p.6).",
    formulaRef: "thought-provoking (adj)",
    componentAnalysisVi: "raised deep questions → thought-provoking.",
    distractorAnalysisVi: "'silly' (ngớ ngẩn), 'overslept' (động từ ngủ quên), 'bloody' (đẫm máu) sai ngữ cảnh.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "thought-provoking",
    sourceDoc: "Correction Log COR-V02", sourcePage: "Vocab p.6", sourceType: "CORRECTED_FROM_SOURCE",
  },
  // Unit 3
  {
    code: "VQ-TRAP-U3-01", unitId: 3, skill: "VOCABULARY", pool: "PRACTICE", questionType: "MCQ",
    prompt: "Choose the correct collocation (fixing Vocab p.10 error): 'There is a 24-hour ______ right across from our hotel.'",
    options: ["convenient store", "convenience store", "conveniently store", "convenience hotel"],
    correctAnswer: "convenience store", acceptedAnswers: ["convenience store"],
    explanationVi: "Danh từ ghép chuẩn cho cửa hàng tiện lợi là 'convenience store' (danh từ + danh từ), KHÔNG dùng '*convenient store' (lỗi gốc Vocab p.10).",
    formulaRef: "convenience store (n) | convenient location (adj + n)",
    componentAnalysisVi: "convenience (n) + store (n).",
    distractorAnalysisVi: "'convenient store' là lỗi trong ví dụ gốc Studocu Vocab p.10.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "convenient",
    sourceDoc: "Correction Log COR-V03", sourcePage: "Vocab p.10", sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "VQ-TRAP-U3-02", unitId: 3, skill: "VOCABULARY", pool: "PRACTICE", questionType: "MCQ",
    prompt: "Which housekeeping phrase means 'gấp chăn chuẩn bị giường đi ngủ buổi tối'?",
    options: ["make up the room", "turn down the bed", "take away the dishes", "pick up the laundry"],
    correctAnswer: "turn down the bed", acceptedAnswers: ["turn down the bed"],
    explanationVi: "'turn down the bed' = trải/mở sẵn chăn ga buổi tối (turn-down service) trong khách sạn.",
    formulaRef: "turn down the bed (Unit 3) ≠ turn down an offer (Unit 6)",
    componentAnalysisVi: "turn down the bed = chuẩn bị giường ngủ.",
    distractorAnalysisVi: "'make up the room' = dọn phòng; 'take away' = dọn đĩa; 'pick up laundry' = lấy đồ giặt.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "turn down the bed",
    sourceDoc: "Top Notch 2 Unit 3", sourcePage: "TN2 p.32", sourceType: "SOURCE_DOCUMENT",
  },
  {
    code: "VQ-TRAP-U3-03", unitId: 3, skill: "VOCABULARY", pool: "MASTERY_TEST", questionType: "MCQ",
    prompt: "We booked a luxury ______ with a separate living room and ocean-view balcony.",
    options: ["suit", "suite", "sweet", "shuttle"],
    correctAnswer: "suite", acceptedAnswers: ["suite"],
    explanationVi: "'suite' (/swiːt/ — đọc đồng âm 'sweet') là phòng thượng hạng nhiều gian trong khách sạn. Khác với 'suit' (/suːt/ = bộ đồ vest).",
    formulaRef: "suite /swiːt/ (phòng khách sạn) ≠ suit /suːt/ (bộ vest)",
    componentAnalysisVi: "a luxury suite.",
    distractorAnalysisVi: "'suit' = trang phục vest; 'sweet' = ngọt/kẹo; 'shuttle' = xe trung chuyển.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "suite",
    sourceDoc: "Top Notch 2 Unit 3", sourcePage: "TN2 p.26", sourceType: "SOURCE_DOCUMENT",
  },
  {
    code: "VQ-TRAP-U3-04", unitId: 3, skill: "VOCABULARY", pool: "DIAGNOSTIC", questionType: "MCQ",
    prompt: "If you need theater tickets or restaurant advice, ask the hotel ______.",
    options: ["concierge", "sauna", "minibar", "hanger"],
    correctAnswer: "concierge", acceptedAnswers: ["concierge"],
    explanationVi: "'concierge' là nhân viên hỗ trợ dịch vụ khách hàng (đặt vé, đặt bàn, tư vấn tham quan) tại khách sạn.",
    formulaRef: "ask the concierge",
    componentAnalysisVi: "hotel concierge (người hỗ trợ khách).",
    distractorAnalysisVi: "Ba phương án còn lại là đồ vật/tiện ích, không phải nhân viên.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "concierge",
    sourceDoc: "Top Notch 2 Unit 3", sourcePage: "TN2 p.34", sourceType: "SOURCE_DOCUMENT",
  },
  // Unit 4
  {
    code: "VQ-TRAP-U4-01", unitId: 4, skill: "VOCABULARY", pool: "PRACTICE", questionType: "MCQ",
    prompt: "Distinguish car parts (fixing Vocab p.13 error): You put suitcases in the ______, and the mechanic opens the ______ to check the engine.",
    options: ["hood / trunk", "trunk / hood", "dashboard / bumper", "windshield / taillight"],
    correctAnswer: "trunk / hood", acceptedAnswers: ["trunk / hood"],
    explanationVi: "'trunk' = cốp sau để hành lý; 'hood' = nắp ca-pô phía trước đậy động cơ. (Sửa lỗi tài liệu gốc gộp 'hood = nắp capo, cốp xe'!).",
    formulaRef: "trunk = cốp sau | hood = nắp ca-pô trước",
    componentAnalysisVi: "suitcases → trunk; engine → hood.",
    distractorAnalysisVi: "A đảo ngược hoàn toàn hai bộ phận xe.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "hood",
    sourceDoc: "Correction Log COR-V04", sourcePage: "Vocab p.13; TN2 p.40", sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "VQ-TRAP-U4-02", unitId: 4, skill: "VOCABULARY", pool: "PRACTICE", questionType: "MCQ",
    prompt: "Driving dangerously close behind another vehicle is called ______.",
    options: ["signaling", "tailgating", "parking", "maintaining"],
    correctAnswer: "tailgating", acceptedAnswers: ["tailgating"],
    explanationVi: "'tailgate' = bám sát đuôi xe phía trước — một trong những thói quen lái xe xấu trọng tâm Unit 4.",
    formulaRef: "tailgate (v) ↔ maintain a safe following distance",
    componentAnalysisVi: "driving too close behind → tailgating.",
    distractorAnalysisVi: "'signaling' = bật xi-nhan; 'maintaining' = duy trì.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "tailgate",
    sourceDoc: "Top Notch 2 Unit 4", sourcePage: "TN2 p.38", sourceType: "SOURCE_DOCUMENT",
  },
  {
    code: "VQ-TRAP-U4-03", unitId: 4, skill: "VOCABULARY", pool: "MASTERY_TEST", questionType: "MCQ",
    prompt: "Choose the correct article and car type for a rough mountain trip with five passengers and lots of luggage:",
    options: ["a compact car", "an SUV", "a SUV", "a sports convertible"],
    correctAnswer: "an SUV", acceptedAnswers: ["an SUV"],
    explanationVi: "'SUV' (xe thể thao đa dụng gầm cao) phù hợp đường núi và chở nhiều hành lý; phát âm bắt đầu bằng /es/ (nguyên âm) nên dùng mạo từ 'an SUV'.",
    formulaRef: "an SUV (phát âm /es-juː-viː/)",
    componentAnalysisVi: "an + SUV.",
    distractorAnalysisVi: "'a SUV' sai mạo từ; 'compact car' và 'convertible' không hợp đường núi + nhiều hành lý.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "SUV",
    sourceDoc: "Top Notch 2 Unit 4", sourcePage: "TN2 p.44", sourceType: "SOURCE_DOCUMENT",
  },
  {
    code: "VQ-TRAP-U4-04", unitId: 4, skill: "VOCABULARY", pool: "DIAGNOSTIC", questionType: "MCQ",
    prompt: "It was pouring rain, and I couldn't see the road because the ______ were broken.",
    options: ["windshield wipers", "gas pedals", "seat belts", "steering wheels"],
    correctAnswer: "windshield wipers", acceptedAnswers: ["windshield wipers"],
    explanationVi: "'windshield wipers' = cần gạt nước kính chắn gió (giúp nhìn rõ đường khi mưa).",
    formulaRef: "windshield wipers",
    componentAnalysisVi: "pouring rain + couldn't see → windshield wipers.",
    distractorAnalysisVi: "Ba bộ phận còn lại không dùng để gạt mưa trên kính.",
    errorCategory: "VOCABULARY", difficulty: 1, vocabWordRef: "windshield wiper",
    sourceDoc: "Top Notch 2 Unit 4", sourcePage: "TN2 p.40", sourceType: "SOURCE_DOCUMENT",
  },
  // Unit 5
  {
    code: "VQ-TRAP-U5-01", unitId: 5, skill: "VOCABULARY", pool: "PRACTICE", questionType: "MCQ",
    prompt: "What is the TRUE Vietnamese meaning of 'procedure' in Unit 5 ('cosmetic procedure')? (Fixing Studocu Vocab p.20 error)",
    options: ["Hủy bỏ cuộc hẹn", "Thủ thuật / quy trình", "Phấn trang điểm", "Thuốc nhuộm tóc"],
    correctAnswer: "Thủ thuật / quy trình", acceptedAnswers: ["Thủ thuật / quy trình"],
    explanationVi: "'procedure' = thủ thuật, quy trình (thẩm mỹ/y khoa). File Studocu Vocab p.20 copy nhầm nghĩa 'Hủy' từ mục 'Cancel'!",
    formulaRef: "procedure (n) = thủ tục, quy trình, thủ thuật",
    componentAnalysisVi: "cosmetic procedure = thủ thuật thẩm mỹ.",
    distractorAnalysisVi: "A ('Hủy bỏ') là lỗi copy-paste trong file gốc.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "procedure",
    sourceDoc: "Correction Log COR-V05", sourcePage: "Vocab p.20", sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "VQ-TRAP-U5-02", unitId: 5, skill: "VOCABULARY", pool: "PRACTICE", questionType: "MCQ",
    prompt: "Which item is a COUNTABLE noun in Top Notch 2 Unit 5?",
    options: ["shampoo", "sunscreen", "dental floss", "nail file"],
    correctAnswer: "nail file", acceptedAnswers: ["nail file"],
    explanationVi: "'nail file' (dũa móng tay) đếm được (1 nail file, 2 nail files). Ba từ còn lại đều là non-count nouns.",
    formulaRef: "Countable: comb, brush, toothbrush, razor, nail clipper, nail file",
    componentAnalysisVi: "a nail file / two nail files.",
    distractorAnalysisVi: "shampoo, sunscreen, dental floss đều là danh từ không đếm được.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "nail clipper",
    sourceDoc: "Top Notch 2 Grammar Booster p.132", sourcePage: "TN2 p.132", sourceType: "SOURCE_DOCUMENT",
  },
  {
    code: "VQ-TRAP-U5-03", unitId: 5, skill: "VOCABULARY", pool: "MASTERY_TEST", questionType: "MCQ",
    prompt: "Which salon service specifically treats your hands and fingernails?",
    options: ["a pedicure", "a manicure", "a facial", "a shave"],
    correctAnswer: "a manicure", acceptedAnswers: ["a manicure"],
    explanationVi: "'manicure' (gốc Latin 'manus' = bàn tay) = làm móng tay; 'pedicure' (gốc 'ped' = bàn chân) = làm móng chân.",
    formulaRef: "manicure (hands) vs pedicure (feet)",
    componentAnalysisVi: "hands and fingernails → manicure.",
    distractorAnalysisVi: "'pedicure' cho chân; 'facial' cho da mặt; 'shave' là cạo râu.",
    errorCategory: "VOCABULARY", difficulty: 1, vocabWordRef: "manicure",
    sourceDoc: "Top Notch 2 Unit 5", sourcePage: "TN2 p.50", sourceType: "SOURCE_DOCUMENT",
  },
  {
    code: "VQ-TRAP-U5-04", unitId: 5, skill: "VOCABULARY", pool: "DIAGNOSTIC", questionType: "MCQ",
    prompt: "Kindness, patience, and warmth are qualities of ______, rather than physical appearance.",
    options: ["cosmetic surgery", "inner beauty", "sun damage", "liposuction"],
    correctAnswer: "inner beauty", acceptedAnswers: ["inner beauty"],
    explanationVi: "'inner beauty' (vẻ đẹp nội tâm) đối lập với ngoại hình ('outer beauty' / 'physical appearance').",
    formulaRef: "inner beauty vs outer beauty",
    componentAnalysisVi: "kindness, patience, warmth → inner beauty.",
    distractorAnalysisVi: "Ba phương án kia liên quan đến ngoại hình hoặc thủ thuật y khoa.",
    errorCategory: "VOCABULARY", difficulty: 1, vocabWordRef: "inner beauty",
    sourceDoc: "Top Notch 2 Unit 5", sourcePage: "TN2 p.58", sourceType: "SOURCE_DOCUMENT",
  },
  // Unit 6
  {
    code: "VQ-TRAP-U6-01", unitId: 6, skill: "VOCABULARY", pool: "PRACTICE", questionType: "MCQ",
    prompt: "Choose the correct word (don't confuse spelling!): 'Milk, cheese, and yogurt belong to the ______ food group.'",
    options: ["diary", "dairy", "diet", "dessert"],
    correctAnswer: "dairy", acceptedAnswers: ["dairy"],
    explanationVi: "'dairy' (/ˈder.i/) = sản phẩm từ sữa; 'diary' (/ˈdaɪ.ə.ri/) = cuốn nhật ký.",
    formulaRef: "dairy (sữa) ≠ diary (nhật ký)",
    componentAnalysisVi: "milk, cheese, yogurt → dairy.",
    distractorAnalysisVi: "'diary' (nhật ký) là cặp từ dễ nhầm kinh điển nhất Unit 6.",
    errorCategory: "VOCABULARY", difficulty: 1, vocabWordRef: "dairy",
    sourceDoc: "Top Notch 2 Unit 6", sourcePage: "TN2 p.62", sourceType: "SOURCE_DOCUMENT",
  },
  {
    code: "VQ-TRAP-U6-02", unitId: 6, skill: "VOCABULARY", pool: "PRACTICE", questionType: "MCQ",
    prompt: "In Unit 6 ('Eating Well'), what does 'turn down' mean in 'She politely turned down the fried shrimp'?",
    options: ["giảm âm lượng", "từ chối lịch sự", "nấu chín kỹ", "mua thêm"],
    correctAnswer: "từ chối lịch sự", acceptedAnswers: ["từ chối lịch sự"],
    explanationVi: "Trong Unit 6, 'turn down' = decline = từ chối (món ăn/lời mời). (Sửa lỗi file Vocab p.23 dịch nhầm 'Giảm xuống' và nhầm sang danh từ 'downturn').",
    formulaRef: "turn down = decline / refuse",
    componentAnalysisVi: "politely turned down = từ chối lịch sự.",
    distractorAnalysisVi: "A là nghĩa khi đi với âm lượng; B mới khớp ngữ cảnh ẩm thực Unit 6.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "turn down",
    sourceDoc: "Correction Log COR-V06", sourcePage: "Vocab p.23; TN2 p.63", sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "VQ-TRAP-U6-03", unitId: 6, skill: "VOCABULARY", pool: "MASTERY_TEST", questionType: "MCQ",
    prompt: "Which word describes the firm, crisp sound and feel of fresh carrots or toasted peanuts?",
    options: ["chewy", "crunchy", "sour", "salty"],
    correctAnswer: "crunchy", acceptedAnswers: ["crunchy"],
    explanationVi: "'crunchy' = giòn rụm (cà rốt sống, đậu phộng rang); 'chewy' = dai dẻo (bánh mochi).",
    formulaRef: "crunchy (giòn) vs chewy (dai)",
    componentAnalysisVi: "crisp sound + carrots/peanuts → crunchy.",
    distractorAnalysisVi: "'chewy' (dai), 'sour' (chua), 'salty' (mặn) không mô tả độ giòn.",
    errorCategory: "VOCABULARY", difficulty: 1, vocabWordRef: "crunchy",
    sourceDoc: "Top Notch 2 Unit 6", sourcePage: "TN2 p.70", sourceType: "SOURCE_DOCUMENT",
  },
  {
    code: "VQ-TRAP-U6-04", unitId: 6, skill: "VOCABULARY", pool: "DIAGNOSTIC", questionType: "MCQ",
    prompt: "I'll pass on the crab soup because I am ______ to shellfish.",
    options: ["allergy", "allergic", "craving", "vegan"],
    correctAnswer: "allergic", acceptedAnswers: ["allergic"],
    explanationVi: "Sau 'am' + giới từ 'to' cần tính từ 'allergic' ('be allergic to' = bị dị ứng với).",
    formulaRef: "be allergic to + food/substance",
    componentAnalysisVi: "am + allergic (adj) + to shellfish.",
    distractorAnalysisVi: "'allergy' là danh từ (have an allergy to).",
    errorCategory: "VOCABULARY", difficulty: 1, vocabWordRef: "allergic",
    sourceDoc: "Top Notch 2 Unit 6", sourcePage: "TN2 p.66", sourceType: "SOURCE_DOCUMENT",
  },
  // Unit 7
  {
    code: "VQ-TRAP-U7-01", unitId: 7, skill: "VOCABULARY", pool: "PRACTICE", questionType: "MCQ",
    prompt: "Fix the contradiction from the Studocu Speaking file: 'Someone who loves going out and meeting new people is an ______.'",
    options: ["introvert", "extrovert", "nurture", "sibling"],
    correctAnswer: "extrovert", acceptedAnswers: ["extrovert"],
    explanationVi: "'extrovert' = người hướng ngoại (thích giao tiếp, gặp gỡ). File Speaking Studocu p.7 nhầm sang 'introvert' (người hướng nội)!",
    formulaRef: "extrovert (hướng ngoại) ↔ introvert (hướng nội)",
    componentAnalysisVi: "loves meeting people → extrovert.",
    distractorAnalysisVi: "'introvert' mang nghĩa hoàn toàn trái ngược.",
    errorCategory: "VOCABULARY", difficulty: 1, vocabWordRef: "extrovert",
    sourceDoc: "Correction Log COR-S08", sourcePage: "Speaking p.7; TN2 p.78", sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "VQ-TRAP-U7-02", unitId: 7, skill: "VOCABULARY", pool: "PRACTICE", questionType: "MCQ",
    prompt: "Distinguish 'affect' vs 'effect': 'Bright colors can ______ your mood, and blue often has a calming ______.'",
    options: ["effect / affect", "affect / effect", "affect / affect", "effect / effect"],
    correctAnswer: "affect / effect", acceptedAnswers: ["affect / effect"],
    explanationVi: "'affect' là ĐỘNG TỪ (sau modal 'can') = tác động đến; 'effect' là DANH TỪ (sau mạo từ + tính từ 'a calming') = tác động/hiệu ứng.",
    formulaRef: "affect (verb) | have an effect on (noun)",
    componentAnalysisVi: "can + affect (v); a calming + effect (n).",
    distractorAnalysisVi: "Cặp từ dễ nhầm nhất Unit 7.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "affect",
    sourceDoc: "Top Notch 2 Unit 7", sourcePage: "Vocab p.28; TN2 p.74", sourceType: "SOURCE_DOCUMENT",
  },
  {
    code: "VQ-TRAP-U7-03", unitId: 7, skill: "VOCABULARY", pool: "MASTERY_TEST", questionType: "MCQ",
    prompt: "According to birth-order studies, youngest children are sometimes described as ______ (fixing Vocab p.32 POS error: it is an adjective!).",
    options: ["rebellion", "rebel", "rebellious", "rebelled"],
    correctAnswer: "rebellious", acceptedAnswers: ["rebellious"],
    explanationVi: "'rebellious' là TÍNH TỪ (nổi loạn, ương ngạnh — sửa lỗi Vocab p.32 ghi nhầm là 'verb').",
    formulaRef: "rebel (v/n) → rebellious (adj) → rebellion (n)",
    componentAnalysisVi: "described as + rebellious (adj).",
    distractorAnalysisVi: "'rebel' là động từ/danh từ người nổi loạn; 'rebellion' là danh từ cuộc nổi loạn.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "rebellious",
    sourceDoc: "Correction Log COR-V07", sourcePage: "Vocab p.32; TN2 p.82", sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "VQ-TRAP-U7-04", unitId: 7, skill: "VOCABULARY", pool: "DIAGNOSTIC", questionType: "MCQ",
    prompt: "The 'nature versus ______' debate explores whether genes or upbringing shapes our personality more.",
    options: ["nurture", "trait", "sibling", "controversy"],
    correctAnswer: "nurture", acceptedAnswers: ["nurture"],
    explanationVi: "'nature versus nurture' (bẩm sinh/di truyền đối lập với sự nuôi dưỡng/môi trường) là thuật ngữ trung tâm Unit 7.",
    formulaRef: "nature (genetics) vs nurture (environment/upbringing)",
    componentAnalysisVi: "nature versus nurture.",
    distractorAnalysisVi: "Các từ kia không tạo thành cặp đối lập kinh điển với 'nature'.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "nurture",
    sourceDoc: "Top Notch 2 Unit 7", sourcePage: "TN2 p.80", sourceType: "SOURCE_DOCUMENT",
  },
  // Unit 8
  {
    code: "VQ-TRAP-U8-01", unitId: 8, skill: "VOCABULARY", pool: "PRACTICE", questionType: "MCQ",
    prompt: "Which word correctly means 'phòng trưng bày nghệ thuật' (not 'bộ sưu tập')? (Fixing Vocab p.33 error)",
    options: ["collection", "gallery", "pottery", "pitcher"],
    correctAnswer: "gallery", acceptedAnswers: ["gallery"],
    explanationVi: "'gallery' = phòng trưng bày tranh/nghệ thuật (sửa lỗi dịch sai 'Bộ sưu tập' ở Vocab p.33; 'bộ sưu tập' là 'collection').",
    formulaRef: "gallery (phòng trưng bày) ≠ collection (bộ sưu tập)",
    componentAnalysisVi: "art gallery = phòng trưng bày nghệ thuật.",
    distractorAnalysisVi: "'collection' là bộ sưu tập; 'pottery' là đồ gốm.",
    errorCategory: "VOCABULARY", difficulty: 1, vocabWordRef: "gallery",
    sourceDoc: "Correction Log COR-V08", sourcePage: "Vocab p.33", sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "VQ-TRAP-U8-02", unitId: 8, skill: "VOCABULARY", pool: "PRACTICE", questionType: "MCQ",
    prompt: "In Unit 8 ('Objects, handicrafts, and materials'), what is a 'ceramic pitcher'?",
    options: ["Một cầu thủ ném bóng chày", "Một chiếc bình đựng nước bằng gốm sứ", "Một bức tranh sơn dầu", "Một chiếc chăn ghép vải"],
    correctAnswer: "Một chiếc bình đựng nước bằng gốm sứ", acceptedAnswers: ["Một chiếc bình đựng nước bằng gốm sứ"],
    explanationVi: "Trong Unit 8, 'pitcher' là chiếc bình đựng nước có tay cầm và vòi rót (sửa lỗi file Vocab p.34 dán nhầm ví dụ bóng chày!).",
    formulaRef: "ceramic pitcher (Unit 8) = bình gốm đựng nước",
    componentAnalysisVi: "ceramic (gốm sứ) + pitcher (bình nước).",
    distractorAnalysisVi: "A là nghĩa thể thao bóng chày hoàn toàn lạc đề trong Unit 8.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "pitcher",
    sourceDoc: "Correction Log COR-V08", sourcePage: "Vocab p.34; TN2 p.90", sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "VQ-TRAP-U8-03", unitId: 8, skill: "VOCABULARY", pool: "MASTERY_TEST", questionType: "MCQ",
    prompt: "Art that uses shapes and colors freely instead of copying real objects accurately is called ______ art.",
    options: ["realistic", "abstract", "traditional", "ceramic"],
    correctAnswer: "abstract", acceptedAnswers: ["abstract"],
    explanationVi: "'abstract art' = nghệ thuật trừu tượng (đối lập với 'realistic art' = nghệ thuật tả thực).",
    formulaRef: "abstract ↔ realistic",
    componentAnalysisVi: "shapes and colors freely → abstract.",
    distractorAnalysisVi: "'realistic' nghĩa ngược lại (giống thật).",
    errorCategory: "VOCABULARY", difficulty: 1, vocabWordRef: "abstract",
    sourceDoc: "Top Notch 2 Unit 8", sourcePage: "TN2 p.87", sourceType: "SOURCE_DOCUMENT",
  },
  {
    code: "VQ-TRAP-U8-04", unitId: 8, skill: "VOCABULARY", pool: "DIAGNOSTIC", questionType: "MCQ",
    prompt: "Choose the correct fact & word (fixing Speaking p.8 error): 'The Mona Lisa is a famous oil ______ by the Italian artist Leonardo da Vinci.'",
    options: ["drawing", "painting", "sculpture", "pottery"],
    correctAnswer: "painting", acceptedAnswers: ["painting"],
    explanationVi: "Mona Lisa là bức tranh sơn dầu ('oil painting') của danh họa người Ý Leonardo da Vinci (sửa lỗi Speaking PDF p.8 gọi là 'drawing' của họa sĩ Pháp).",
    formulaRef: "oil painting",
    componentAnalysisVi: "oil + painting.",
    distractorAnalysisVi: "'drawing' là tranh vẽ chì/bút nét; 'sculpture' là tượng điêu khắc.",
    errorCategory: "VOCABULARY", difficulty: 1, vocabWordRef: "painting",
    sourceDoc: "Correction Log COR-S09", sourcePage: "Speaking p.8", sourceType: "CORRECTED_FROM_SOURCE",
  },
  // Unit 9
  {
    code: "VQ-TRAP-U9-01", unitId: 9, skill: "VOCABULARY", pool: "PRACTICE", questionType: "MCQ",
    prompt: "In Unit 9 ('Living in Cyberspace'), what does 'monitor' mean? (Fixing Vocab p.37 non-IT error)",
    options: ["Lớp trưởng quản lý lớp", "Màn hình máy tính", "Bàn di chuột cảm ứng", "Tệp tin đính kèm"],
    correctAnswer: "Màn hình máy tính", acceptedAnswers: ["Màn hình máy tính"],
    explanationVi: "Trong Unit 9 (máy tính & công nghệ), 'monitor' là MÀN HÌNH MÁY TÍNH (sửa lỗi Vocab p.37 chép nhầm ví dụ 'class monitor').",
    formulaRef: "computer monitor = màn hình máy tính",
    componentAnalysisVi: "monitor (hardware display).",
    distractorAnalysisVi: "A là nghĩa lạc ngữ cảnh trong file Studocu gốc.",
    errorCategory: "VOCABULARY", difficulty: 1, vocabWordRef: "monitor",
    sourceDoc: "Correction Log COR-V09", sourcePage: "Vocab p.37; TN2 p.100", sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "VQ-TRAP-U9-02", unitId: 9, skill: "VOCABULARY", pool: "PRACTICE", questionType: "MCQ",
    prompt: "My laptop suddenly ______ before I could save my essay, so I lost two paragraphs!",
    options: ["scrolled", "crashed", "uploaded", "surfed"],
    correctAnswer: "crashed", acceptedAnswers: ["crashed"],
    explanationVi: "Trong IT Unit 9, 'crash' (v) = máy tính/phần mềm bị sập đột ngột (sửa lỗi Vocab p.38 dịch 'Làm bể' của tai nạn xe).",
    formulaRef: "computer crashes = sập máy tính",
    componentAnalysisVi: "laptop suddenly crashed.",
    distractorAnalysisVi: "'scrolled' (cuộn trang), 'uploaded' (tải lên), 'surfed' (lướt web) không gây mất dữ liệu đột ngột.",
    errorCategory: "VOCABULARY", difficulty: 1, vocabWordRef: "crash",
    sourceDoc: "Correction Log COR-V09", sourcePage: "Vocab p.38; TN2 p.99", sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "VQ-TRAP-U9-03", unitId: 9, skill: "VOCABULARY", pool: "MASTERY_TEST", questionType: "MCQ",
    prompt: "Never open an unexpected email ______ from an unknown sender because it might contain ______.",
    options: ["toolbar / cursor", "attachment / malware", "scanner / touchpad", "profile / icon"],
    correctAnswer: "attachment / malware", acceptedAnswers: ["attachment / malware"],
    explanationVi: "'email attachment' = tệp tin đính kèm email (sửa lỗi ví dụ máy xay sinh tố trong Vocab p.36); 'malware' = phần mềm độc hại.",
    formulaRef: "email attachment + malware",
    componentAnalysisVi: "open an attachment → contain malware.",
    distractorAnalysisVi: "Các phương án còn lại là thiết bị/thành phần giao diện.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "attachment",
    sourceDoc: "Correction Log COR-V09", sourcePage: "Vocab p.36–37; TN2 p.106", sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "VQ-TRAP-U9-04", unitId: 9, skill: "VOCABULARY", pool: "DIAGNOSTIC", questionType: "MCQ",
    prompt: "To find the cause of a computer problem and fix it step by step is to ______.",
    options: ["freeze", "troubleshoot", "upload", "scroll"],
    correctAnswer: "troubleshoot", acceptedAnswers: ["troubleshoot"],
    explanationVi: "'troubleshoot' = chẩn đoán và khắc phục sự cố kỹ thuật (Lesson 1 Goal của Unit 9!).",
    formulaRef: "troubleshoot a problem",
    componentAnalysisVi: "find the cause and fix → troubleshoot.",
    distractorAnalysisVi: "'freeze' = bị đơ màn hình; 'upload' = tải lên; 'scroll' = cuộn trang.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "troubleshoot",
    sourceDoc: "Top Notch 2 Unit 9", sourcePage: "TN2 p.100", sourceType: "SOURCE_DOCUMENT",
  },
  // Unit 10
  {
    code: "VQ-TRAP-U10-01", unitId: 10, skill: "VOCABULARY", pool: "PRACTICE", questionType: "MCQ",
    prompt: "What does 'undercharge' REALLY mean in Unit 10? (Fixing the critical Studocu Vocab p.41 error!)",
    options: ["Thu thêm phụ phí", "Tính thiếu tiền cho khách trên hóa đơn", "Tính thừa tiền / chặt chém khách", "Trả tiền bằng thẻ tín dụng"],
    correctAnswer: "Tính thiếu tiền cho khách trên hóa đơn", acceptedAnswers: ["Tính thiếu tiền cho khách trên hóa đơn"],
    explanationVi: "'undercharge' = tính THIẾU tiền (đối lập 'overcharge' = tính thừa tiền). File Studocu Vocab p.41 dịch sai hoàn toàn thành 'Phụ phí' (= surcharge)!",
    formulaRef: "undercharge (tính thiếu) ↔ overcharge (tính thừa)",
    componentAnalysisVi: "under- (dưới/thiếu) + charge (tính tiền).",
    distractorAnalysisVi: "A ('Phụ phí') là lỗi sai nghiêm trọng từ file Vocab PDF p.41.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "undercharge",
    sourceDoc: "Correction Log COR-V10", sourcePage: "Vocab p.41; TN2 p.112", sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "VQ-TRAP-U10-02", unitId: 10, skill: "VOCABULARY", pool: "PRACTICE", questionType: "MCQ",
    prompt: "In a restaurant bill context (Unit 10), 'sparkling water' means ______ (fixing Vocab p.40 error).",
    options: ["nước lọc lung linh phát sáng", "nước uống có ga / sủi bọt", "nước nóng pha trà", "nước ép trái cây"],
    correctAnswer: "nước uống có ga / sủi bọt", acceptedAnswers: ["nước uống có ga / sủi bọt"],
    explanationVi: "Với đồ uống ('sparkling water / wine'), 'sparkling' nghĩa là CÓ GA / SỦI BỌT (đối lập 'still water' = nước không ga).",
    formulaRef: "sparkling water (có ga) ↔ still water (không ga)",
    componentAnalysisVi: "sparkling + water.",
    distractorAnalysisVi: "A là lỗi dịch máy móc 'Lung linh' ở file Vocab p.40.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "sparkling",
    sourceDoc: "Correction Log COR-V10", sourcePage: "Vocab p.40; TN2 p.111", sourceType: "CORRECTED_FROM_SOURCE",
  },
  {
    code: "VQ-TRAP-U10-03", unitId: 10, skill: "VOCABULARY", pool: "MASTERY_TEST", questionType: "MCQ",
    prompt: "Judging men and women by two unfair, unequal rules is an example of a ______.",
    options: ["double standard", "baggage tag", "moral reward", "sparkling choice"],
    correctAnswer: "double standard", acceptedAnswers: ["double standard"],
    explanationVi: "'double standard' = tiêu chuẩn kép (áp dụng quy tắc bất công khác nhau cho hai nhóm người).",
    formulaRef: "have a double standard",
    componentAnalysisVi: "two unfair unequal rules → double standard.",
    distractorAnalysisVi: "Ba cụm kia sai nghĩa hoàn toàn.",
    errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: "double standard",
    sourceDoc: "Top Notch 2 Unit 10", sourcePage: "TN2 p.116", sourceType: "SOURCE_DOCUMENT",
  },
  {
    code: "VQ-TRAP-U10-04", unitId: 10, skill: "VOCABULARY", pool: "DIAGNOSTIC", questionType: "MCQ",
    prompt: "A: Thank you so much for returning my lost coat! — B: ______.",
    options: ["Undercharge it.", "Don't mention it.", "I'm sexist.", "Split the bill."],
    correctAnswer: "Don't mention it.", acceptedAnswers: ["Don't mention it."],
    explanationVi: "'Don't mention it.' là cách đáp lại lời cảm ơn lịch sự trọng tâm Unit 10 Lesson 2 (= Không có gì đâu).",
    formulaRef: "Acknowledge thanks → Don't mention it.",
    componentAnalysisVi: "Thank you → Don't mention it.",
    distractorAnalysisVi: "Các đáp án kia vô nghĩa trong tình huống đáp lại lời cảm ơn.",
    errorCategory: "VOCABULARY", difficulty: 1, vocabWordRef: "don't mention it",
    sourceDoc: "Top Notch 2 Unit 10", sourcePage: "TN2 p.114", sourceType: "SOURCE_DOCUMENT",
  },
];

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function deterministicShuffle<T>(arr: T[], seed: number): T[] {
  const copy = [...arr];
  let s = seed;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    const j = s % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildGeneratedVocabQuestions(): QuestionSeed[] {
  const out: QuestionSeed[] = [];
  const byUnit: Record<number, VocabularySeed[]> = {};
  for (const v of ALL_VOCAB) {
    (byUnit[v.unitId] ||= []).push(v);
  }

  for (let unitId = 1; unitId <= 10; unitId++) {
    const words = byUnit[unitId] || [];
    words.forEach((item, idx) => {
      const distractors = words.filter((w) => w.code !== item.code);
      const pick3 = (offset: number) => [
        distractors[(idx + offset) % distractors.length],
        distractors[(idx + offset + 5) % distractors.length],
        distractors[(idx + offset + 11) % distractors.length],
      ];

      // Determine pool distribution cleanly across the 25 words per unit:
      // 0..17 -> PRACTICE, 18..20 -> MINI_TEST, 21..22 -> MASTERY_TEST, 23..24 -> RETEST
      const pool: QuestionPool =
        idx < 18 ? "PRACTICE" : idx < 21 ? "MINI_TEST" : idx < 23 ? "MASTERY_TEST" : "RETEST";

      // Rotate across 5 distinct question formats per item so every unit gets rich variety & ZERO duplicate prompts!
      const mode = idx % 5;

      if (mode === 0) {
        // EN -> VI Meaning MCQ
        const d = pick3(2);
        const options = deterministicShuffle([item.viMeaning, ...d.map((x) => x.viMeaning)], unitId * 100 + idx);
        out.push({
          code: `VQ-U${unitId}-${String(idx + 1).padStart(2, "0")}`,
          unitId, skill: "VOCABULARY", pool, questionType: "MCQ",
          prompt: `Chọn nghĩa tiếng Việt chính xác nhất của từ "${item.word}" (${item.partOfSpeech}, ${item.ipa}):`,
          contextText: `Ví dụ: "${item.exampleEn}"`,
          options,
          correctAnswer: item.viMeaning,
          acceptedAnswers: [item.viMeaning],
          explanationVi: `"${item.word}" (${item.ipa} — ${item.viPhonetic}) là ${item.partOfSpeech}, mang nghĩa "${item.viMeaning}". Dịch ví dụ: ${item.exampleVi}`,
          formulaRef: `${item.word} (${item.partOfSpeech}) ${item.ipa}`,
          componentAnalysisVi: `Collocations: ${item.collocations.join(", ") || item.word}`,
          distractorAnalysisVi: `Các đáp án nhiễu thuộc các từ khác trong Unit ${unitId}: ${d.map((x) => `${x.word} = ${x.viMeaning}`).join("; ")}.`,
          errorCategory: "VOCABULARY", difficulty: item.difficulty, vocabWordRef: item.word,
          sourceDoc: item.sourceDoc, sourcePage: item.sourcePage, sourceType: item.sourceType,
        });
      } else if (mode === 1) {
        // VI -> EN Selection MCQ
        const d = pick3(3);
        const options = deterministicShuffle([item.word, ...d.map((x) => x.word)], unitId * 200 + idx);
        out.push({
          code: `VQ-U${unitId}-${String(idx + 1).padStart(2, "0")}`,
          unitId, skill: "VOCABULARY", pool, questionType: "MCQ",
          prompt: `Từ tiếng Anh nào (${item.partOfSpeech}) có nghĩa là "${item.viMeaning}"?`,
          options,
          correctAnswer: item.word,
          acceptedAnswers: [item.word],
          explanationVi: `"${item.viMeaning}" tương ứng với "${item.word}" (${item.ipa}). Ví dụ: ${item.exampleEn}`,
          formulaRef: `${item.viMeaning} → ${item.word}`,
          componentAnalysisVi: `Loại từ: ${item.partOfSpeech}. Phiên âm hỗ trợ: ${item.viPhonetic}.`,
          distractorAnalysisVi: `Loại trừ: ${d.map((x) => `${x.word} (${x.viMeaning})`).join("; ")}.`,
          errorCategory: "VOCABULARY", difficulty: item.difficulty, vocabWordRef: item.word,
          sourceDoc: item.sourceDoc, sourcePage: item.sourcePage, sourceType: item.sourceType,
        });
      } else if (mode === 2) {
        // Context Cloze MCQ
        const regex = new RegExp(`\\b${escapeRegExp(item.word)}\\b`, "i");
        const masked = regex.test(item.exampleEn)
          ? item.exampleEn.replace(regex, "______")
          : `In Unit ${unitId}, which term means "${item.viMeaning}" in context: "${item.exampleVi}"?`;
        const d = pick3(4);
        const options = deterministicShuffle([item.word, ...d.map((x) => x.word)], unitId * 300 + idx);
        out.push({
          code: `VQ-U${unitId}-${String(idx + 1).padStart(2, "0")}`,
          unitId, skill: "VOCABULARY", pool, questionType: "MCQ",
          prompt: `Chọn từ phù hợp điền vào chỗ trống theo ngữ cảnh: "${masked}"`,
          options,
          correctAnswer: item.word,
          acceptedAnswers: [item.word],
          explanationVi: `Dựa theo nghĩa câu ("${item.exampleVi}"), từ cần điền là "${item.word}" (${item.viMeaning}).`,
          formulaRef: item.collocations[0] || item.word,
          componentAnalysisVi: `Câu hoàn chỉnh: ${item.exampleEn}`,
          distractorAnalysisVi: `Các phương án nhiễu không khớp ngữ cảnh: ${d.map((x) => `${x.word} (${x.viMeaning})`).join("; ")}.`,
          errorCategory: "VOCABULARY", difficulty: Math.min(3, item.difficulty + 1), vocabWordRef: item.word,
          sourceDoc: item.sourceDoc, sourcePage: item.sourcePage, sourceType: item.sourceType,
        });
      } else if (mode === 3) {
        // VI -> EN Typing / Spelling FILL_BLANK
        out.push({
          code: `VQ-U${unitId}-${String(idx + 1).padStart(2, "0")}`,
          unitId, skill: "VOCABULARY", pool, questionType: "FILL_BLANK",
          prompt: `Gõ từ/cụm từ tiếng Anh (${item.partOfSpeech}, gợi ý chữ đầu "${item.word[0]}...") mang nghĩa: "${item.viMeaning}"`,
          contextText: `Ngữ cảnh tiếng Việt: "${item.exampleVi}"`,
          correctAnswer: item.word,
          acceptedAnswers: [item.word, item.word.toLowerCase()],
          explanationVi: `Đáp án chuẩn là "${item.word}" (${item.ipa}). Ví dụ: ${item.exampleEn}`,
          formulaRef: `${item.word} (${item.partOfSpeech})`,
          componentAnalysisVi: `Phiên âm hỗ trợ: ${item.viPhonetic}. ${item.confusableNote || ""}`.trim(),
          distractorAnalysisVi: `Kiểm tra kỹ chính tả từng ký tự của "${item.word}".`,
          errorCategory: "SPELLING", difficulty: Math.min(3, item.difficulty + 1), vocabWordRef: item.word,
          sourceDoc: item.sourceDoc, sourcePage: item.sourcePage, sourceType: item.sourceType,
        });
      } else {
        // Audio Dictation / Listening-and-Write (with TTS playback in UI)
        out.push({
          code: `VQ-U${unitId}-${String(idx + 1).padStart(2, "0")}`,
          unitId, skill: "VOCABULARY", pool, questionType: "DICTATION",
          prompt: `Nghe phát âm và gõ lại chính xác từ vựng Unit ${unitId} (${item.partOfSpeech} — nghĩa: "${item.viMeaning}"):`,
          contextText: item.word, // Used by UI TTS player; never displayed visually before submit!
          correctAnswer: item.word,
          acceptedAnswers: [item.word, item.word.toLowerCase()],
          explanationVi: `Từ được đọc là "${item.word}" (${item.ipa} — ${item.viPhonetic}), nghĩa: ${item.viMeaning}. Ví dụ: ${item.exampleEn}`,
          formulaRef: `${item.word} ${item.ipa}`,
          componentAnalysisVi: `Câu mẫu: ${item.exampleEn} (${item.exampleVi})`,
          distractorAnalysisVi: `Luyện nghe phát âm chuẩn kết hợp viết chính tả giúp nhớ từ bền vững theo SRS.`,
          errorCategory: "SPELLING", difficulty: item.difficulty, vocabWordRef: item.word,
          sourceDoc: item.sourceDoc, sourcePage: item.sourcePage, sourceType: item.sourceType,
        });
      }

      // Add a second distinct question for 4 high-priority words per unit (Part-of-speech / Synonym / Antonym -> +40 items)
      if (idx < 4) {
        const hasAntonym = item.antonyms.length > 0;
        if (hasAntonym) {
          const ant = item.antonyms[0];
          const d = pick3(7);
          const options = deterministicShuffle([ant, ...d.map((x) => x.word)], unitId * 500 + idx);
          out.push({
            code: `VQ-REL-U${unitId}-${idx + 1}`,
            unitId, skill: "VOCABULARY", pool: idx < 2 ? "PRACTICE" : "RETEST", questionType: "MCQ",
            prompt: `Chọn từ TRÁI NGHĨA (antonym) với "${item.word}" (${item.viMeaning}):`,
            options,
            correctAnswer: ant,
            acceptedAnswers: [ant],
            explanationVi: `Từ trái nghĩa của "${item.word}" (${item.viMeaning}) là "${ant}".`,
            formulaRef: `${item.word} ↔ ${ant}`,
            componentAnalysisVi: `Ví dụ gốc: ${item.exampleEn}`,
            distractorAnalysisVi: `Các phương án còn lại không trái nghĩa trực tiếp với "${item.word}".`,
            errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: item.word,
            sourceDoc: item.sourceDoc, sourcePage: item.sourcePage, sourceType: "AI_AUTHORED",
          });
        } else {
          const posChoices = ["noun", "verb", "adjective", "adverb"];
          const normalizedPos = item.partOfSpeech.includes("verb")
            ? "verb"
            : item.partOfSpeech.includes("adj")
              ? "adjective"
              : item.partOfSpeech.includes("adv")
                ? "adverb"
                : "noun";
          out.push({
            code: `VQ-REL-U${unitId}-${idx + 1}`,
            unitId, skill: "VOCABULARY", pool: idx < 2 ? "PRACTICE" : "RETEST", questionType: "MCQ",
            prompt: `Xác định loại từ (Part of Speech) chính của "${item.word}" trong câu: "${item.exampleEn}"`,
            options: posChoices,
            correctAnswer: normalizedPos,
            acceptedAnswers: [normalizedPos],
            explanationVi: `Trong câu mẫu, "${item.word}" giữ vai trò là ${item.partOfSpeech} (${item.viMeaning}).`,
            formulaRef: `${item.word} (${item.partOfSpeech})`,
            componentAnalysisVi: `Gia đình từ liên quan: ${item.wordFamily.join(", ") || item.word}`,
            distractorAnalysisVi: `Phân tích vị trí từ trong câu để nhận diện chính xác danh từ, động từ, tính từ hay trạng từ.`,
            errorCategory: "VOCABULARY", difficulty: 2, vocabWordRef: item.word,
            sourceDoc: item.sourceDoc, sourcePage: item.sourcePage, sourceType: "AI_AUTHORED",
          });
        }
      }
    });
  }

  return out;
}

// Total: 40 hand-crafted trap Qs + 250 core per-word Qs + 40 antonym/POS Qs = 330 distinct Vocabulary Questions!
export const VOCABULARY_QUESTIONS: QuestionSeed[] = [
  ...HAND_CRAFTED_VOCAB_TRAPS,
  ...buildGeneratedVocabQuestions(),
];
