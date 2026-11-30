export const projectInfo = {
  title: "ULIS Connect",
  fullName: "ULIS Connect - Ứng dụng mô hình phòng thu Podcast trong xây dựng không gian kết nối tâm lý, lắng nghe ý kiến và chia sẻ tâm sự cho sinh viên ULIS",
  slogan: "Lắng nghe để thấu hiểu, kết nối để sẻ chia.",
  className: "Công nghệ thông tin và truyền thông",
  group: "Nhóm 14 - U-Podcast",
  institution: "Trường Đại học Ngoại ngữ - Đại học Quốc gia Hà Nội (ULIS - VNU)",
  location: {
    offline: "Tầng 3 - Tòa A6 - Trường Đại học Ngoại ngữ - ĐHQGHN (Số 2 Phạm Văn Đồng, Cầu Giấy, Hà Nội)",
    online: "Landing page & Nền tảng số ULIS Connect"
  },
  leader: {
    name: "Phùng Lê Hiền Anh",
    role: "Nhóm trưởng",
    email: "hienanhphungle@gmail.com",
    phone: "0826464068"
  },
  members: [
    { stt: 1, id: "25041877", name: "Phạm Trần Trung Anh", major: "NN&VH Đức", phone: "0917210186", role: "Biên tập & Kỹ thuật âm thanh" },
    { stt: 2, id: "25040452", name: "Phan Bảo Phương Anh", major: "NN&VH Anh", phone: "0906124023", role: "Sáng tạo nội dung & MC" },
    { stt: 3, id: "25040451", name: "Phạm Vân Anh", major: "NN&VH Anh", phone: "0924234797", role: "Hậu cần & Khách mời" },
    { stt: 4, id: "25040456", name: "Phùng Lê Hiền Anh", major: "NN&VH Anh", phone: "0826464068", role: "Trưởng nhóm - Quản lý dự án" },
    { stt: 5, id: "25040457", name: "Tạ Phương Anh", major: "NN&VH Anh", phone: "0966230407", role: "Thiết kế & Truyền thông thị giác" },
    { stt: 6, id: "24041662", name: "Trần Dương Việt Anh", major: "NN&VH Nhật Bản", phone: "0961702031", role: "Quản trị nền tảng & Khảo sát" },
    { stt: 7, id: "24041215", name: "Phạm Tú Anh", major: "NN&VH Trung", phone: "0848397927", role: "Đối ngoại & Kết nối chuyên gia" }
  ],
  supportUnits: {
    primary: "Trường Đại học Ngoại ngữ - ĐHQGHN",
    media: [
      "Kênh thông tin Đoàn Trường & các Đoàn Khoa",
      "Hội Sinh viên ULIS",
      "ULIS TV",
      "CLB Hỗ trợ Tâm lý & Sức khỏe (UHC)",
      "Bồ câu trường U"
    ],
    coordination: [
      "Phòng Đào tạo và Người học (ĐT&NH)",
      "Phòng Kế hoạch Tài chính (KHTC)",
      "Trung tâm Tư vấn và Phát triển cá nhân (UPC)",
      "Khoa Tâm lý - Giáo dục khai phóng",
      "Phòng Quản trị Nguồn lực (QTNL)",
      "Phòng Thanh tra & Pháp chế"
    ]
  }
};

