// Trang "Học Lịch sử Đảng để làm gì": đếm ngược 5-4-3-2-1. Không phải bài học, không chia cảnh.
// Mỗi số có một hoặc nhiều bộ. canh: cảnh nhập môn cùng nội dung (để câu hỏi và tìm kiếm mở đúng số).
// meo: câu mẹo của con mèo. y: [tên, giải thích]. nho: điều cần nhớ thêm. them: phần "Đọc đầy đủ".
window.LSD = window.LSD || {};

LSD.nhapMon = [
{
  so: 5, nhan: "cương lĩnh", meo: "Có 5 lần, mà riêng năm 1930 đã chiếm 2.",
  bo: [{
    id: "cuong-linh", canh: "b1c2", ten: "Năm lần ban hành cương lĩnh", kieu: "moc",
    dan: "Tính tới năm 2011, dưới những hình thức và tên gọi khác nhau:",
    y: [
      ["2/1930", "Chánh cương vắn tắt, Sách lược vắn tắt"],
      ["10/1930", "Luận cương chính trị của Đảng Cộng sản Đông Dương"],
      ["2/1951", "Chính cương của Đảng Lao động Việt Nam"],
      ["6/1991", "Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên chủ nghĩa xã hội"],
      ["2011", "Bản bổ sung, phát triển của Cương lĩnh 6/1991"]
    ],
    nho: "Đường lối chung, xuyên suốt: độc lập dân tộc gắn liền với chủ nghĩa xã hội."
  }]
},
{
  so: 4, nhan: "mặt xây dựng Đảng", meo: "Bốn cái gì? Có tới ba bộ bốn, đừng lẫn.",
  bo: [{
    id: "xay-dung-dang", canh: "b1c3", nut: "Bốn mặt xây dựng Đảng", ten: "Bốn mặt của công tác xây dựng Đảng",
    y: [
      ["Chính trị", "Xây dựng cương lĩnh, đường lối đúng và tổ chức thực hiện."],
      ["Tư tưởng", "Truyền bá, vận dụng, phát triển, bảo vệ nền tảng tư tưởng; tạo thống nhất nhận thức."],
      ["Tổ chức", "Củng cố hệ thống tổ chức, bộ máy; xây dựng đội ngũ cán bộ, đảng viên."],
      ["Đạo đức", "Giáo dục, rèn luyện các chuẩn mực đạo đức cách mạng."]
    ]
  }, {
    id: "nhiem-vu", nut: "Bốn nhiệm vụ", ten: "Bốn nhiệm vụ của khoa học Lịch sử Đảng",
    y: [
      ["Trình bày", "Có hệ thống Cương lĩnh, đường lối của Đảng."],
      ["Tái hiện", "Tiến trình lịch sử lãnh đạo, đấu tranh của Đảng."],
      ["Tổng kết", "Lịch sử của Đảng: kinh nghiệm, bài học, quy luật."],
      ["Làm rõ", "Vai trò, sức chiến đấu của hệ thống tổ chức đảng từ Trung ương đến cơ sở."]
    ],
    them: "Khi tổng kết lịch sử, cần phân biệt hai chữ. Kinh nghiệm lịch sử gắn với những sự kiện hoặc một giai đoạn nhất định. Bài học lịch sử có tính khái quát cao hơn, gắn với một thời kỳ lâu dài, một vấn đề của chiến lược cách mạng hoặc toàn bộ tiến trình lịch sử của Đảng.",
    nguon: [{ t: "sach", p: [18, 19], m: "0.II" }, { t: "sach", p: [18], m: "0.II", q: "Nhiệm vụ của khoa học Lịch sử Đảng được thể hiện ở bốn nhiệm vụ" }]
  }, {
    id: "noi-dung", nut: "Bốn nội dung nghiên cứu", ten: "Bốn nội dung môn học nghiên cứu",
    y: [
      ["Sự kiện", "Các sự kiện lịch sử Đảng."],
      ["Đường lối", "Cương lĩnh, đường lối, chủ trương, chính sách lớn của Đảng."],
      ["Thực tiễn", "Quá trình chỉ đạo, tổ chức thực tiễn trong tiến trình cách mạng."],
      ["Tổ chức", "Hệ thống tổ chức Đảng, công tác xây dựng Đảng."]
    ],
    nho: "Chỉ đọc nghị quyết là chưa đủ, còn phải xem Đảng chỉ đạo, tổ chức thực hiện ra sao.",
    them: "Đảng không chỉ xây dựng cương lĩnh, đường lối. Vai trò của Đảng còn thể hiện qua quá trình chỉ đạo, tổ chức thực tiễn. Vì vậy học Lịch sử Đảng cần làm rõ cả thắng lợi, thành tựu, kinh nghiệm, bài học, lẫn những hạn chế, khuyết điểm mà Đảng đã chỉ rõ trong quá trình lãnh đạo.",
    nguon: [{ t: "sach", p: [12, 13, 14, 15], m: "0.I" }, { t: "slide2", p: [5, 6, 7, 8, 9] }]
  }]
},
{
  so: 3, nhan: "chức năng", meo: "Chức năng có 3, còn nhiệm vụ có 4.",
  bo: [{
    id: "chuc-nang", canh: "b1c4", ten: "Ba chức năng: học để làm gì",
    y: [
      ["Nhận thức", "Hiểu đầy đủ, khách quan, có hệ thống về lịch sử lãnh đạo của Đảng."],
      ["Giáo dục", "Bồi đắp tinh thần yêu nước, ý chí tự lực, tự cường và lý tưởng cách mạng."],
      ["Dự báo và phê phán", "Từ quá khứ rút kinh nghiệm để dự báo; phê phán những biểu hiện tiêu cực, lạc hậu."]
    ],
    nho: "Dự báo và phê phán là một chức năng, không phải hai.",
    sang: [4, "nhiem-vu", "Xem bốn nhiệm vụ"]
  }]
},
{
  so: 2, nhan: "phương pháp", meo: "Một cách để kể lại, một cách để tìm quy luật.",
  bo: [{
    id: "phuong-phap", canh: "b1c5", ten: "Hai phương pháp chủ yếu",
    y: [
      ["Phương pháp lịch sử", "Tái hiện sự việc như đã diễn ra: có trước có sau, đủ thời gian, tên đất, tên người."],
      ["Phương pháp logic", "Loại bỏ yếu tố ngẫu nhiên để thấy bản chất, tính tất yếu, quy luật."]
    ],
    nho: "Nền tảng phương pháp luận: chủ nghĩa duy vật biện chứng và chủ nghĩa duy vật lịch sử."
  }]
},
{
  so: 1, nhan: "ý gốc", meo: "Hết đếm ngược. Giờ thì sang các chặng được rồi.",
  bo: [{
    id: "y-goc", canh: "b1c1", ten: "Một phần của lịch sử dân tộc", kieu: "long",
    y: [
      ["Lịch sử dân tộc", "Mọi lĩnh vực, cả trước và sau khi có Đảng."],
      ["Lịch sử Đảng", "Những sự kiện gắn trực tiếp với sự lãnh đạo của Đảng."]
    ],
    nho: "Đối tượng nghiên cứu: sự ra đời, phát triển và các hoạt động lãnh đạo của Đảng qua các thời kỳ lịch sử.",
    sang: [4, "noi-dung", "Xem bốn nội dung nghiên cứu"]
  }]
}
];
