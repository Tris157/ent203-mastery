import { SourceDocumentSeed, UnitSeed } from "./types";

export const SOURCE_DOCUMENTS: SourceDocumentSeed[] = [
  {
    code: "DOC-TN2-TEXTBOOK",
    filename: "Top Notch Level 2 - Third Edition.pdf",
    title: "Top Notch Level 2 – Third Edition (Pearson, 2015)",
    pageCount: 170,
    sizeBytes: 157848507,
    levelAlignment: "ENT203_CORE",
    auditStatus: "VERIFIED",
    errorsFound: 0,
    notes:
      "Authoritative SSOT textbook (167 text pages + 3 image-only cover/divider pages: p.1, p.136, p.170). Includes Scope & Sequence (p.6–9), Units 1–10 (p.16–135), Reference Charts (p.137–139), Grammar Booster (p.140–156). Classroom audio MP3s are external and not provided locally.",
  },
  {
    code: "DOC-TLOT-GRAMMAR",
    filename: "TÀI LIỆU ÔN TẬP NGỮ PHÁP TOP NOTCH 2 (Unit 1-10) - Studocu.pdf",
    title: "Tài liệu ôn tập ngữ pháp Top Notch 2 (Unit 1–10)",
    pageCount: 9,
    sizeBytes: 1048513,
    levelAlignment: "ENT203_CORE",
    auditStatus: "CORRECTED",
    errorsFound: 3,
    notes:
      "Concise 10-unit summary + 20 MCQs with key. Corrected Unit 3 misplaced 'had better' (actually Unit 10 Grammar Booster), Unit 1 Participial Adjectives categorization, and Q12 ambiguous meta-option.",
  },
  {
    code: "DOC-FEG-GRAMMAR",
    filename: "ENT203 Final Exam Grammar - Lí Thuyết và Từ Vựng chi tiết - Studocu.pdf",
    title: "ENT203 Final Exam Grammar (Triplicate #1)",
    pageCount: 38,
    sizeBytes: 3749989,
    levelAlignment: "ENT203_CORE",
    auditStatus: "CORRECTED",
    errorsFound: 27,
    notes:
      "Contains 0% vocabulary despite its title. Triplicate source shared with Fall 2020 and Comprehensive Notes. Fixed 27 critical grammar/formula/translation errors including backwards Negative Yes/No short answers, 'Would like + Vo', 'have never play', 'champaign I have ever drink', 'read to the book', and 'thicker = mỏng hơn'.",
  },
  {
    code: "DOC-FALL20-GRAMMAR",
    filename: "ENT203 Grammar Notes - Fall 2020_ Mastering Key Units - Studocu.pdf",
    title: "ENT203 Grammar Notes – Fall 2020 (Triplicate #2)",
    pageCount: 38,
    sizeBytes: 3723133,
    levelAlignment: "DUPLICATE",
    auditStatus: "DUPLICATE",
    errorsFound: 26,
    notes:
      "Exact duplicate of ENT203 Final Exam Grammar (only omits 4 adverb-position lines on p.4). Merged and deduplicated.",
  },
  {
    code: "DOC-COMP-GRAMMAR",
    filename: "Grammar ENT203_ Comprehensive Notes on Present Perfect and More - Studocu.pdf",
    title: "Grammar ENT203 Comprehensive Notes (Triplicate #3)",
    pageCount: 17,
    sizeBytes: 2264235,
    levelAlignment: "DUPLICATE",
    auditStatus: "DUPLICATE",
    errorsFound: 26,
    notes:
      "Portrait re-layout of the identical 38-page Studocu grammar notes. Merged and deduplicated.",
  },
  {
    code: "DOC-VOCAB-43P",
    filename: "ENT203_ Top Notch 2 - Vocabulary Unit Overview & Key Terms - Studocu.pdf",
    title: "ENT203 Top Notch 2 Vocabulary Unit Overview & Key Terms",
    pageCount: 43,
    sizeBytes: 7732687,
    levelAlignment: "ENT203_CORE",
    auditStatus: "CORRECTED",
    errorsFound: 42,
    notes:
      "697 valid rows across Units 1–10 with 0% IPA. Fixed 42+ POS, sense, typo, and translation errors ('can't stand = chịu đựng', 'undercharge = phụ phí', 'procedure = hủy', 'Google it :)', 'prefer kitchen to beef', Unit 9 non-IT dictionary senses).",
  },
  {
    code: "DOC-READING-28P",
    filename: "ENT203 Reading Assignment_ Exploring Famous California Attractions - Studocu.pdf",
    title: "ENT203 Reading Assignment (20 Passages)",
    pageCount: 28,
    sizeBytes: 4214719,
    levelAlignment: "ENT203_CORE",
    auditStatus: "CORRECTED",
    errorsFound: 18,
    notes:
      "20 passages (10 lacked keys; student-filled keys had errors in Passages 2, 10, 17, 18; Passage 6 Q10 defective options; Passage 20 factual height 1486.6m error). All 20 keys verified with exact evidence quotes and supplemented with 10 fresh Unit 1–10 passages.",
  },
  {
    code: "DOC-SPEAKING-9P",
    filename: "Top Notch 2 - Speaking Topics for Final Exam Preparation - Studocu.pdf",
    title: "Top Notch 2 Speaking Topics for Final Exam Preparation (Units 1–9)",
    pageCount: 9,
    sizeBytes: 1346150,
    levelAlignment: "ENT203_CORE",
    auditStatus: "CORRECTED",
    errorsFound: 15,
    notes:
      "Stops at Unit 9 (Unit 10 completely missing). Fixed 15+ errors ('spend time to help', 'First, we take a tour', 'introvert because I love meeting people', 'Mona Lisa drawn by French artist Leonardo da Vinci'). Expanded to full 100 Qs, 30 long topics, 20 role-plays, and 20 posters.",
  },
  {
    code: "DOC-WRITING-10P",
    filename: "ENT203 Writing Topics_ Paragraph Writing Exercises and Guidelines - Studocu.pdf",
    title: "ENT203 Writing Topics (Supplementary Only)",
    pageCount: 10,
    sizeBytes: 1408121,
    levelAlignment: "ENT203_SUPPLEMENTARY",
    auditStatus: "CORRECTED",
    errorsFound: 3,
    notes:
      "20 supplementary paragraph prompts across Units 1–10. Kept strictly outside core 5-skill ENT203 exam scoring per syllabus rules; used for Speaking idea enrichment after fixing 3 frame grammar errors.",
  },
  {
    code: "DOC-ENT303-MISSING",
    filename: "Speaking Exam Topics ENT303 Top Notch 3 (NOT PROVIDED)",
    title: "ENT303 Top Notch 3 Speaking Topics (Out of Scope / Absent)",
    pageCount: 0,
    sizeBytes: 0,
    levelAlignment: "OUT_OF_SCOPE",
    auditStatus: "MISSING",
    errorsFound: 0,
    notes:
      "File not found in source directory and explicitly excluded from ENT203 official exam scope (Top Notch 3 belongs to ENT303).",
  },
];