export const podcastEpisodes = [
  {
    id: 1,
    episodeNumber: "01",
    title: "Tân sinh viên: Những lần đầu mới mẻ hay lạc lõng?",
    releaseDate: "09/10/2026",
    duration: "28:45",
    theme: "Khởi đầu & Hòa nhập",
    color: "from-teal-600 to-cyan-700",
    coverImg: "./assets/logo.png",
    description: "Chia sẻ những trải nghiệm, bỡ ngỡ và khó khăn thường gặp của sinh viên năm nhất khi bước vào môi trường đại học. Làm sao để vượt qua nỗi cô đơn giữa giảng đường đông người và tìm kiếm người bạn đồng hành tin cậy?",
    guest: "ThS. Nguyễn Hoàng Nam (Cố vấn học tập) & Bạn Minh Thư (K57 ULIS)",
    highlights: [
      "Cú sốc chuyển giao từ THPT sang phong cách tự học đại học",
      "Nỗi sợ cô đơn khi ở trọ xa nhà và môi trường xa lạ",
      "Bí quyết hòa nhập vào các CLB và nhóm học tập tích cực",
      "Gợi ý vượt qua 'Imposter Syndrome' ngay năm đầu"
    ],
    transcriptPreview: "Chào mừng các bạn đến với tập đầu tiên của ULIS Connect! Bước qua cánh cổng trường Ngoại ngữ, chắc hẳn ai trong chúng ta cũng từng mang theo một balo đầy ắp ước mơ, nhưng cùng với đó là vô số những hoang mang, bỡ ngỡ...",
    fullTranscript: `[00:00] INTRO - Giai điệu mộc mạc của ULIS Connect vang lên.
[00:30] Host Hiền Anh: "Xin chào tất cả các bạn sinh viên ULIS thân yêu! Chào mừng các bạn đã đến với số phát sóng đầu tiên của ULIS Connect - không gian kết nối tâm lý và lắng nghe tâm sự tại Tầng 3 Tòa A6 trường mình."
[01:15] Host Phương Anh: "Hôm nay, chủ đề của chúng mình là 'Tân sinh viên: Những lần đầu mới mẻ hay lạc lõng?'. Có bạn gửi thư tâm sự rằng: 'Tuần đầu lên đại học, mình ngồi giữa giảng đường 100 người nhưng thấy cô đơn đến rơi nước mắt...'"
[05:20] Thảo luận cùng khách mời Minh Thư: Chia sẻ kinh nghiệm năm nhất từng bị ngợp bởi tín chỉ, thuyết trình và áp lực ngoại ngữ.
[12:40] Lời khuyên từ chuyên gia tâm lý: 3 bước đơn giản để thiết lập ranh giới an toàn và chủ động mở lời kết bạn tại giảng đường.
[22:15] Hòm thư ẩn danh: Giải đáp câu hỏi của bạn K58 Khoa Pháp về việc mất động lực học tiếng.
[27:30] OUTRO: Thông điệp gửi gắm - 'Bạn không cần phải hoàn hảo ngay từ vạch xuất phát, chỉ cần biết rằng luôn có ULIS Connect lắng nghe bạn.'`
  },
  {
    id: 2,
    episodeNumber: "02",
    title: "Họ ổn, còn mình thì sao?",
    releaseDate: "25/10/2026",
    duration: "34:20",
    theme: "Áp lực đồng trang lứa & Điểm số",
    color: "from-blue-600 to-indigo-800",
    coverImg: "./assets/logo.png",
    description: "Mổ xẻ áp lực học tập, sự so sánh bản thân và tâm lý sợ bị bỏ lại phía sau (FOMO/Peer Pressure). Kết hợp những câu chuyện thực tế từ sinh viên và góc nhìn khoa học từ chuyên gia tâm lý UPC.",
    guest: "TS. Lê Quỳnh Anh (Khoa Tâm lý - GD Khai phóng) & Bạn Đức Trọng (K56)",
    highlights: [
      "Tại sao lướt mạng xã hội lại khiến chúng ta cảm thấy mình thất bại?",
      "Peer pressure: Khi điểm số và chứng chỉ GPA trở thành gánh nặng vô hình",
      "Cách chuyển hóa áp lực cạnh tranh thành động lực tự thân lành mạnh",
      "Bài tập thở 4-7-8 giúp hạ nhiệt cơn hoảng loạn thi cử"
    ],
    transcriptPreview: "Bạn đã bao giờ thức trắng đêm lướt story thấy bạn bè đạt IELTS 8.0, đi thực tập công ty đa quốc gia, còn bản thân mình vẫn đang chật vật với bài tiểu luận? Bạn tự hỏi: 'Sao ai cũng ổn, còn mình thì...?'",
    fullTranscript: `[00:00] Host Hiền Anh: "ULIS Connect xin chào các bạn! Khảo sát của chúng mình chỉ ra rằng có tới 91,4% sinh viên ULIS đối diện áp lực học tập, và hơn 85% lo âu về sự nghiệp."
[03:40] Khách mời Đức Trọng: "Năm 2, mình từng rơi vào khủng hoảng vì thấy bạn cùng bàn liên tục ẵm học bổng, tham gia 3 CLB. Mình đã tự ép mình đến mức kiệt sức."
[14:10] TS. Lê Quỳnh Anh phân tích: Cơ chế não bộ trước bẫy 'so sánh xã hội' và tại sao mạng xã hội chỉ là một lát cắt hoàn hảo được dàn dựng.
[23:00] Hướng dẫn thực hành: 'Chiếc la bàn giá trị cá nhân' - Định nghĩa thành công theo tiêu chuẩn của riêng bạn thay vì bảng điểm của người khác.
[32:00] Lời kết: 'Mỗi bông hoa có mùa nở riêng. Đừng so sánh khu vườn của bạn với thước đo của người khác.'`
  },
  {
    id: 3,
    episodeNumber: "03",
    title: "Tuy gần mà xa…?",
    releaseDate: "02/11/2026",
    duration: "31:15",
    theme: "Tình bạn & Các mối quan hệ",
    color: "from-emerald-600 to-teal-800",
    coverImg: "./assets/logo.png",
    description: "Xoay quanh tình bạn, tình cảm và những khoảng cách vô hình trong các mối quan hệ ở môi trường đại học; chia sẻ cách thấu hiểu, nghệ thuật giao tiếp bất bạo động và xây dựng những kết nối lành mạnh bền lâu.",
    guest: "ThS. Tâm lý học Trần Thu Hà (Trung tâm UPC) & Nhóm bạn K57",
    highlights: [
      "Mâu thuẫn bạn cùng phòng ký túc xá / nhà trọ: Những va chạm nhỏ nhặt",
      "Làm việc nhóm (Group work): Từ bạn thân thành người dưng vì deadline",
      "Lắng nghe tích cực (Active Listening) - Chìa khóa vàng giải quyết bất đồng",
      "Cách nói 'Không' nhẹ nhàng mà không làm tổn thương mối quan hệ"
    ],
    transcriptPreview: "Chúng ta ngồi sát bên nhau trong một phòng trọ 15 mét vuông, nhưng dường như tâm hồn lại cách nhau cả một đại dương. Làm sao để thu hẹp khoảng cách ấy mà không làm tổn thương nhau?",
    fullTranscript: `[00:00] Host Trung Anh: "Chào các bạn sinh viên ULIS! Hôm nay chúng mình chạm đến một góc khuất rất nhạy cảm nhưng thân thuộc: Những khoảng cách trong mối quan hệ bạn bè."
[04:20] Thư ẩn danh số 42: "Mình và bạn thân thời cấp 3 cùng đỗ ULIS, nhưng lên đại học bạn có nhóm bạn mới và tụi mình dần không còn chuyện gì để nói..."
[11:30] ThS. Trần Thu Hà giải thích về chu kỳ biến đổi của các mối quan hệ khi bước vào độ tuổi trưởng thành (Emerging Adulthood).
[19:45] Kỹ năng giao tiếp 'I-message' giúp bày tỏ cảm xúc chân thành mà không chỉ trích đối phương.
[29:00] Lời khuyên hàn gắn và cách trân trọng những người đang đồng hành cùng bạn.`
  },
  {
    id: 4,
    episodeNumber: "04",
    title: "Gia nhập thị trường lao động sớm có phải là điều đúng đắn?",
    releaseDate: "10/11/2026",
    duration: "36:50",
    theme: "Việc làm & Cân bằng cuộc sống",
    color: "from-amber-600 to-orange-700",
    coverImg: "./assets/logo.png",
    description: "Phát hành Podcast về cơ hội và thách thức khi sinh viên đi làm sớm. Bí quyết cân bằng giữa giảng đường và công sở, cách giữ gìn sức khỏe tinh thần và định hướng phát triển nghề nghiệp lâu dài trong kỷ nguyên mới.",
    guest: "Anh Vũ Tuấn Kiệt (Alumni ULIS - Trưởng phòng Nhân sự) & Bạn Hải Yến (K55)",
    highlights: [
      "Đi làm thêm từ năm 1, năm 2: Được kinh nghiệm hay mất gốc kiến thức?",
      "Burnout thời sinh viên: Chạy deadline trường sáng, chạy KPI công ty tối",
      "Kỹ năng quản lý thời gian theo phương pháp Time-blocking hiệu quả",
      "Định vị năng lực ngoại ngữ trong thị trường lao động thời AI"
    ],
    transcriptPreview: "Đi làm thêm sớm để không bị thụt lùi, hay dành trọn thời gian để rèn luyện tiếng và nghiên cứu? Đây là câu hỏi khiến hàng nghìn sinh viên Ngoại ngữ trăn trở mỗi mùa tuyển dụng...",
    fullTranscript: `[00:00] Host Hiền Anh & Phương Anh: "Chào mừng các bạn đến với số Podcast 04 của ULIS Connect! Một chủ đề rất nóng bỏng đối với sinh viên mọi khóa: 'Gia nhập thị trường lao động sớm - Nên hay không nên?'."
[05:10] Trải nghiệm của Hải Yến: Từng đi làm gia sư, trợ giảng và content creator từ năm 2, những bài học xương máu về việc kiệt sức và rớt môn.
[15:30] Anh Tuấn Kiệt dưới góc độ nhà tuyển dụng: Doanh nghiệp thực sự tìm kiếm điều gì ở một sinh viên mới tốt nghiệp ngành Ngôn ngữ?
[25:00] Ma trận ưu tiên Eisenhower: Làm sao để vừa đạt GPA giỏi vừa có CV ấn tượng mà không phải đánh đổi sức khỏe tinh thần.
[34:10] Tổng kết chuỗi 4 tập Podcast và tri ân khán giả đã đồng hành cùng U-Podcast.`
  }
];

