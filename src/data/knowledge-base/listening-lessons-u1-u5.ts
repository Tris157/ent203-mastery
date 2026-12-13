import { ListeningLessonSeed } from "./types";

// 15 Original Progressive Listening Lessons for Units 1–5 (3 per Unit × 5 Qs = 75 Questions)
// Explicitly AI-authored practice scripts rendered via Web Speech API TTS (NOT official FPT/Pearson audio).

export const LISTENING_LESSONS_U1_U5: ListeningLessonSeed[] = [
  // ==================== UNIT 1 (3 lessons, 15 Qs) ====================
  {
    code: "LS-U1-01", unitId: 1, title: "Reconnecting in a Hotel Lobby", format: "DIALOGUE", difficulty: 1,
    scenarioVi: "Hai đồng nghiệp cũ tình cờ gặp lại nhau tại sảnh khách sạn trước một hội nghị quốc tế ở Đà Nẵng.",
    transcript: [
      { index: 0, speaker: "Minh", gender: "male", en: "Excuse me, you look really familiar. Haven't we met somewhere before?", vi: "Xin lỗi, trông bạn rất quen. Chẳng phải chúng ta từng gặp nhau ở đâu đó rồi sao?", keywords: ["familiar", "met before"] },
      { index: 1, speaker: "Elena", gender: "female", en: "Wait a second! Aren't you Minh from the 2024 Tech Summit in Singapore?", vi: "Khoan đã! Chẳng phải bạn là Minh ở Hội nghị Công nghệ 2024 tại Singapore sao?", keywords: ["2024", "Tech Summit", "Singapore"] },
      { index: 2, speaker: "Minh", gender: "male", en: "Yes, I know! Elena from Madrid! Welcome to Da Nang. Have you been here long?", vi: "Đúng rồi! Elena đến từ Madrid! Chào mừng tới Đà Nẵng. Bạn đến đây lâu chưa?", keywords: ["Madrid", "Da Nang"] },
      { index: 3, speaker: "Elena", gender: "female", en: "I just arrived yesterday afternoon at 3:15. I've already tried Mi Quang, and it was fantastic!", vi: "Mình vừa đến chiều qua lúc 3 giờ 15. Mình đã thử Mì Quảng rồi, ngon tuyệt vời!", keywords: ["3:15", "Mi Quang", "fantastic"] },
      { index: 4, speaker: "Minh", gender: "male", en: "That's great! Have you taken a tour of Hoi An Ancient Town yet?", vi: "Tuyệt quá! Bạn đã đi tham quan Phố cổ Hội An chưa?", keywords: ["Hoi An Ancient Town", "yet"] },
      { index: 5, speaker: "Elena", gender: "female", en: "Not yet. My conference ends on Thursday, so I'm planning to go sightseeing there on Friday morning.", vi: "Vẫn chưa. Hội nghị của mình kết thúc vào thứ Năm nên mình định sáng thứ Sáu đi ngắm cảnh ở đó.", keywords: ["Thursday", "Friday morning", "go sightseeing"] },
    ],
    questions: [
      { code: "LQ-U1-01-1", questionType: "MCQ", prompt: "Where did Minh and Elena first meet?", options: ["In Da Nang", "In Madrid", "At a Tech Summit in Singapore", "In Hoi An"], correctAnswer: "At a Tech Summit in Singapore", explanationVi: "Elena hỏi: 'Aren't you Minh from the 2024 Tech Summit in Singapore?'.", evidenceQuote: "Turn 2: '2024 Tech Summit in Singapore'", difficulty: 1 },
      { code: "LQ-U1-01-2", questionType: "MCQ", prompt: "What time did Elena arrive in Da Nang?", options: ["2:15 p.m.", "3:15 p.m.", "3:50 p.m.", "4:15 p.m."], correctAnswer: "3:15 p.m.", explanationVi: "Elena nói cô ấy vừa đến chiều hôm qua lúc 3:15.", evidenceQuote: "Turn 4: 'arrived yesterday afternoon at 3:15'", difficulty: 1 },
      { code: "LQ-U1-01-3", questionType: "TRUE_FALSE", prompt: "Elena has already visited Hoi An Ancient Town.", options: ["True", "False"], correctAnswer: "False", explanationVi: "Khi Minh hỏi đã đi Hội An chưa, Elena đáp 'Not yet' (chưa đi).", evidenceQuote: "Turn 6: 'Not yet.'", difficulty: 1 },
      { code: "LQ-U1-01-4", questionType: "MCQ", prompt: "When does Elena plan to go sightseeing in Hoi An?", options: ["Wednesday afternoon", "Thursday morning", "Friday morning", "Saturday morning"], correctAnswer: "Friday morning", explanationVi: "Hội nghị kết thúc thứ Năm nên cô dự định đi ngắm cảnh sáng thứ Sáu.", evidenceQuote: "Turn 6: 'go sightseeing there on Friday morning'", difficulty: 1 },
      { code: "LQ-U1-01-5", questionType: "FILL_BLANK", prompt: "Dictation detail: What local dish has Elena already tried? (2 words)", correctAnswer: "Mi Quang", acceptedAnswers: ["Mi Quang", "mi quang"], explanationVi: "Elena khen món Mì Quảng rất tuyệt vời.", evidenceQuote: "Turn 4: 'I've already tried Mi Quang'", difficulty: 1 },
    ],
  },
  {
    code: "LS-U1-02", unitId: 1, title: "Cultural Etiquette Briefing for Visitors", format: "MONOLOGUE", difficulty: 2,
    scenarioVi: "Hướng dẫn viên du lịch giới thiệu quy tắc giao tiếp và cử chỉ văn hóa cho đoàn sinh viên quốc tế.",
    transcript: [
      { index: 0, speaker: "Guide", gender: "female", en: "Good morning, everyone. Before we begin our cultural tour, let's review three essential etiquette tips.", vi: "Chào buổi sáng mọi người. Trước khi bắt đầu chuyến tham quan văn hóa, hãy ôn lại ba mẹo phép lịch sự thiết yếu.", keywords: ["etiquette tips"] },
      { index: 1, speaker: "Guide", gender: "female", en: "First, when entering a family home or a sacred temple, always take off your shoes neatly outside the doorway.", vi: "Thứ nhất, khi vào nhà dân hoặc đền chùa linh thiêng, luôn cởi giày gọn gàng ngoài cửa.", keywords: ["take off your shoes", "sacred temple"] },
      { index: 2, speaker: "Guide", gender: "female", en: "Second, be mindful of hand gestures. Pointing directly at someone with your index finger can seem rude; use your open palm instead.", vi: "Thứ hai, hãy chú ý cử chỉ tay. Chỉ thẳng ngón trỏ vào ai đó có thể bị coi là thô lỗ; hãy dùng lòng bàn tay mở thay thế.", keywords: ["index finger", "rude", "open palm"] },
      { index: 3, speaker: "Guide", gender: "female", en: "Finally, when exchanging business cards or receiving a gift from an elder, hold it politely with both hands to show respect.", vi: "Cuối cùng, khi trao danh thiếp hoặc nhận quà từ người lớn tuổi, hãy dùng cả hai tay để tỏ lòng kính trọng.", keywords: ["both hands", "respect"] },
      { index: 4, speaker: "Guide", gender: "female", en: "Our coach leaves at 9:45 a.m. from Gate B, and museum admission is $12 per person.", vi: "Xe khách khởi hành lúc 9 giờ 45 sáng tại Cổng B, và vé vào bảo tàng là 12 đô la mỗi người.", keywords: ["9:45 a.m.", "Gate B", "$12"] },
    ],
    questions: [
      { code: "LQ-U1-02-1", questionType: "MCQ", prompt: "What should visitors do before entering a temple or family home?", options: ["Bow three times", "Take off their shoes outside", "Exchange business cards", "Wear bright colors"], correctAnswer: "Take off their shoes outside", explanationVi: "Hướng dẫn viên nhắc luôn cởi giày gọn gàng bên ngoài cửa.", evidenceQuote: "Turn 2: 'always take off your shoes neatly outside the doorway'", difficulty: 1 },
      { code: "LQ-U1-02-2", questionType: "MCQ", prompt: "What gesture should visitors use instead of pointing with an index finger?", options: ["Thumbs up", "An open palm", "Crossing arms", "Waving fast"], correctAnswer: "An open palm", explanationVi: "Chỉ ngón trỏ có thể thô lỗ, nên dùng lòng bàn tay mở ('open palm').", evidenceQuote: "Turn 3: 'use your open palm instead'", difficulty: 2 },
      { code: "LQ-U1-02-3", questionType: "TRUE_FALSE", prompt: "You should receive a gift from an elder using only your left hand.", options: ["True", "False"], correctAnswer: "False", explanationVi: "Bài nghe khuyên cầm bằng CẢ HAI TAY ('both hands') để tỏ lòng tôn kính.", evidenceQuote: "Turn 4: 'hold it politely with both hands'", difficulty: 2 },
      { code: "LQ-U1-02-4", questionType: "MCQ", prompt: "How much is the museum admission fee per person?", options: ["$10", "$12", "$15", "$20"], correctAnswer: "$12", explanationVi: "Vé bảo tàng là 12 đô la mỗi người.", evidenceQuote: "Turn 5: 'museum admission is $12 per person'", difficulty: 2 },
      { code: "LQ-U1-02-5", questionType: "FILL_BLANK", prompt: "Where does the 9:45 a.m. coach depart from? (Write Gate + letter)", correctAnswer: "Gate B", acceptedAnswers: ["Gate B", "gate b", "B"], explanationVi: "Xe khởi hành lúc 9:45 sáng từ Cổng B ('Gate B').", evidenceQuote: "Turn 5: 'leaves at 9:45 a.m. from Gate B'", difficulty: 2 },
    ],
  },
  {
    code: "LS-U1-03", unitId: 1, title: "Thrilling & Strange Travel Experiences", format: "INTERVIEW", difficulty: 3,
    scenarioVi: "Phóng viên phỏng vấn một nhiếp ảnh gia du lịch về các trải nghiệm hồi hộp và món ăn kỳ lạ.",
    transcript: [
      { index: 0, speaker: "Host", gender: "male", en: "Welcome back to Global Explorer. Today we're talking to traveler Maya Lin. Maya, have you ever done anything truly frightening?", vi: "Chào mừng trở lại Global Explorer. Hôm nay ta trò chuyện với Maya Lin. Bạn từng làm gì thực sự đáng sợ chưa?", keywords: ["frightening"] },
      { index: 1, speaker: "Maya", gender: "female", en: "Definitely! Two years ago in New Zealand, I tried bungee jumping off a 134-meter bridge. Before jumping, I was terrified, but afterward I felt completely thrilled!", vi: "Chắc chắn rồi! Hai năm trước ở New Zealand, mình nhảy bungee từ cây cầu cao 134 mét. Trước lúc nhảy mình sợ chết khiếp, nhưng sau đó lại cực kỳ phấn khích!", keywords: ["New Zealand", "134-meter", "terrified", "thrilled"] },
      { index: 2, speaker: "Host", gender: "male", en: "Wow! What about food—have you ever eaten anything you found disgusting?", vi: "Chà! Còn ẩm thực thì sao — bạn từng ăn món nào thấy kinh tởm chưa?", keywords: ["disgusting"] },
      { index: 3, speaker: "Maya", gender: "female", en: "Honestly, I'm fascinated by local cuisines, so I try almost everything. Once in Iceland, I tasted fermented shark. The smell was intense, though I wouldn't call it terrible—just unforgettable!", vi: "Thật lòng mình rất mê ẩm thực bản địa nên gần như thử mọi thứ. Một lần ở Iceland mình nếm cá mập lên men. Mùi rất nồng, nhưng mình không gọi nó tệ — chỉ là không thể quên!", keywords: ["fascinated", "Iceland", "fermented shark", "unforgettable"] },
    ],
    questions: [
      { code: "LQ-U1-03-1", questionType: "MCQ", prompt: "How high was the bridge where Maya went bungee jumping?", options: ["34 meters", "114 meters", "134 meters", "143 meters"], correctAnswer: "134 meters", explanationVi: "Maya nói rõ cây cầu cao 134 mét ở New Zealand.", evidenceQuote: "Turn 2: 'a 134-meter bridge'", difficulty: 2 },
      { code: "LQ-U1-03-2", questionType: "MCQ", prompt: "How did Maya feel AFTER the bungee jump?", options: ["Disgusted", "Bored", "Completely thrilled", "Still terrified"], correctAnswer: "Completely thrilled", explanationVi: "Trước lúc nhảy cô rất sợ, nhưng sau đó lại thấy cực kỳ phấn khích ('completely thrilled').", evidenceQuote: "Turn 2: 'afterward I felt completely thrilled'", difficulty: 2 },
      { code: "LQ-U1-03-3", questionType: "MCQ", prompt: "Where did Maya taste fermented shark?", options: ["New Zealand", "Japan", "Iceland", "Norway"], correctAnswer: "Iceland", explanationVi: "Cô nếm món cá mập lên men tại Iceland.", evidenceQuote: "Turn 4: 'Once in Iceland, I tasted fermented shark.'", difficulty: 2 },
      { code: "LQ-U1-03-4", questionType: "TRUE_FALSE", prompt: "Maya described the fermented shark as completely terrible.", options: ["True", "False"], correctAnswer: "False", explanationVi: "Cô nói rõ 'I wouldn't call it terrible—just unforgettable!'.", evidenceQuote: "Turn 4: 'I wouldn't call it terrible'", difficulty: 3 },
      { code: "LQ-U1-03-5", questionType: "FILL_BLANK", prompt: "Complete the participial adjective Maya used: 'I'm ______ by local cuisines.'", correctAnswer: "fascinated", acceptedAnswers: ["fascinated"], explanationVi: "Maya dùng dạng -ed ('fascinated by') mô tả cảm xúc cuốn hút của bản thân.", evidenceQuote: "Turn 4: 'I'm fascinated by local cuisines'", difficulty: 2 },
    ],
  },

  // ==================== UNIT 2 (3 lessons, 15 Qs) ====================
  {
    code: "LS-U2-01", unitId: 2, title: "Apologizing for Being Late to the Cinema", format: "DIALOGUE", difficulty: 1,
    scenarioVi: "Nam đến rạp chiếu phim muộn vì kẹt xe và thảo luận chọn suất chiếu với Lan.",
    transcript: [
      { index: 0, speaker: "Nam", gender: "male", en: "Lan, I'm so sorry I'm late! I got stuck in terrible traffic on Cau Giay Street, and then I couldn't find a parking space.", vi: "Lan ơi, mình xin lỗi đến muộn nhé! Mình bị kẹt xe kinh khủng ở đường Cầu Giấy, rồi lại không tìm được chỗ đỗ xe.", keywords: ["stuck in terrible traffic", "parking space"] },
      { index: 1, speaker: "Lan", gender: "female", en: "That's fine, Nam. Don't worry—we missed the 7:00 p.m. animated film, so I bought two tickets for the 7:45 comedy instead.", vi: "Không sao đâu Nam. Đừng lo — tụi mình lỡ suất phim hoạt hình 7 giờ rồi nên mình mua 2 vé phim hài lúc 7:45 thay thế.", keywords: ["7:00 p.m.", "7:45", "comedy"] },
      { index: 2, speaker: "Nam", gender: "male", en: "Oh, awesome! I'd rather watch a hilarious comedy after a stressful week anyway. How much do I owe you for my ticket?", vi: "Tuyệt quá! Dù sao sau tuần căng thẳng mình cũng thích xem phim hài hơn. Vé của mình hết bao nhiêu để mình gửi lại?", keywords: ["would rather", "comedy", "How much do I owe"] },
      { index: 3, speaker: "Lan", gender: "female", en: "Each ticket was 95,000 dong, so that's 190,000 for both—but tonight is my treat because you helped me fix my laptop yesterday!", vi: "Mỗi vé 95.000 đồng, hai vé là 190.000 — nhưng tối nay mình khao vì hôm qua cậu giúp mình sửa laptop rồi!", keywords: ["95,000", "190,000", "my treat"] },
    ],
    questions: [
      { code: "LQ-U2-01-1", questionType: "MCQ", prompt: "Why was Nam late to the movie theater?", options: ["He overslept", "He missed the bus", "He got stuck in traffic and couldn't find parking", "He couldn't get a taxi"], correctAnswer: "He got stuck in traffic and couldn't find parking", explanationVi: "Nam nói bị kẹt xe nặng và không tìm được chỗ đỗ xe.", evidenceQuote: "Turn 1: 'got stuck in terrible traffic... couldn't find a parking space'", difficulty: 1 },
      { code: "LQ-U2-01-2", questionType: "MCQ", prompt: "What genre of movie are they going to watch at 7:45?", options: ["An animated film", "A horror movie", "A comedy", "A documentary"], correctAnswer: "A comedy", explanationVi: "Họ lỡ phim hoạt hình 7:00 nên Lan mua vé phim hài lúc 7:45.", evidenceQuote: "Turn 2: 'two tickets for the 7:45 comedy'", difficulty: 1 },
      { code: "LQ-U2-01-3", questionType: "MCQ", prompt: "How much did ONE movie ticket cost?", options: ["85,000 dong", "95,000 dong", "180,000 dong", "190,000 dong"], correctAnswer: "95,000 dong", explanationVi: "Mỗi vé là 95.000 đồng (190.000 là tổng 2 vé).", evidenceQuote: "Turn 4: 'Each ticket was 95,000 dong'", difficulty: 1 },
      { code: "LQ-U2-01-4", questionType: "TRUE_FALSE", prompt: "Nam has to pay Lan back 95,000 dong for his ticket.", options: ["True", "False"], correctAnswer: "False", explanationVi: "Lan nói 'tonight is my treat' (tối nay mình khao) để cảm ơn Nam sửa laptop.", evidenceQuote: "Turn 4: 'tonight is my treat'", difficulty: 1 },
      { code: "LQ-U2-01-5", questionType: "FILL_BLANK", prompt: "What time does their comedy show start?", correctAnswer: "7:45", acceptedAnswers: ["7:45", "7:45 p.m.", "7:45 pm"], explanationVi: "Suất phim hài bắt đầu lúc 7:45.", evidenceQuote: "Turn 2: 'the 7:45 comedy'", difficulty: 1 },
    ],
  },
  {
    code: "LS-U2-02", unitId: 2, title: "Multiplex Cinema Box-Office Announcement", format: "ANNOUNCEMENT", difficulty: 2,
    scenarioVi: "Thông báo lịch chiếu phim, giá vé sinh viên và phòng chiếu tại cụm rạp Starlight Cinema.",
    transcript: [
      { index: 0, speaker: "Announcer", gender: "female", en: "Welcome to Starlight Multiplex Cinema. Here are tonight's featured screenings for Friday evening.", vi: "Chào mừng tới cụm rạp Starlight Multiplex. Sau đây là các suất chiếu nổi bật tối thứ Sáu.", keywords: ["Starlight", "Friday"] },
      { index: 1, speaker: "Announcer", gender: "female", en: "In Theater 2, the thought-provoking science-fiction blockbuster 'Orbit Zero' starts at 6:30 p.m. and runs for two hours and fifteen minutes.", vi: "Tại Phòng chiếu 2, bom tấn khoa học viễn tưởng gợi suy ngẫm 'Orbit Zero' bắt đầu lúc 6:30 tối, thời lượng 2 giờ 15 phút.", keywords: ["Theater 2", "Orbit Zero", "6:30 p.m.", "two hours and fifteen minutes"] },
      { index: 2, speaker: "Announcer", gender: "female", en: "In Theater 5, the classic musical 'Midnight in Paris' begins at 7:10 p.m. Please note that Theater 5 is currently sold out.", vi: "Tại Phòng chiếu 5, phim nhạc kịch kinh điển 'Midnight in Paris' chiếu lúc 7:10 tối. Xin lưu ý Phòng 5 đã hết vé.", keywords: ["Theater 5", "musical", "sold out"] },
      { index: 3, speaker: "Announcer", gender: "female", en: "University students with valid ID cards receive a 25 percent discount on all tickets, bringing standard seats down from $12 to $9.", vi: "Sinh viên có thẻ hợp lệ được giảm 25% mọi loại vé, đưa giá ghế tiêu chuẩn từ 12 đô la xuống còn 9 đô la.", keywords: ["25 percent", "$12", "$9"] },
    ],
    questions: [
      { code: "LQ-U2-02-1", questionType: "MCQ", prompt: "In which theater is 'Orbit Zero' playing?", options: ["Theater 1", "Theater 2", "Theater 5", "Theater 6"], correctAnswer: "Theater 2", explanationVi: "Thông báo nêu rõ 'In Theater 2, ... Orbit Zero'.", evidenceQuote: "Turn 2: 'In Theater 2, ... Orbit Zero'", difficulty: 1 },
      { code: "LQ-U2-02-2", questionType: "MCQ", prompt: "How long does 'Orbit Zero' last?", options: ["1 hour 45 minutes", "2 hours", "2 hours 15 minutes", "2 hours 30 minutes"], correctAnswer: "2 hours 15 minutes", explanationVi: "Phim kéo dài 'two hours and fifteen minutes'.", evidenceQuote: "Turn 2: 'runs for two hours and fifteen minutes'", difficulty: 2 },
      { code: "LQ-U2-02-3", questionType: "TRUE_FALSE", prompt: "Tickets are still available for 'Midnight in Paris' in Theater 5.", options: ["True", "False"], correctAnswer: "False", explanationVi: "Phòng chiếu 5 đã bán hết vé ('currently sold out').", evidenceQuote: "Turn 3: 'Theater 5 is currently sold out'", difficulty: 2 },
      { code: "LQ-U2-02-4", questionType: "MCQ", prompt: "How much does a standard ticket cost for a university student with ID?", options: ["$6", "$9", "$12", "$15"], correctAnswer: "$9", explanationVi: "Giảm 25% từ $12 xuống còn $9.", evidenceQuote: "Turn 4: 'down from $12 to $9'", difficulty: 2 },
      { code: "LQ-U2-02-5", questionType: "FILL_BLANK", prompt: "What percentage discount do students with valid ID receive? (Write number only)", correctAnswer: "25", acceptedAnswers: ["25", "25%"], explanationVi: "Sinh viên được giảm 25% ('25 percent discount').", evidenceQuote: "Turn 4: 'a 25 percent discount'", difficulty: 2 },
    ],
  },
  {
    code: "LS-U2-03", unitId: 2, title: "Debating Movie Violence and Age Ratings", format: "DIALOGUE", difficulty: 3,
    scenarioVi: "Hai sinh viên thảo luận về tác động của phim bạo lực và vai trò của phụ huynh.",
    transcript: [
      { index: 0, speaker: "David", gender: "male", en: "Have you read that article about movie violence for our English class? It says children have watched thousands of violent scenes by age twelve.", vi: "Bạn đã đọc bài báo về bạo lực phim ảnh cho lớp tiếng Anh chưa? Bài nói trẻ em xem hàng nghìn cảnh bạo lực trước tuổi 12.", keywords: ["movie violence", "age twelve"] },
      { index: 1, speaker: "Hannah", gender: "female", en: "Yes, I have. To tell you the truth, I've been worried about this issue for years. Many action heroes commit violent acts without facing any real consequences.", vi: "Mình đọc rồi. Thú thật mình đã lo về vấn đề này nhiều năm nay. Nhiều anh hùng hành động gây bạo lực mà chẳng chịu hậu quả thực tế nào.", keywords: ["for years", "without facing any real consequences"] },
      { index: 2, speaker: "David", gender: "male", en: "True, though I don't think banning action films completely is realistic. I'd rather see stricter age ratings and more parental guidance.", vi: "Đúng vậy, dù mình không nghĩ cấm hoàn toàn phim hành động là thực tế. Mình thích thấy phân loại độ tuổi chặt hơn và sự hướng dẫn của phụ huynh hơn.", keywords: ["stricter age ratings", "parental guidance"] },
      { index: 3, speaker: "Hannah", gender: "female", en: "I agree. When parents watch films with their kids and discuss why violence is harmful in real life, it makes a huge difference.", vi: "Mình đồng ý. Khi phụ huynh xem phim cùng con và giải thích vì sao bạo lực có hại ngoài đời thực, điều đó tạo khác biệt rất lớn.", keywords: ["discuss why violence is harmful"] },
    ],
    questions: [
      { code: "LQ-U2-03-1", questionType: "MCQ", prompt: "What concerns Hannah most about violent action heroes?", options: ["Their costumes are unrealistic", "They commit violent acts without facing real consequences", "Their movies are too long", "Tickets are too expensive"], correctAnswer: "They commit violent acts without facing real consequences", explanationVi: "Hannah chỉ ra các anh hùng bạo lực không phải chịu hậu quả thực tế.", evidenceQuote: "Turn 2: 'commit violent acts without facing any real consequences'", difficulty: 2 },
      { code: "LQ-U2-03-2", questionType: "MCQ", prompt: "What solution does David prefer?", options: ["Banning all action movies", "Closing cinemas after 9 p.m.", "Stricter age ratings and parental guidance", "Removing all documentaries"], correctAnswer: "Stricter age ratings and parental guidance", explanationVi: "David nói: 'I'd rather see stricter age ratings and more parental guidance.'", evidenceQuote: "Turn 3: 'stricter age ratings and more parental guidance'", difficulty: 2 },
      { code: "LQ-U2-03-3", questionType: "TRUE_FALSE", prompt: "David believes banning action films completely is realistic.", options: ["True", "False"], correctAnswer: "False", explanationVi: "David nói ngược lại: 'I don't think banning action films completely is realistic.'", evidenceQuote: "Turn 3: 'don't think banning action films completely is realistic'", difficulty: 2 },
      { code: "LQ-U2-03-4", questionType: "MCQ", prompt: "By what age have children watched thousands of violent scenes according to the article?", options: ["Age 8", "Age 10", "Age 12", "Age 16"], correctAnswer: "Age 12", explanationVi: "David trích dẫn bài báo: 'by age twelve'.", evidenceQuote: "Turn 1: 'by age twelve'", difficulty: 2 },
      { code: "LQ-U2-03-5", questionType: "FILL_BLANK", prompt: "Complete Hannah's phrase: 'To tell you the ______, I've been worried about this issue for years.'", correctAnswer: "truth", acceptedAnswers: ["truth"], explanationVi: "Cụm giao tiếp Unit 2: 'To tell you the truth' (thú thật là).", evidenceQuote: "Turn 2: 'To tell you the truth'", difficulty: 2 },
    ],
  },

  // ==================== UNIT 3 (3 lessons, 15 Qs) ====================
  {
    code: "LS-U3-01", unitId: 3, title: "Checking Into the Harbor View Hotel", format: "DIALOGUE", difficulty: 1,
    scenarioVi: "Khách làm thủ tục nhận phòng (check-in) và xác nhận loại giường, tiện nghi và mật khẩu Wi-Fi.",
    transcript: [
      { index: 0, speaker: "Receptionist", gender: "female", en: "Good afternoon, Harbor View Hotel. How may I help you?", vi: "Chào buổi chiều, khách sạn Harbor View. Tôi có thể giúp gì quý khách?", keywords: ["Harbor View Hotel"] },
      { index: 1, speaker: "Mr. Baker", gender: "male", en: "Hi, I'm checking in. The name's Thomas Baker. I reserved a non-smoking room with a queen-size bed for three nights.", vi: "Chào bạn, tôi làm thủ tục nhận phòng. Tên tôi là Thomas Baker. Tôi đặt phòng không hút thuốc giường đôi lớn cho 3 đêm.", keywords: ["Thomas Baker", "non-smoking", "queen-size", "three nights"] },
      { index: 2, speaker: "Receptionist", gender: "female", en: "Let's see... Yes, Mr. Baker! You're in Room 412 on the fourth floor. Breakfast is served from 6:30 to 10:00 a.m. in the lobby restaurant.", vi: "Để tôi xem... Đúng rồi thưa ông Baker! Ông ở phòng 412 tầng 4. Bữa sáng phục vụ từ 6:30 đến 10:00 sáng tại nhà hàng sảnh.", keywords: ["Room 412", "6:30 to 10:00 a.m."] },
      { index: 3, speaker: "Mr. Baker", gender: "male", en: "Thank you. By the way, if I need an airport shuttle on Sunday, will I have to book it in advance?", vi: "Cảm ơn. Nhân tiện, nếu Chủ nhật tôi cần xe trung chuyển sân bay thì có phải đặt trước không?", keywords: ["airport shuttle", "Sunday", "in advance"] },
      { index: 4, speaker: "Receptionist", gender: "female", en: "Yes, please reserve it at least two hours early. It's complimentary for all guests. Here is your key card!", vi: "Dạ có, vui lòng đặt trước ít nhất 2 tiếng. Dịch vụ miễn phí cho mọi khách lưu trú. Đây là thẻ phòng của ông ạ!", keywords: ["two hours early", "complimentary"] },
    ],
    questions: [
      { code: "LQ-U3-01-1", questionType: "MCQ", prompt: "What room number is Mr. Baker assigned?", options: ["Room 312", "Room 402", "Room 412", "Room 420"], correctAnswer: "Room 412", explanationVi: "Lễ tân thông báo 'You're in Room 412 on the fourth floor.'", evidenceQuote: "Turn 3: 'Room 412'", difficulty: 1 },
      { code: "LQ-U3-01-2", questionType: "MCQ", prompt: "How many nights is Mr. Baker staying?", options: ["Two nights", "Three nights", "Four nights", "Five nights"], correctAnswer: "Three nights", explanationVi: "Ông Baker đặt phòng cho 3 đêm ('for three nights').", evidenceQuote: "Turn 2: 'for three nights'", difficulty: 1 },
      { code: "LQ-U3-01-3", questionType: "MCQ", prompt: "When is breakfast served?", options: ["6:00 to 9:30 a.m.", "6:30 to 10:00 a.m.", "7:00 to 10:30 a.m.", "7:30 to 11:00 a.m."], correctAnswer: "6:30 to 10:00 a.m.", explanationVi: "Bữa sáng phục vụ từ 6:30 đến 10:00 sáng.", evidenceQuote: "Turn 3: 'from 6:30 to 10:00 a.m.'", difficulty: 1 },
      { code: "LQ-U3-01-4", questionType: "TRUE_FALSE", prompt: "Guests must pay an extra fee to use the airport shuttle.", options: ["True", "False"], correctAnswer: "False", explanationVi: "'complimentary' nghĩa là miễn phí hoàn toàn.", evidenceQuote: "Turn 5: 'It's complimentary for all guests.'", difficulty: 2 },
      { code: "LQ-U3-01-5", questionType: "FILL_BLANK", prompt: "How many hours in advance should Mr. Baker reserve the shuttle? (Write a number)", correctAnswer: "2", acceptedAnswers: ["2", "two"], explanationVi: "Cần đặt trước ít nhất 2 tiếng ('at least two hours early').", evidenceQuote: "Turn 5: 'at least two hours early'", difficulty: 1 },
    ],
  },
  {
    code: "LS-U3-02", unitId: 3, title: "Requesting Housekeeping Services", format: "DIALOGUE", difficulty: 2,
    scenarioVi: "Khách gọi xuống bộ phận buồng phòng yêu cầu dịch vụ dọn phòng, khăn tắm thêm và giặt ủi.",
    transcript: [
      { index: 0, speaker: "Housekeeping", gender: "female", en: "Housekeeping, this is Linh speaking. How can I assist you?", vi: "Bộ phận buồng phòng, Linh xin nghe. Tôi có thể hỗ trợ gì ạ?", keywords: ["Housekeeping"] },
      { index: 1, speaker: "Guest", gender: "male", en: "Hi, I'm calling from Room 809. Could someone bring up two extra towels and a hair dryer? I couldn't find one in the bathroom.", vi: "Chào bạn, tôi gọi từ phòng 809. Có thể mang lên 2 khăn tắm thêm và 1 máy sấy tóc không? Tôi không thấy trong nhà tắm.", keywords: ["Room 809", "two extra towels", "hair dryer"] },
      { index: 2, speaker: "Housekeeping", gender: "female", en: "Certainly, sir. I'll send someone up right away. Would you also like us to make up the room or pick up any laundry?", vi: "Chắc chắn rồi thưa ông. Tôi sẽ cử người mang lên ngay. Ông có muốn chúng tôi dọn phòng hoặc lấy đồ giặt ủi không ạ?", keywords: ["make up the room", "pick up any laundry"] },
      { index: 3, speaker: "Guest", gender: "male", en: "Yes, please pick up my laundry bag—I need two white shirts pressed before my 8:00 a.m. meeting tomorrow. Also, please take away the room-service dishes.", vi: "Vâng, nhờ lấy túi đồ giặt giúp tôi — tôi cần ủi 2 áo sơ mi trắng trước cuộc họp 8 giờ sáng mai. Và dọn giúp tôi khay đĩa dịch vụ phòng nhé.", keywords: ["two white shirts", "8:00 a.m.", "take away"] },
      { index: 4, speaker: "Housekeeping", gender: "female", en: "No problem. Express laundry is $8 per shirt, and we'll return them by 9:00 p.m. tonight.", vi: "Không vấn đề gì ạ. Giặt ủi nhanh là 8 đô la mỗi áo, và chúng tôi sẽ trả trước 9 giờ tối nay.", keywords: ["$8 per shirt", "9:00 p.m."] },
    ],
    questions: [
      { code: "LQ-U3-02-1", questionType: "MCQ", prompt: "Which room is the guest calling from?", options: ["Room 609", "Room 806", "Room 809", "Room 908"], correctAnswer: "Room 809", explanationVi: "Khách nói rõ 'calling from Room 809'.", evidenceQuote: "Turn 2: 'Room 809'", difficulty: 1 },
      { code: "LQ-U3-02-2", questionType: "MCQ", prompt: "Which item did the guest NOT ask for?", options: ["Two extra towels", "A hair dryer", "A rollaway bed", "Laundry service"], correctAnswer: "A rollaway bed", explanationVi: "Khách xin 2 khăn thêm, máy sấy tóc, giặt 2 áo sơ mi và dọn đĩa — KHÔNG xin giường phụ.", evidenceQuote: "Turns 2 & 4", difficulty: 2 },
      { code: "LQ-U3-02-3", questionType: "MCQ", prompt: "How much will the guest pay in total to have two shirts pressed?", options: ["$8", "$12", "$16", "$24"], correctAnswer: "$16", explanationVi: "$8 mỗi áo × 2 áo sơ mi trắng = $16.", evidenceQuote: "Turn 4 & 5: 'two white shirts' + '$8 per shirt'", difficulty: 2 },
      { code: "LQ-U3-02-4", questionType: "MCQ", prompt: "When will housekeeping return the pressed shirts?", options: ["By 8:00 a.m. tomorrow", "By 9:00 p.m. tonight", "By 10:00 p.m. tonight", "By noon tomorrow"], correctAnswer: "By 9:00 p.m. tonight", explanationVi: "Nhân viên cam kết trả đồ trước 9 giờ tối nay.", evidenceQuote: "Turn 5: 'return them by 9:00 p.m. tonight'", difficulty: 2 },
      { code: "LQ-U3-02-5", questionType: "FILL_BLANK", prompt: "Complete the housekeeping phrase: 'please ______ away the room-service dishes.'", correctAnswer: "take", acceptedAnswers: ["take"], explanationVi: "Cụm từ Unit 3: 'take away the dishes' (thu dọn chén đĩa).", evidenceQuote: "Turn 4: 'take away the room-service dishes'", difficulty: 1 },
    ],
  },
  {
    code: "LS-U3-03", unitId: 3, title: "Taking an Urgent Phone Message", format: "DIALOGUE", difficulty: 3,
    scenarioVi: "Lễ tân khách sạn ghi lại lời nhắn điện thoại khẩn cấp cho một vị khách đi vắng.",
    transcript: [
      { index: 0, speaker: "Operator", gender: "male", en: "Grand City Hotel, front desk. May I help you?", vi: "Khách sạn Grand City, quầy lễ tân. Tôi có thể giúp gì?", keywords: ["Grand City Hotel"] },
      { index: 1, speaker: "Caller", gender: "female", en: "Hello, could you connect me to Ms. Rachel Park in Room 514, please?", vi: "Xin chào, cho tôi nối máy tới cô Rachel Park ở phòng 514 với ạ.", keywords: ["Rachel Park", "Room 514"] },
      { index: 2, speaker: "Operator", gender: "male", en: "One moment... I'm sorry, there's no answer in Room 514. Would you like to leave a message?", vi: "Chờ một chút... Xin lỗi, phòng 514 không nhấc máy. Quý khách có muốn để lại lời nhắn không?", keywords: ["leave a message"] },
      { index: 3, speaker: "Caller", gender: "female", en: "Yes, please. Tell her that Sarah Chen called. Our client moved tomorrow's presentation from 10:00 a.m. to 2:30 p.m. at the Riverside Building.", vi: "Có ạ. Nhắn cô ấy là Sarah Chen gọi. Khách hàng đổi buổi thuyết trình ngày mai từ 10:00 sáng sang 2:30 chiều tại tòa nhà Riverside.", keywords: ["Sarah Chen", "2:30 p.m.", "Riverside Building"] },
      { index: 4, speaker: "Operator", gender: "male", en: "Got it—2:30 p.m. at Riverside Building. And could I get your callback number?", vi: "Tôi ghi rồi — 2:30 chiều tại tòa nhà Riverside. Cho tôi xin số gọi lại của cô được không?", keywords: ["callback number"] },
      { index: 5, speaker: "Caller", gender: "female", en: "Sure, it's 555-0194. If she checks in with you before 6:00, tell her to call me right away.", vi: "Được, số là 555-0194. Nếu cô ấy ghé quầy trước 6 giờ, nhắn cô ấy gọi lại cho tôi ngay nhé.", keywords: ["555-0194", "before 6:00"] },
    ],
    questions: [
      { code: "LQ-U3-03-1", questionType: "MCQ", prompt: "Who is the message FOR?", options: ["Sarah Chen", "Rachel Park", "The hotel manager", "A client"], correctAnswer: "Rachel Park", explanationVi: "Người gọi là Sarah Chen, nhắn cho cô Rachel Park ở phòng 514.", evidenceQuote: "Turn 2 & 4", difficulty: 1 },
      { code: "LQ-U3-03-2", questionType: "MCQ", prompt: "What is the NEW time for tomorrow's presentation?", options: ["10:00 a.m.", "12:30 p.m.", "2:30 p.m.", "6:00 p.m."], correctAnswer: "2:30 p.m.", explanationVi: "Buổi thuyết trình dời từ 10:00 sáng sang 2:30 chiều.", evidenceQuote: "Turn 4: 'from 10:00 a.m. to 2:30 p.m.'", difficulty: 2 },
      { code: "LQ-U3-03-3", questionType: "MCQ", prompt: "Where will the presentation take place?", options: ["Grand City Hotel", "Room 514", "Riverside Building", "Harbor View Center"], correctAnswer: "Riverside Building", explanationVi: "Địa điểm là tòa nhà Riverside ('at the Riverside Building').", evidenceQuote: "Turn 4: 'at the Riverside Building'", difficulty: 2 },
      { code: "LQ-U3-03-4", questionType: "FILL_BLANK", prompt: "Write Sarah Chen's exact callback phone number:", correctAnswer: "555-0194", acceptedAnswers: ["555-0194", "5550194"], explanationVi: "Sarah đọc rõ số điện thoại 555-0194.", evidenceQuote: "Turn 6: 'it's 555-0194'", difficulty: 2 },
      { code: "LQ-U3-03-5", questionType: "TRUE_FALSE", prompt: "Rachel Park answered the phone in Room 514.", options: ["True", "False"], correctAnswer: "False", explanationVi: "Tổng đài báo không có ai nhấc máy nên Sarah phải để lại lời nhắn.", evidenceQuote: "Turn 3: 'there's no answer in Room 514'", difficulty: 1 },
    ],
  },

  // ==================== UNIT 4 (3 lessons, 15 Qs) ====================
  {
    code: "LS-U4-01", unitId: 4, title: "Reporting a Minor Car Accident", format: "DIALOGUE", difficulty: 1,
    scenarioVi: "Hai người bạn nói chuyện sau một vụ va quẹt xe nhỏ trong lúc trời mưa.",
    transcript: [
      { index: 0, speaker: "Mason", gender: "male", en: "Brad! What happened to the front of your sedan? Did you have an accident?", vi: "Brad! Chuyện gì xảy ra với phần đầu xe sedan của cậu thế? Cậu bị tai nạn à?", keywords: ["front", "accident"] },
      { index: 1, speaker: "Brad", gender: "male", en: "Yeah, yesterday evening. I was driving home in heavy rain when the driver ahead slammed on his brakes suddenly.", vi: "Ừ, tối hôm qua. Mình đang lái xe về trong mưa lớn thì tài xế phía trước đạp phanh gấp đột ngột.", keywords: ["heavy rain", "brakes"] },
      { index: 2, speaker: "Mason", gender: "male", en: "Oh no! I'm so sorry to hear that. Was anyone hurt?", vi: "Ôi trời! Rất tiếc khi nghe vậy. Có ai bị thương không?", keywords: ["hurt"] },
      { index: 3, speaker: "Brad", gender: "male", en: "No, thank goodness! We were both wearing our seat belts, so nobody was injured. Only my front bumper and right headlight were damaged.", vi: "Không, tạ ơn trời! Cả hai đều thắt dây an toàn nên không ai bị thương. Chỉ có cản trước và đèn pha phải bị hư thôi.", keywords: ["thank goodness", "seat belts", "front bumper", "right headlight"] },
      { index: 4, speaker: "Mason", gender: "male", en: "What a relief! How much will the repairs cost?", vi: "Nhẹ cả người! Tiền sửa sẽ tốn khoảng bao nhiêu?", keywords: ["relief", "repairs"] },
      { index: 5, speaker: "Brad", gender: "male", en: "The garage quoted $480, and I can pick it up on Wednesday afternoon.", vi: "Gara báo giá 480 đô la, và chiều thứ Tư mình có thể đến lấy xe.", keywords: ["$480", "Wednesday afternoon"] },
    ],
    questions: [
      { code: "LQ-U4-01-1", questionType: "MCQ", prompt: "What were the weather conditions during Brad's accident?", options: ["Thick fog", "Heavy rain", "Snowstorm", "Sunny and dry"], correctAnswer: "Heavy rain", explanationVi: "Brad nói anh ấy đang lái xe về trong cơn mưa lớn ('in heavy rain').", evidenceQuote: "Turn 2: 'driving home in heavy rain'", difficulty: 1 },
      { code: "LQ-U4-01-2", questionType: "TRUE_FALSE", prompt: "Brad was slightly injured in the crash.", options: ["True", "False"], correctAnswer: "False", explanationVi: "Cả hai đều thắt dây an toàn nên không ai bị thương ('nobody was injured').", evidenceQuote: "Turn 4: 'nobody was injured'", difficulty: 1 },
      { code: "LQ-U4-01-3", questionType: "MCQ", prompt: "Which car parts were damaged?", options: ["Trunk and taillights", "Windshield and hood", "Front bumper and right headlight", "Steering wheel and dashboard"], correctAnswer: "Front bumper and right headlight", explanationVi: "Chỉ có cản trước ('front bumper') và đèn pha phải ('right headlight') hư hại.", evidenceQuote: "Turn 4: 'front bumper and right headlight'", difficulty: 1 },
      { code: "LQ-U4-01-4", questionType: "MCQ", prompt: "How much will the repairs cost?", options: ["$380", "$408", "$480", "$840"], correctAnswer: "$480", explanationVi: "Gara báo giá $480.", evidenceQuote: "Turn 6: 'quoted $480'", difficulty: 1 },
      { code: "LQ-U4-01-5", questionType: "FILL_BLANK", prompt: "When can Brad pick his car up from the garage? (Day of week)", correctAnswer: "Wednesday", acceptedAnswers: ["Wednesday", "Wednesday afternoon"], explanationVi: "Brad có thể lấy xe vào chiều thứ Tư.", evidenceQuote: "Turn 6: 'pick it up on Wednesday afternoon'", difficulty: 1 },
    ],
  },
  {
    code: "LS-U4-02", unitId: 4, title: "Dropping Off a Rental Car at the Airport", format: "DIALOGUE", difficulty: 2,
    scenarioVi: "Khách trả xe thuê tại quầy sân bay và báo cáo một lỗi nhỏ ở xe.",
    transcript: [
      { index: 0, speaker: "Agent", gender: "female", en: "Welcome back to Wheels Around the World! Are you dropping off your rental SUV today?", vi: "Chào mừng trở lại Wheels Around the World! Hôm nay anh trả chiếc SUV thuê phải không ạ?", keywords: ["dropping off", "SUV"] },
      { index: 1, speaker: "Customer", gender: "male", en: "Yes, I am. I'm flying out at 5:30, so I wanted to drop it off early.", vi: "Đúng rồi. Tôi có chuyến bay lúc 5:30 nên muốn trả xe sớm.", keywords: ["5:30", "drop it off early"] },
      { index: 2, speaker: "Agent", gender: "female", en: "Was everything OK with the vehicle?", vi: "Chiếc xe có vấn đề gì không thưa anh?", keywords: ["everything OK"] },
      { index: 3, speaker: "Customer", gender: "male", en: "Well, actually, the air conditioning was fine, and I just filled the gas tank up—but the left turn signal isn't working properly.", vi: "À, thực ra điều hòa thì ổn và tôi vừa đổ đầy bình xăng rồi — nhưng đèn xi-nhan trái không hoạt động ổn định.", keywords: ["filled the gas tank up", "left turn signal"] },
      { index: 4, speaker: "Agent", gender: "female", en: "I'm really sorry to hear that! I'll have our mechanics inspect it immediately, and I'll take $20 off your final bill for the inconvenience.", vi: "Tôi rất tiếc khi nghe vậy! Tôi sẽ báo thợ kiểm tra ngay và giảm 20 đô la hóa đơn cho sự bất tiện này.", keywords: ["$20 off"] },
    ],
    questions: [
      { code: "LQ-U4-02-1", questionType: "MCQ", prompt: "What type of car did the customer rent?", options: ["A compact car", "A convertible", "An SUV", "A minivan"], correctAnswer: "An SUV", explanationVi: "Nhân viên hỏi xác nhận trả chiếc 'rental SUV'.", evidenceQuote: "Turn 1: 'rental SUV'", difficulty: 1 },
      { code: "LQ-U4-02-2", questionType: "MCQ", prompt: "What problem does the customer report?", options: ["The air conditioning won't turn off", "The gas tank is empty", "The left turn signal isn't working properly", "The windshield is cracked"], correctAnswer: "The left turn signal isn't working properly", explanationVi: "Khách báo đèn xi-nhan trái không hoạt động tốt.", evidenceQuote: "Turn 4: 'the left turn signal isn't working properly'", difficulty: 2 },
      { code: "LQ-U4-02-3", questionType: "TRUE_FALSE", prompt: "The customer forgot to fill up the gas tank before returning the car.", options: ["True", "False"], correctAnswer: "False", explanationVi: "Khách nói rõ 'I just filled the gas tank up'.", evidenceQuote: "Turn 4: 'just filled the gas tank up'", difficulty: 2 },
      { code: "LQ-U4-02-4", questionType: "MCQ", prompt: "How does the rental agent compensate the customer?", options: ["Free upgrade next year", "$20 discount off the bill", "Free airport taxi", "Full refund"], correctAnswer: "$20 discount off the bill", explanationVi: "Nhân viên giảm 20 đô la vào hóa đơn cuối cùng.", evidenceQuote: "Turn 5: 'take $20 off your final bill'", difficulty: 2 },
      { code: "LQ-U4-02-5", questionType: "FILL_BLANK", prompt: "What time is the customer's flight?", correctAnswer: "5:30", acceptedAnswers: ["5:30", "5:30 p.m.", "5:30 pm"], explanationVi: "Khách bay lúc 5:30.", evidenceQuote: "Turn 1: 'flying out at 5:30'", difficulty: 1 },
    ],
  },
  {
    code: "LS-U4-03", unitId: 4, title: "Defensive Driving Safety Podcast", format: "MONOLOGUE", difficulty: 3,
    scenarioVi: "Chuyên gia an toàn giao thông chia sẻ 3 nguyên tắc lái xe phòng vệ để tránh tài xế hung hăng.",
    transcript: [
      { index: 0, speaker: "Instructor", gender: "male", en: "Welcome to Drive Smart. Today we're talking about staying calm around aggressive drivers.", vi: "Chào mừng đến Drive Smart. Hôm nay ta nói về cách giữ bình tĩnh trước những tài xế hung hăng.", keywords: ["aggressive drivers"] },
      { index: 1, speaker: "Instructor", gender: "male", en: "First, never speed up or stare back if another driver honks their horn or tailgates you. Simply change lanes safely and let them pass.", vi: "Thứ nhất, đừng bao giờ tăng tốc hay nhìn chằm chằm lại nếu tài xế khác bấm còi hoặc bám đuôi. Chỉ cần chuyển làn an toàn cho họ vượt.", keywords: ["stare back", "tailgates", "let them pass"] },
      { index: 2, speaker: "Instructor", gender: "male", en: "Second, follow the three-second rule: maintain at least three seconds of space behind the car ahead, and double it to six seconds on wet or slippery roads.", vi: "Thứ hai, áp dụng quy tắc 3 giây: giữ khoảng cách ít nhất 3 giây sau xe trước, và tăng gấp đôi lên 6 giây trên đường ướt hoặc trơn trượt.", keywords: ["three-second rule", "six seconds", "slippery roads"] },
      { index: 3, speaker: "Instructor", gender: "male", en: "Finally, eliminate multitasking. Taking your eyes off the road to read a text message for just four seconds at highway speed means driving the length of a football field completely blind.", vi: "Cuối cùng, loại bỏ đa nhiệm. Rời mắt khỏi đường để đọc tin nhắn chỉ 4 giây ở tốc độ cao tốc đồng nghĩa lái xe mù quãng đường dài bằng cả sân bóng bầu dục.", keywords: ["multitasking", "four seconds", "football field"] },
    ],
    questions: [
      { code: "LQ-U4-03-1", questionType: "MCQ", prompt: "What should you do if an aggressive driver tailgates you?", options: ["Flash your headlights", "Stare angrily at them", "Change lanes safely and let them pass", "Slam on your brakes"], correctAnswer: "Change lanes safely and let them pass", explanationVi: "Chuyên gia khuyên chuyển làn an toàn nhường họ vượt qua.", evidenceQuote: "Turn 2: 'change lanes safely and let them pass'", difficulty: 2 },
      { code: "LQ-U4-03-2", questionType: "MCQ", prompt: "How much following distance should you maintain on wet or slippery roads?", options: ["2 seconds", "3 seconds", "4 seconds", "6 seconds"], correctAnswer: "6 seconds", explanationVi: "Đường khô là 3 giây, đường ướt/trơn tăng gấp đôi lên 6 giây.", evidenceQuote: "Turn 3: 'double it to six seconds on wet or slippery roads'", difficulty: 2 },
      { code: "LQ-U4-03-3", questionType: "TRUE_FALSE", prompt: "Looking at a text for four seconds at highway speed is as far as a football field.", options: ["True", "False"], correctAnswer: "True", explanationVi: "Bài nói nêu đúng phép so sánh 4 giây ở tốc độ cao tốc bằng chiều dài một sân bóng bầu dục.", evidenceQuote: "Turn 4: 'four seconds... length of a football field'", difficulty: 2 },
      { code: "LQ-U4-03-4", questionType: "MCQ", prompt: "What habit does the instructor urge drivers to eliminate completely?", options: ["Checking rearview mirrors", "Multitasking while driving", "Observing speed limits", "Using turn signals"], correctAnswer: "Multitasking while driving", explanationVi: "Chuyên gia khuyên loại bỏ hoàn toàn thói quen làm nhiều việc cùng lúc ('eliminate multitasking').", evidenceQuote: "Turn 4: 'eliminate multitasking'", difficulty: 2 },
      { code: "LQ-U4-03-5", questionType: "FILL_BLANK", prompt: "Write the standard following rule mentioned for normal dry roads: 'the ______-second rule'. (Write a word or number)", correctAnswer: "three", acceptedAnswers: ["three", "3"], explanationVi: "Quy tắc cơ bản là 'the three-second rule'.", evidenceQuote: "Turn 3: 'the three-second rule'", difficulty: 2 },
    ],
  },

  // ==================== UNIT 5 (3 lessons, 15 Qs) ====================
  {
    code: "LS-U5-01", unitId: 5, title: "Shopping at a Personal Care Store", format: "DIALOGUE", difficulty: 1,
    scenarioVi: "Khách hỏi mua kem chống nắng, chỉ nha khoa và dao cạo râu tại cửa hàng chăm sóc cá nhân.",
    transcript: [
      { index: 0, speaker: "Shopper", gender: "male", en: "Excuse me! Do you have any unscented sunscreen and dental floss?", vi: "Xin lỗi! Cửa hàng có kem chống nắng không mùi và chỉ nha khoa không ạ?", keywords: ["sunscreen", "dental floss"] },
      { index: 1, speaker: "Clerk", gender: "female", en: "Sure! Let me check. We have a lot of sunscreen in aisle 3, right next to the hand lotion. And dental floss is in aisle 5 with the toothpaste.", vi: "Dạ có! Để tôi xem. Kem chống nắng có rất nhiều ở quầy số 3, ngay cạnh kem dưỡng tay. Còn chỉ nha khoa ở quầy số 5 chung với kem đánh răng.", keywords: ["aisle 3", "aisle 5"] },
      { index: 2, speaker: "Shopper", gender: "male", en: "Great! Do you also carry disposable razors? I didn't see any near the shaving cream.", vi: "Tuyệt! Ở đây có bán dao cạo râu dùng một lần không? Tôi không thấy cái nào gần kem cạo râu.", keywords: ["disposable razors", "shaving cream"] },
      { index: 3, speaker: "Clerk", gender: "female", en: "Oh, we're out of disposable razors today, sorry—there aren't any left until tomorrow morning. Everything else is 15 percent off today if you spend over $25.", vi: "Ồ, hôm nay bên em hết dao cạo dùng một lần rồi ạ, sáng mai mới có hàng lại. Các món khác đều giảm 15% hôm nay nếu hóa đơn trên 25 đô la.", keywords: ["out of disposable razors", "15 percent off", "over $25"] },
    ],
    questions: [
      { code: "LQ-U5-01-1", questionType: "MCQ", prompt: "Which aisle has sunscreen?", options: ["Aisle 1", "Aisle 2", "Aisle 3", "Aisle 5"], correctAnswer: "Aisle 3", explanationVi: "Nhân viên chỉ kem chống nắng ở quầy số 3 ('aisle 3').", evidenceQuote: "Turn 2: 'sunscreen in aisle 3'", difficulty: 1 },
      { code: "LQ-U5-01-2", questionType: "MCQ", prompt: "Where can the shopper find dental floss?", options: ["In aisle 3 next to hand lotion", "In aisle 5 with toothpaste", "At the checkout counter", "It is sold out"], correctAnswer: "In aisle 5 with toothpaste", explanationVi: "Chỉ nha khoa nằm ở quầy số 5 cùng kem đánh răng.", evidenceQuote: "Turn 2: 'dental floss is in aisle 5 with the toothpaste'", difficulty: 1 },
      { code: "LQ-U5-01-3", questionType: "TRUE_FALSE", prompt: "The store still has plenty of disposable razors in stock today.", options: ["True", "False"], correctAnswer: "False", explanationVi: "Cửa hàng đã hết dao cạo dùng một lần cho tới sáng mai.", evidenceQuote: "Turn 4: 'we're out of disposable razors today'", difficulty: 1 },
      { code: "LQ-U5-01-4", questionType: "MCQ", prompt: "How much must a shopper spend to get the 15% discount today?", options: ["Over $15", "Over $20", "Over $25", "Over $35"], correctAnswer: "Over $25", explanationVi: "Giảm 15% khi mua trên $25.", evidenceQuote: "Turn 4: 'if you spend over $25'", difficulty: 2 },
      { code: "LQ-U5-01-5", questionType: "FILL_BLANK", prompt: "When will disposable razors be back in stock? '______ morning'", correctAnswer: "Tomorrow", acceptedAnswers: ["Tomorrow", "tomorrow"], explanationVi: "Sáng mai hàng sẽ về lại ('until tomorrow morning').", evidenceQuote: "Turn 4: 'until tomorrow morning'", difficulty: 1 },
    ],
  },
  {
    code: "LS-U5-02", unitId: 5, title: "Booking a Salon & Spa Appointment", format: "DIALOGUE", difficulty: 2,
    scenarioVi: "Khách gọi điện đặt lịch cắt tóc và làm móng tay tại Serenity Spa.",
    transcript: [
      { index: 0, speaker: "Receptionist", gender: "female", en: "Serenity Salon and Spa, good morning. How may I help you?", vi: "Serenity Salon và Spa xin chào buổi sáng. Tôi có thể giúp gì ạ?", keywords: ["Serenity Salon"] },
      { index: 1, speaker: "Client", gender: "female", en: "Hi, I'd like to make an appointment for a haircut and a manicure this Saturday afternoon.", vi: "Chào bạn, tôi muốn đặt lịch cắt tóc và làm móng tay vào chiều thứ Bảy tuần này.", keywords: ["haircut", "manicure", "Saturday afternoon"] },
      { index: 2, speaker: "Receptionist", gender: "female", en: "Let me check our schedule. Hmm... no one is available at 2:00, but our stylist Marco has an opening for a haircut at 3:30, and Mia can do your manicure right afterward at 4:15.", vi: "Để tôi xem lịch nhé. Hmm... lúc 2 giờ không có ai rảnh, nhưng nhà tạo mẫu Marco trống lịch cắt tóc lúc 3:30, và Mia có thể làm móng ngay sau đó lúc 4:15.", keywords: ["no one is available at 2:00", "Marco", "3:30", "Mia", "4:15"] },
      { index: 3, speaker: "Client", gender: "female", en: "3:30 and 4:15 work great! How much will both services cost?", vi: "3:30 và 4:15 rất hợp! Cả hai dịch vụ hết bao nhiêu tiền ạ?", keywords: ["both services"] },
      { index: 4, speaker: "Receptionist", gender: "female", en: "A haircut is $35 and a manicure is $22, so $57 total. Remember, if you need to cancel, please call us at least 24 hours ahead.", vi: "Cắt tóc 35 đô la và làm móng tay 22 đô la, tổng cộng 57 đô la. Lưu ý nếu cần hủy lịch, vui lòng gọi trước ít nhất 24 giờ ạ.", keywords: ["$35", "$22", "$57", "24 hours"] },
    ],
    questions: [
      { code: "LQ-U5-02-1", questionType: "MCQ", prompt: "Why can't the client come at 2:00 p.m.?", options: ["The salon closes at 2:00", "No one is available at 2:00", "She has a meeting", "Manicures are only on Sundays"], correctAnswer: "No one is available at 2:00", explanationVi: "Lễ tân nói 'no one is available at 2:00'.", evidenceQuote: "Turn 3: 'no one is available at 2:00'", difficulty: 1 },
      { code: "LQ-U5-02-2", questionType: "MCQ", prompt: "Who will perform the client's manicure at 4:15?", options: ["Marco", "Mia", "Linh", "Elena"], correctAnswer: "Mia", explanationVi: "Marco cắt tóc lúc 3:30, còn Mia làm móng tay lúc 4:15.", evidenceQuote: "Turn 3: 'Mia can do your manicure right afterward at 4:15'", difficulty: 1 },
      { code: "LQ-U5-02-3", questionType: "MCQ", prompt: "What is the TOTAL price for both the haircut and the manicure?", options: ["$35", "$47", "$57", "$62"], correctAnswer: "$57", explanationVi: "$35 (haircut) + $22 (manicure) = $57.", evidenceQuote: "Turn 5: '$57 total'", difficulty: 2 },
      { code: "LQ-U5-02-4", questionType: "TRUE_FALSE", prompt: "The client also booked a pedicure for Saturday.", options: ["True", "False"], correctAnswer: "False", explanationVi: "Khách chỉ đặt cắt tóc ('haircut') và làm móng tay ('manicure').", evidenceQuote: "Turn 2: 'a haircut and a manicure'", difficulty: 1 },
      { code: "LQ-U5-02-5", questionType: "FILL_BLANK", prompt: "How many hours in advance must clients call to cancel? (Write a number)", correctAnswer: "24", acceptedAnswers: ["24", "twenty-four"], explanationVi: "Quy định hủy lịch phải gọi trước ít nhất 24 giờ.", evidenceQuote: "Turn 5: 'at least 24 hours ahead'", difficulty: 2 },
    ],
  },
  {
    code: "LS-U5-03", unitId: 5, title: "Radio Talk: Outer Beauty vs Inner Beauty", format: "INTERVIEW", difficulty: 3,
    scenarioVi: "Bác sĩ da liễu trao đổi trên radio về phẫu thuật thẩm mỹ, rủi ro và cách chăm sóc vẻ đẹp bền vững.",
    transcript: [
      { index: 0, speaker: "Host", gender: "male", en: "Dr. Patel, cosmetic procedures like face-lifts and chemical peels have grown hugely popular. Are they always safe?", vi: "Bác sĩ Patel, các thủ thuật thẩm mỹ như căng da mặt và lột da hóa học ngày càng phổ biến. Chúng có luôn an toàn không?", keywords: ["cosmetic procedures", "safe"] },
      { index: 1, speaker: "Dr. Patel", gender: "female", en: "No medical procedure is 100 percent risk-free. Even routine surgeries carry risks like infection, scarring, or dissatisfaction with the outcome.", vi: "Không thủ thuật y khoa nào an toàn tuyệt đối 100%. Kể cả phẫu thuật thường quy cũng có rủi ro nhiễm trùng, để lại sẹo hoặc không hài lòng với kết quả.", keywords: ["infection", "scarring", "dissatisfaction"] },
      { index: 2, speaker: "Host", gender: "male", en: "So what do you recommend to young listeners who want to look their best?", vi: "Vậy bác sĩ khuyên gì cho khán giả trẻ muốn có ngoại hình tốt nhất?", keywords: ["recommend"] },
      { index: 3, speaker: "Dr. Patel", gender: "female", en: "Focus on daily habits first: wear SPF 30 sunscreen, drink plenty of water, get eight hours of sleep, and stay active with sports or Pilates. True attractiveness always combines health with inner warmth and confidence.", vi: "Hãy tập trung vào thói quen hằng ngày trước: thoa kem chống nắng SPF 30, uống đủ nước, ngủ 8 tiếng và vận động thể thao hoặc Pilates. Sức hút thật sự luôn kết hợp sức khỏe với sự ấm áp nội tâm và tự tin.", keywords: ["SPF 30", "eight hours of sleep", "Pilates", "inner warmth"] },
    ],
    questions: [
      { code: "LQ-U5-03-1", questionType: "MCQ", prompt: "Which risk of cosmetic surgery is NOT mentioned by Dr. Patel?", options: ["Infection", "Scarring", "Memory loss", "Dissatisfaction with results"], correctAnswer: "Memory loss", explanationVi: "Bác sĩ nêu nhiễm trùng, sẹo và không hài lòng — KHÔNG nhắc đến mất trí nhớ.", evidenceQuote: "Turn 2: 'infection, scarring, or dissatisfaction'", difficulty: 2 },
      { code: "LQ-U5-03-2", questionType: "MCQ", prompt: "What minimum SPF sunscreen does Dr. Patel advise?", options: ["SPF 15", "SPF 30", "SPF 50", "SPF 70"], correctAnswer: "SPF 30", explanationVi: "Bác sĩ khuyên dùng kem chống nắng SPF 30.", evidenceQuote: "Turn 4: 'wear SPF 30 sunscreen'", difficulty: 2 },
      { code: "LQ-U5-03-3", questionType: "TRUE_FALSE", prompt: "Dr. Patel believes routine cosmetic surgeries are 100 percent risk-free.", options: ["True", "False"], correctAnswer: "False", explanationVi: "Bác sĩ khẳng định 'No medical procedure is 100 percent risk-free.'", evidenceQuote: "Turn 2: 'No medical procedure is 100 percent risk-free.'", difficulty: 2 },
      { code: "LQ-U5-03-4", questionType: "MCQ", prompt: "According to Dr. Patel, what creates true attractiveness?", options: ["Expensive makeup only", "Health combined with inner warmth and confidence", "Weekly chemical peels", "Ignoring daily habits"], correctAnswer: "Health combined with inner warmth and confidence", explanationVi: "Câu kết bài nói rõ sức hút thật sự kết hợp sức khỏe với sự ấm áp nội tâm và tự tin.", evidenceQuote: "Turn 4: 'combines health with inner warmth and confidence'", difficulty: 2 },
      { code: "LQ-U5-03-5", questionType: "FILL_BLANK", prompt: "How many hours of sleep per night does Dr. Patel recommend? (Write a number)", correctAnswer: "8", acceptedAnswers: ["8", "eight"], explanationVi: "Bác sĩ khuyên ngủ 8 tiếng mỗi đêm.", evidenceQuote: "Turn 4: 'get eight hours of sleep'", difficulty: 1 },
    ],
  },
];