export const UNITS_DATA: UnitSeed[] = [
  {
    id: 1,
    slug: "unit-1-getting-acquainted",
    title: "Getting Acquainted",
    vietnameseTitle: "Làm quen & Giao tiếp văn hóa",
    overview:
      "Xây dựng nền tảng giao tiếp quốc tế: chào hỏi, kết nối lại với người quen, phong tục cử chỉ các nước và kể trải nghiệm thú vị bằng thì Hiện tại hoàn thành cùng tính từ phân từ (-ed/-ing).",
    objectives: [
      "Get reacquainted with someone and make polite small talk",
      "Greet visitors and discuss international gestures and customs",
      "Use the Present Perfect with already, yet, ever, before, and never accurately",
      "Distinguish participial adjectives (-ed vs -ing) when describing experiences",
    ],
    grammarSummary: [
      "The Present Perfect (Form, Irregular Past Participles, Statements & Questions)",
      "Present Perfect with already, yet, ever, before, and never",
      "Participial Adjectives (-ed vs -ing)",
    ],
    vocabThemes: [
      "Greetings & Small Talk",
      "Tourist Activities",
      "Hand Gestures & Non-verbal Communication",
      "Participial Adjectives",
    ],
    masteryThreshold: 90,
  },
  {
    id: 2,
    slug: "unit-2-going-to-the-movies",
    title: "Going to the Movies",
    vietnameseTitle: "Đi xem phim & Sở thích điện ảnh",
    overview:
      "Làm chủ cách xin lỗi khi đến trễ, thảo luận thể loại phim, mô tả & đề xuất phim hay, đánh giá tác động của bạo lực màn ảnh, đồng thời phân biệt chuẩn xác for/since và would like/would rather.",
    objectives: [
      "Apologize for being late and give clear explanations",
      "Discuss preferences for movie genres using would like and would rather",
      "Use Present Perfect with for, since, just, recently, lately, and superlatives",
      "Describe movies and evaluate the effects of movie violence",
    ],
    grammarSummary: [
      "Present Perfect with for & since + Other Uses (just, recently, superlatives)",
      "Wants & Preferences: would like + to V vs would rather + V0 (than)",
    ],
    vocabThemes: [
      "Explanations for Being Late",
      "Movie Genres",
      "Adjectives to Describe Movies",
      "Movie Violence & Film Industry",
    ],
    masteryThreshold: 90,
  },
  {
    id: 3,
    slug: "unit-3-staying-in-hotels",
    title: "Staying in Hotels",
    vietnameseTitle: "Lưu trú tại khách sạn",
    overview:
      "Thành thạo tình huống nhận/trả phòng, để lại lời nhắn, yêu cầu dịch vụ buồng phòng và lựa chọn khách sạn với thì Tương lai đơn (will vs be going to) cùng Câu điều kiện có thật (Real Conditional).",
    objectives: [
      "Leave and take phone messages accurately",
      "Check into and out of a hotel and request housekeeping services",
      "Use will and be going to appropriately for decisions, predictions, plans, and willingness",
      "Construct Present and Future Real Conditional sentences without the 'will in if-clause' trap",
    ],
    grammarSummary: [
      "The Future with will (vs be going to, willingness & contractions)",
      "The Real Conditional (Present Factual & Future Type 1)",
    ],
    vocabThemes: [
      "Hotel Room Types & Bed Sizes",
      "Hotel Amenities & Services",
      "Housekeeping Request Phrases",
      "Hotel Selection Criteria",
    ],
    masteryThreshold: 90,
  },
  {
    id: 4,
    slug: "unit-4-cars-and-driving",
    title: "Cars and Driving",
    vietnameseTitle: "Ô tô & An toàn lái xe",
    overview:
      "Kể lại sự cố giao thông, mô tả hỏng hóc xe hơi, thuê xe và bàn về văn hóa lái xe phòng vệ bằng thì Quá khứ tiếp diễn kết hợp Quá khứ đơn và vị trí tân ngữ với cụm động từ tách được.",
    objectives: [
      "Discuss a car accident using Past Continuous and Simple Past (when/while)",
      "Describe car problems and car parts accurately",
      "Place noun and pronoun direct objects correctly with separable phrasal verbs",
      "Rent a car and discuss defensive vs aggressive driving habits",
    ],
    grammarSummary: [
      "The Past Continuous vs Simple Past (when / while)",
      "Placement of Direct Objects with Separable Phrasal Verbs",
    ],
    vocabThemes: [
      "Bad & Good Driving Habits",
      "Exterior & Interior Car Parts",
      "Phrasal Verbs for Cars",
      "Car Types & Defensive Driving",
    ],
    masteryThreshold: 90,
  },
  {
    id: 5,
    slug: "unit-5-personal-care",
    title: "Personal Care and Appearance",
    vietnameseTitle: "Chăm sóc cá nhân & Ngoại hình",
    overview:
      "Giao tiếp tại cửa hàng mỹ phẩm và salon/spa, đặt lịch làm đẹp, thảo luận phẫu thuật thẩm mỹ và quan niệm về vẻ đẹp nội tâm – ngoại hình cùng lượng từ bất định và đại từ bất định.",
    objectives: [
      "Ask for personal care products in a store using accurate quantifiers",
      "Make or cancel salon and spa appointments",
      "Use some/any, a lot of/lots of, many/much, too many/much, fewer/less accurately",
      "Use indefinite pronouns (someone, no one, anyone, something, anything, nothing) without double negatives",
    ],
    grammarSummary: [
      "Quantifiers for Indefinite Quantities (some/any, many/much, a lot of, too/enough, fewer/less)",
      "Indefinite Pronouns (someone / no one / anyone & something / nothing / anything)",
    ],
    vocabThemes: [
      "Salon & Spa Services",
      "Personal Care Products & Cosmetics",
      "Cosmetic Procedures",
      "Inner & Outer Beauty",
    ],
    masteryThreshold: 90,
  },
  {
    id: 6,
    slug: "unit-6-eating-well",
    title: "Eating Well",
    vietnameseTitle: "Ăn uống lành mạnh & Dinh dưỡng",
    overview:
      "Chia sẻ đam mê ẩm thực, khéo léo từ chối món ăn, bàn về thay đổi lối sống dinh dưỡng và mô tả đặc sản địa phương. Khắc phục triệt để bẫy used to vs be/get used to và cách trả lời câu hỏi Yes/No phủ định.",
    objectives: [
      "Talk about past eating habits and lifestyle changes with used to / didn't use to",
      "Distinguish used to + V0 from be used to / get used to + V-ing/Noun and would + V0",
      "Answer Negative Yes/No questions with 100% accurate English polarity (no Vietnamese interference)",
      "Describe local dishes, tastes, textures, and nutritional profiles",
    ],
    grammarSummary: [
      "Used to / didn't use to vs Be used to / Get used to (+ would for past repeated actions)",
      "Negative Yes/No Questions & Short-Answer Polarity",
    ],
    vocabThemes: [
      "Nutrition Terminology",
      "Food Passions & Dietary Excuses",
      "Food Tastes & Textures",
      "Ingredients & Local Dishes",
    ],
    masteryThreshold: 90,
  },
  {
    id: 7,
    slug: "unit-7-about-personality",
    title: "About Personality",
    vietnameseTitle: "Tính cách & Tâm lý học",
    overview:
      "Làm quen bạn mới, động viên người đang buồn, tranh luận về yếu tố di truyền (nature) và nuôi dưỡng (nurture), tác động thứ tự sinh nở — kết hợp làm chủ Danh động từ (Gerunds) và Động từ nguyên mẫu (Infinitives).",
    objectives: [
      "Use Gerunds (V-ing) and Infinitives (to V / V0) accurately after target verbs",
      "Master meaning-changing verbs (stop, remember, forget, try, need) and negative gerunds",
      "Use Gerunds as objects of prepositions (interested in, look forward to, apologize for, tired of)",
      "Discuss personality traits, extroverts vs introverts, and nature vs nurture",
    ],
    grammarSummary: [
      "Gerunds & Infinitives (Verb Patterns, Meaning Changes & Negative Gerunds)",
      "Gerunds as Objects of Prepositions (including preposition 'to + V-ing')",
    ],
    vocabThemes: [
      "Positive & Negative Personality Adjectives",
      "Colors & Mood",
      "Psychology, Nature vs Nurture",
      "Birth Order & Family Traits",
    ],
    masteryThreshold: 90,
  },
  {
    id: 8,
    slug: "unit-8-the-arts",
    title: "The Arts",
    vietnameseTitle: "Nghệ thuật & Thủ công mỹ nghệ",
    overview:
      "Giới thiệu bảo tàng, mô tả chất liệu và nguồn gốc tác phẩm nghệ thuật, bàn về tài năng nghệ thuật và nghệ sĩ yêu thích bằng Câu bị động (Passive Voice) đa thì, câu hỏi bị động và cụm phân từ bị động.",
    objectives: [
      "Form Passive Voice statements and questions across key tenses accurately",
      "Distinguish transitive vs intransitive verbs (preventing invalid passives of arrive, happen, stay)",
      "Use Passive Participial Phrases (be made of, be inspired by, be influenced by, be moved by)",
      "Recommend museums and describe art styles, handicrafts, and materials",
    ],
    grammarSummary: [
      "The Passive Voice (Multi-Tense Statements, by vs with, Transitive vs Intransitive)",
      "Passive Voice Questions & Passive Participial Phrases",
    ],
    vocabThemes: [
      "Kinds of Art & Venues",
      "Adjectives to Describe Art",
      "Handicrafts, Objects & Materials",
      "Artistic Talent & Inspiration",
    ],
    masteryThreshold: 90,
  },
  {
    id: 9,
    slug: "unit-9-living-in-cyberspace",
    title: "Living in Cyberspace",
    vietnameseTitle: "Cuộc sống trong không gian mạng",
    overview:
      "Xử lý sự cố máy tính, so sánh tính năng thiết bị công nghệ, mô tả thói quen dùng Internet và an toàn mạng — nắm chắc Động từ nguyên mẫu chỉ mục đích (to / in order to / for) và cấu trúc so sánh as...as nâng cao.",
    objectives: [
      "Troubleshoot computer problems using accurate IT terminology",
      "Express purpose with to V, in order (not) to V, so as (not) to V, and for + Noun/V-ing",
      "Compare products using as...as modifiers (just as, almost as, not quite as, not nearly as) plus comparatives/superlatives",
      "Discuss Internet activities, benefits, and cybersecurity risks",
    ],
    grammarSummary: [
      "Infinitive of Purpose (to / in order not to / so as not to / for + N)",
      "Comparisons with as...as (just, almost, not quite, not nearly) & Comparatives/Superlatives",
    ],
    vocabThemes: [
      "Computer Screen, Components & Commands",
      "Troubleshooting & Tech Issues",
      "Internet Activities & Social Networking",
      "Cybersecurity & Online Impact",
    ],
    masteryThreshold: 90,
  },
  {
    id: 10,
    slug: "unit-10-ethics-and-values",
    title: "Ethics and Values",
    vietnameseTitle: "Đạo đức & Giá trị sống",
    overview:
      "Thảo luận tình huống tiến thoái lưỡng nan về đạo đức, trả lại tài sản thất lạc, bày tỏ giá trị cá nhân và những hành động tử tế — làm chủ Câu điều kiện không thật loại 2, Đại từ sở hữu / Whose và động từ khuyết thiếu chỉ lời khuyên – nghĩa vụ.",
    objectives: [
      "Discuss ethical dilemmas using the Unreal Conditional (Type 2: If + Past / were, would/could + V0)",
      "Return lost property using Possessive Pronouns (mine, yours, his, hers, ours, theirs) and Whose",
      "Distinguish advice & obligation modals (should, ought to, had better, must not vs don't have to, be supposed to)",
      "Express personal values and discuss acts of honesty and kindness",
    ],
    grammarSummary: [
      "The Unreal Conditional (Type 2 — Counterfactual Present/Future)",
      "Possessive Pronouns, Whose & Possessive Nouns",
      "Advice & Obligation Modals (should, ought to, had better, must, have to, be supposed to — Booster)",
    ],
    vocabThemes: [
      "Ethical Dilemmas & Situations",
      "Returning Property & Acknowledging Thanks",
      "Personal Values & Double Standards",
      "Acts of Kindness & Honesty",
    ],
    masteryThreshold: 90,
  },
];