export const surveyData = {
  sampleSize: 140,
  targetAudience: "Sinh viên Trường Đại học Ngoại ngữ - ĐHQGHN",
  keyFindings: [
    {
      label: "Thường xuyên gặp áp lực / căng thẳng",
      value: "65.7%",
      detail: "Chỉ 5.7% sinh viên không gặp vấn đề về áp lực, cho thấy tình trạng căng thẳng diễn ra rất phổ biến.",
      chartImg: "./assets/survey_pressure.png"
    },
    {
      label: "Áp lực xuất phát từ việc học tập",
      value: "91.4%",
      detail: "Khối lượng bài tập lớn, thi cử, yêu cầu đạt thành tích học tập cao và tính cạnh tranh cao.",
      chartImg: "./assets/survey_causes.png"
    },
    {
      label: "Lo âu về việc làm & định hướng tương lai",
      value: "85.7%",
      detail: "Băn khoăn lựa chọn nghề nghiệp, cơ hội phát triển tương lai và sức ép thị trường lao động.",
      chartImg: "./assets/survey_causes.png"
    },
    {
      label: "Áp lực từ bản thân & kỳ vọng cá nhân",
      value: "58.6%",
      detail: "Tự đặt tiêu chuẩn quá cao, hội chứng kẻ mạo danh và trăn trở về giá trị bản thân.",
      chartImg: "./assets/survey_causes.png"
    },
    {
      label: "Nhu cầu thường xuyên được lắng nghe & chia sẻ",
      value: "67.2%",
      detail: "Thể hiện nhu cầu giải tỏa cảm xúc rất lớn nhưng thiếu không gian an toàn, bảo mật để giãi bày.",
      chartImg: "./assets/survey_listening_need.png"
    },
    {
      label: "Sẵn sàng đón nhận mô hình Podcast tâm lý",
      value: "97.1%",
      detail: "47.1% rất sẵn sàng tham gia ngay, 50% hào hứng tham gia tùy theo chủ đề thảo luận.",
      chartImg: "./assets/survey_podcast_readiness.png"
    }
  ]
};

export const budgetPlan = [
  { id: 1, stage: "Trước thu âm", item: "Thuê không gian phòng thu podcast", limit: "2 giờ/tập", unitPrice: 500000, total4Eps: 2000000, note: "Phòng thu cách âm tiêu chuẩn, bàn ghế đệm êm" },
  { id: 2, stage: "Trước thu âm", item: "Thuê micro và thiết bị thu âm chuyên dụng", limit: "1 bộ/tập", unitPrice: 250000, total4Eps: 1000000, note: "Micro Condenser Rode PodMic + Soundcard Focusrite" },
  { id: 3, stage: "Trước thu âm", item: "Thuê tai nghe kiểm âm (Monitoring Headphone)", limit: "2 chiếc/tập", unitPrice: 62500, total4Eps: 250000, note: "Tai nghe Audio Technica M40x kiểm tra âm thanh" },
  { id: 4, stage: "Trước thu âm", item: "Đèn chiếu sáng bổ sung (Softbox/Ring light)", limit: "1 bộ/tập", unitPrice: 75000, total4Eps: 300000, note: "Ánh sáng ấm áp tạo không gian thư giãn" },
  { id: 5, stage: "Trước thu âm", item: "Trang trí phông nền, setup đạo cụ phòng thu", limit: "1 gói/tập", unitPrice: 200000, total4Eps: 800000, note: "Bộ nhận diện ULIS Connect, cây xanh, đèn led ấm" },
  { id: 6, stage: "Trước thu âm", item: "Mời chuyên gia tư vấn nội dung & kỹ thuật", limit: "1 chuyên gia/tập", unitPrice: 375000, total4Eps: 1500000, note: "Giảng viên tâm lý Khoa TL-GDKP & Trung tâm UPC" },
  { id: 7, stage: "Trong ghi âm", item: "Nước uống và bánh ngọt cho khách mời & ekip", limit: "1 tập", unitPrice: 200000, total4Eps: 800000, note: "Tiệc trà nhẹ thư giãn trước giờ ghi âm" },
  { id: 8, stage: "Trong ghi âm", item: "Hỗ trợ chi phí đi lại cho hậu cần & người tham dự", limit: "1 tập", unitPrice: 200000, total4Eps: 800000, note: "Hỗ trợ xăng xe di chuyển giữa các cơ sở" },
  { id: 9, stage: "Sau ghi hình", item: "Hậu kỳ âm thanh, lọc ồn, mix nhạc & thiết kế bìa", limit: "1 tập", unitPrice: 200000, total4Eps: 800000, note: "Kỹ thuật viên Master âm thanh chuẩn Podcast" },
  { id: 10, stage: "Trước & Sau", item: "Vật dụng phát sinh, in ấn tài liệu & poster QR", limit: "1 gói", unitPrice: 100000, total4Eps: 400000, note: "In ấn standee, poster dán tại Tòa A6 và các khoa" }
];

export const budgetSummary = {
  perEpisode: 2012500,
  fourEpisodesSubtotal: 8650000,
  contingencyRate: "20%",
  contingencyAmount: 1730000,
  totalInvestment: 10380000,
  requestedGrant: 10000000
};

export const sampleConfessions = [
  {
    id: "cf-1",
    author: "Một bạn năm nhất giấu tên (Khoa NN&VH Anh)",
    date: "14/10/2026",
    topic: "Áp lực học tập",
    content: "Chào ban biên tập U-Podcast! Tuần vừa rồi mình thi giữa kỳ môn Thực hành tiếng và điểm số không như ý muốn. Cảm giác cả lớp ai cũng nói tiếng Anh như gió, phát âm chuẩn xịn, còn mình thì lắp bắp run rẩy. Nhiều lúc mình tự hỏi liệu mình có chọn nhầm ngành không...",
    reply: "Gửi bạn một cái ôm ấm áp! Hầu như tân sinh viên Ngoại ngữ nào cũng trải qua giai đoạn này. Sự so sánh chỉ làm lu mờ những bước tiến nhỏ của bạn. Hãy lắng nghe lại Tập 1 & Tập 2 của ULIS Connect để cùng gỡ rối nhé, bạn không hề đơn độc đâu!",
    likes: 42
  },
  {
    id: "cf-2",
    author: "Cậu sinh viên K56 (Khoa NN&VH Nhật Bản)",
    date: "20/10/2026",
    topic: "Định hướng tương lai",
    content: "Năm 3 rồi mà mình vẫn chưa biết sau này ra trường sẽ làm gì. Bố mẹ ở quê thì mong con làm biên phiên dịch hoặc giảng viên, còn mình lại thích mảng marketing truyền thông. Nhìn bạn bè đi thực tập rộn ràng trên LinkedIn mà thấy tim đập thình thịch vì sốt ruột.",
    reply: "Sự phân vân là dấu hiệu bạn đang thực sự nghiêm túc với cuộc đời mình. Ngành ngôn ngữ cho bạn một nền tảng tư duy linh hoạt vượt bậc. Mời bạn ghé Tầng 3 Tòa A6 trò chuyện cùng chúng mình và chuyên gia hướng nghiệp nhé!",
    likes: 38
  },
  {
    id: "cf-3",
    author: "Cô bé trọ tại Trần Quốc Hoàn (Khoa NN&VH Đức)",
    date: "27/10/2026",
    topic: "Tình bạn & Mối quan hệ",
    content: "Tụi mình ở chung phòng trọ 3 người từ năm nhất, nhưng dạo gần đây mỗi người một lịch học, về đến phòng ai cũng cắm mặt vào điện thoại hoặc đeo tai nghe. Không cãi nhau nhưng cảm giác im lặng đến ngột ngạt. Mình nhớ những buổi tối cùng ăn mì tôm trò chuyện ngày xưa...",
    reply: "Khoảng cách trong các mối quan hệ là chủ đề chính của Tập 3 'Tuy gần mà xa?'. Hãy thử chủ động nấu một bữa ăn chung hoặc để một mẩu giấy nhớ rủ rê các bạn xem phim cuối tuần xem sao nhé!",
    likes: 56
  }
];

export const projectMilestones = [
  { date: "20/09 - 24/09", phase: "Giai đoạn 1", task: "Lập đề xuất dự án ULIS Connect", unit: "Nhóm 14" },
  { date: "25/09 - 26/09", phase: "Giai đoạn 1", task: "Làm tờ trình, phiếu trình xin chủ trương phê duyệt", unit: "Nhóm 14, TT CNTT-TT&HL, QTNL" },
  { date: "27/09 - 30/09", phase: "Giai đoạn 1", task: "Xây dựng nội dung chi tiết cho bản kế hoạch chung", unit: "Nhóm 14, Trung tâm UPC" },
  { date: "01/10 - 03/10", phase: "Giai đoạn 1", task: "Thiết kế biểu mẫu Google Form khảo sát nhu cầu sinh viên", unit: "Nhóm 14" },
  { date: "04/10 - 09/10", phase: "Giai đoạn 1", task: "Tiến hành khảo sát thực tế trên 140+ sinh viên ULIS", unit: "Nhóm 14" },
  { date: "10/10 - 14/10", phase: "Giai đoạn 1", task: "Thu thập, tổng hợp và phân tích dữ liệu phản hồi", unit: "Nhóm 14" },
  { date: "12/10 - 20/10", phase: "Giai đoạn 2", task: "Lên ý tưởng kịch bản các tập podcast theo nhu cầu khảo sát", unit: "Nhóm 14" },
  { date: "15/10 - 21/10", phase: "Giai đoạn 2", task: "Thiết kế nhận diện, logo, slogan cho ULIS Connect", unit: "Nhóm 14" },
  { date: "20/10 - 27/10", phase: "Giai đoạn 2", task: "Thiết kế giao diện website & phòng thu ảo ULIS Connect", unit: "Nhóm 14" },
  { date: "22/10 - 26/10", phase: "Giai đoạn 3", task: "Rà soát tính khả thi nội dung từng tập podcast", unit: "Nhóm 14" },
  { date: "27/10 - 31/10", phase: "Giai đoạn 3", task: "Chạy thử bản demo, kiểm tra và đánh giá dự án", unit: "Nhóm 14" },
  { date: "01/11 - 05/11", phase: "Giai đoạn 3", task: "Thu thập góp ý của chuyên gia, thầy cô Khoa Tâm lý & UPC", unit: "Nhóm 14, Khoa TL-GDKP" },
  { date: "06/11 - 09/11", phase: "Giai đoạn 3", task: "Hoàn thiện hậu kỳ âm thanh 4 tập podcast", unit: "Nhóm 14" },
  { date: "07/11 - 12/11", phase: "Giai đoạn 4", task: "Triển khai chiến dịch truyền thông đa kênh", unit: "Nhóm 14" },
  { date: "13/11 - 15/11", phase: "Giai đoạn 4", task: "Chính thức đưa website phòng thu vào hoạt động", unit: "Nhóm 14" },
  { date: "17/11 - 20/11", phase: "Giai đoạn 5", task: "Đánh giá hiệu quả, báo cáo tổng kết và bàn giao", unit: "Nhóm 14" }
];
