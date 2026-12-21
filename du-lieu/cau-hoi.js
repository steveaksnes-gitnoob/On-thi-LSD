// Câu hỏi. "dung" là vị trí đáp án đúng (0 = A, 1 = B, 2 = C, 3 = D).
// sai: giải thích từng đáp án sai, theo vị trí. Không sửa lời câu hỏi gốc.
window.LSD = window.LSD || {};

LSD.cauHoi = [
{
  id: "q01", bai: 2, canh: "b2c2", nhan: ["decuong"], goc: [{ t: "decuong", cau: 5 }], nhanDapAn: "dapAnAI",
  cau: "Thực dân Pháp chia Việt Nam thành ba kỳ với các chế độ cai trị khác nhau chủ yếu nhằm mục đích gì?",
  lc: ["Mở rộng quyền lực đối nội và đối ngoại của triều Nguyễn.", "Thống nhất bộ máy quản lý trên toàn lãnh thổ Việt Nam.", "Trao quyền tự trị cho chính quyền ở từng kỳ.", "Phá vỡ khối đoàn kết dân tộc Việt Nam."],
  dung: 3,
  viSao: "Mỗi kỳ một chế độ cai trị riêng để người Việt bị chia cắt, khó đoàn kết chống lại. Sách nêu đúng mục đích này.",
  sai: {
    0: "Ngược lại. Pháp tước bỏ quyền đối nội và đối ngoại của triều Nguyễn.",
    1: "Dễ nhầm vì cả ba kỳ đều do Pháp cai trị. Nhưng mỗi kỳ một chế độ riêng thì là chia ra, không phải thống nhất.",
    2: "Dễ nhầm vì mỗi kỳ có chế độ riêng. Nhưng quyền nằm trong tay Pháp, không phải quyền tự trị của từng kỳ."
  },
  nguon: [{ t: "sach", p: [32], m: "I.1.2", q: "thực hiện ở mỗi kỳ một chế độ cai trị riêng nhằm phá vỡ khối đoàn kết dân tộc" }]
},
{
  id: "q02", bai: 2, canh: "b2c3", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [97], cau: 29 }], nhanDapAn: "dapAnAI",
  cau: "Dưới sự cai trị của thực dân Pháp, mâu thuẫn gay gắt nhất trong xã hội Việt Nam là mâu thuẫn nào?",
  lc: ["Mâu thuẫn giữa địa chủ và nông dân", "Mâu thuẫn giữa tư sản và vô sản", "Mâu thuẫn giữa dân tộc Việt Nam với thực dân Pháp xâm lược", "Mâu thuẫn giữa nhân dân với thực dân Pháp và phong kiến"],
  dung: 2,
  viSao: "Sách nêu hai mâu thuẫn cơ bản, trong đó chủ yếu nhất là mâu thuẫn giữa dân tộc Việt Nam với thực dân Pháp.",
  sai: {
    0: "Đây cũng là một trong hai mâu thuẫn cơ bản, nên rất dễ chọn. Nó đúng nếu câu hỏi là nêu một mâu thuẫn cơ bản, nhưng không phải mâu thuẫn chủ yếu nhất.",
    1: "Mâu thuẫn này có ở các nước tư bản chủ nghĩa. Sách không xếp nó vào hai mâu thuẫn cơ bản của Việt Nam.",
    3: "Câu này gộp hai mâu thuẫn làm một. Sách tách riêng: với địa chủ phong kiến là một, với thực dân Pháp là một."
  },
  nguon: [{ t: "sach", p: [33], m: "I.1.2", q: "mâu thuẫn chủ yếu nhất là mâu thuẫn giữa dân tộc Việt Nam với thực dân Pháp xâm lược" }, { t: "sach", p: [30], m: "I.1.1" }]
},
{
  id: "q03", giuThuTu: true, bai: 3, canh: "b3c3", nhan: ["lop"], goc: [{ t: "lop", lan: "II", cau: 1 }], nhanDapAn: "dapAnLop",
  cau: "Nguyễn Ái Quốc chủ yếu chuẩn bị điều kiện tư tưởng, chính trị và tổ chức thành lập Đảng trong giai đoạn nào?",
  lc: ["1911 - 1920.", "1919 - 1925.", "1920 - 1930.", "1925 - 1935."],
  dung: 2,
  viSao: "Năm 1920 Người tìm thấy con đường giải phóng dân tộc, từ đó bắt đầu chuẩn bị, đến đầu năm 1930 thì Đảng thành lập. Sách cũng gọi 1920-1930 là quá trình ra đời của Đảng.",
  sai: {
    0: "Đây là thời gian đi tìm đường cứu nước, kết thúc khi đọc Luận cương của Lênin (7/1920). Đúng nếu hỏi về giai đoạn tìm đường.",
    1: "Mốc đầu là năm gửi Yêu sách, mốc cuối là năm lập Hội Việt Nam Cách mạng Thanh niên. Chưa tính các lớp đào tạo tới 4/1927 và hội nghị hợp nhất.",
    3: "Năm 1925 chỉ là lúc bắt đầu phần tổ chức, còn năm 1935 thì Đảng đã ra đời được năm năm."
  },
  ghiChu: "Slide 4 (tr. 2) ghi 1911 - 1930 vì tính cả quá trình ra đi tìm đường cứu nước.",
  nguon: [{ t: "sach", p: [30], m: "A", q: "quá trình ra đời của Đảng Cộng sản Việt Nam (1920-1930)" }, { t: "sach", p: [34, 35, 36, 37], m: "I.2" }, { t: "slide4", p: [2] }]
},
{
  id: "q04", bai: 3, canh: "b3c2", nhan: ["lop", "decuong"], goc: [{ t: "lop", lan: "II", cau: 2 }, { t: "decuong", cau: 29 }], nhanDapAn: "dapAnLop",
  cau: "Việc Nguyễn Ái Quốc đọc Luận cương của Lênin (7/1920) có ý nghĩa gì đối với quá trình tìm đường cứu nước?",
  lc: ["Giúp Người nhận thức rõ vai trò của phong trào cách mạng thế giới, từ đó xác định nhiệm vụ tham gia các tổ chức cộng sản quốc tế.", "Giúp Người nhận thức được yêu cầu xây dựng một chính đảng cách mạng, từ đó bắt đầu chuẩn bị về tư tưởng và tổ chức cho sự ra đời của Đảng.", "Giúp Người tìm thấy lời giải đáp về con đường giải phóng dân tộc, đánh dấu bước chuyển từ chủ nghĩa yêu nước đến với chủ nghĩa Mác - Lênin.", "Giúp Người xác định phương hướng truyền bá lý luận cách mạng vô sản, từ đó trực tiếp hình thành đường lối cách mạng Việt Nam."],
  dung: 2,
  viSao: "Câu hỏi nhắm vào chuyện tìm đường cứu nước. Trong Luận cương của Lênin, Người tìm thấy chính con đường đó, và từ chủ nghĩa yêu nước đến với chủ nghĩa Mác - Lênin.",
  sai: {
    0: "Có liên quan, vì tháng 12/1920 Người tán thành gia nhập Quốc tế III. Nhưng đó là việc diễn ra sau, không phải ý nghĩa chính của việc đọc Luận cương.",
    1: "Việc chuẩn bị thành lập Đảng có thật, nhưng diễn ra từ năm 1921 trở đi. Đây là bước tiếp theo, khi đã có con đường.",
    3: "Đường lối cách mạng được hình thành dần trong những năm chuẩn bị sau đó, không trực tiếp có ngay từ việc đọc một văn kiện."
  },
  nguon: [{ t: "sach", p: [35], m: "I.2", q: "Từ chủ nghĩa yêu nước, Nguyễn Ái Quốc đã đến với chủ nghĩa Mác - Lênin." }]
},
{
  id: "q05", bai: 3, canh: "b3c4", nhan: ["lop"], goc: [{ t: "lop", lan: "II", cau: 5 }], nhanDapAn: "dapAnLop",
  cau: "Hội Việt Nam Cách mạng Thanh niên do Nguyễn Ái Quốc thành lập năm 1925 có đặc điểm nào sau đây?",
  lc: ["Là tổ chức cách mạng tiền thân của Đảng Cộng sản Việt Nam.", "Là chính đảng cộng sản đầu tiên được thành lập tại Việt Nam.", "Là tổ chức chính trị đại diện cho giai cấp tư sản Việt Nam.", "Là tổ chức liên minh giữa các đảng cộng sản ở Đông Dương."],
  dung: 0,
  viSao: "Sách gọi Hội là tổ chức tiền thân của Đảng: chuẩn bị về tổ chức, đào tạo người, nhưng bản thân Hội chưa phải là đảng.",
  sai: {
    1: "Bẫy phổ biến nhất. Sách ghi rõ Hội chưa phải là một chính đảng cộng sản. Tổ chức cộng sản đầu tiên ở Việt Nam là chi bộ lập tháng 3/1929.",
    2: "Hội gắn với khuynh hướng vô sản và giai cấp công nhân, không đại diện cho tư sản.",
    3: "Năm 1925 ở Đông Dương chưa có đảng cộng sản nào để liên minh. Các tổ chức cộng sản ra đời năm 1929."
  },
  nguon: [{ t: "sach", p: [36], m: "I.2", q: "Hội Việt Nam Cách mạng Thanh niên (tổ chức tiền thân của Đảng Cộng sản Việt Nam)" }, { t: "sach", p: [37], m: "I.3.1" }]
},
{
  id: "q06", bai: 3, canh: "b3c4", nhan: ["lop"], goc: [{ t: "lop", lan: "II", cau: 9 }], nhanDapAn: "dapAnLop",
  cau: "Khi lập sơ đồ các hoạt động chuẩn bị thành lập Đảng của Nguyễn Ái Quốc, trình tự nào sau đây là chính xác?",
  lc: ["Hội Việt Nam Cách mạng Thanh niên → Cộng sản đoàn → huấn luyện cán bộ → Hội nghị hợp nhất.", "Cộng sản đoàn → Hội Việt Nam Cách mạng Thanh niên → huấn luyện cán bộ → Hội nghị hợp nhất.", "Cộng sản đoàn → huấn luyện cán bộ → Hội Việt Nam Cách mạng Thanh niên → Hội nghị hợp nhất.", "Cộng sản đoàn → Hội Việt Nam Cách mạng Thanh niên → Hội nghị hợp nhất → huấn luyện cán bộ."],
  dung: 1,
  viSao: "Cộng sản đoàn (2/1925) là nòng cốt để lập Hội (6/1925). Các lớp đào tạo mở từ giữa năm 1925 đến 4/1927. Hội nghị hợp nhất là đầu năm 1930.",
  sai: {
    0: "Đảo hai bước đầu. Cộng sản đoàn có trước và là nòng cốt của Hội.",
    2: "Dễ nhầm vì lớp đào tạo cũng bắt đầu giữa năm 1925. Nhưng sách kể việc lập Hội trước, rồi mới đến các lớp kéo dài tới 4/1927.",
    3: "Đào tạo cán bộ là bước chuẩn bị, phải có trước hội nghị hợp nhất năm 1930."
  },
  nguon: [{ t: "sach", p: [36], m: "I.2", q: "Tháng 6/1925, dựa trên nòng cốt là nhóm Cộng sản đoàn, Người thành lập Hội Việt Nam Cách mạng Thanh niên" }, { t: "sach", p: [37], m: "I.3.2" }]
},
{
  id: "q07", bai: 4, canh: "b4c1", nhan: ["lop", "decuong"], goc: [{ t: "lop", lan: "II", cau: 8 }, { t: "decuong", cau: 2 }], nhanDapAn: "dapAnLop",
  cau: "Vì sao đến năm 1929, Hội Việt Nam Cách mạng Thanh niên không còn đáp ứng yêu cầu lãnh đạo?",
  lc: ["Vì Hội chưa đào tạo cán bộ và chưa truyền bá chủ nghĩa Mác - Lênin.", "Vì phong trào phát triển mạnh theo khuynh hướng vô sản, đòi hỏi một chính đảng cộng sản.", "Vì Hội đã trở thành chính đảng cộng sản nhưng chưa hợp nhất với các tổ chức khác.", "Vì phong trào yêu nước chuyển sang khuynh hướng dân chủ tư sản."],
  dung: 1,
  viSao: "Phong trào lớn nhanh theo khuynh hướng vô sản, vượt quá khả năng của một tổ chức chưa phải là đảng. Vì vậy các tổ chức cộng sản ra đời.",
  sai: {
    0: "Sai thực tế. Hội đã góp phần truyền bá chủ nghĩa Mác - Lênin, và trên 10 lớp đào tạo đã được mở ở Quảng Châu.",
    2: "Hội chưa bao giờ là chính đảng cộng sản. Chuyện cần hợp nhất là của ba tổ chức cộng sản ra đời năm 1929.",
    3: "Ngược lại. Phong trào phát triển mạnh theo khuynh hướng cách mạng vô sản."
  },
  nguon: [{ t: "sach", p: [36, 37], m: "I.3.1", q: "không còn thích hợp và đủ khả năng lãnh đạo trước sự phát triển mạnh mẽ của phong trào cách mạng" }]
},
{
  id: "q08", bai: 4, canh: "b4c1", nhan: ["lop"], goc: [{ t: "lop", lan: "II", cau: 12 }], nhanDapAn: "dapAnLop",
  cau: "Tổ chức cộng sản nào ra đời từ những người tiên tiến trong Tân Việt Cách mạng Đảng tại Trung Kỳ năm 1929?",
  lc: ["Đông Dương Cộng sản Đảng.", "An Nam Cộng sản Đảng.", "Đông Dương Cộng sản Liên đoàn.", "Hội Việt Nam Cách mạng Thanh niên."],
  dung: 2,
  viSao: "Những người tiên tiến trong Tân Việt ở Trung Kỳ lập Đông Dương Cộng sản Liên đoàn vào tháng 9/1929.",
  sai: {
    0: "Tên gần giống nên dễ chọn nhầm. Tổ chức này do đại biểu các tổ chức cộng sản ở Bắc Kỳ lập, ngày 17/6/1929.",
    1: "Tổ chức này ở Nam Kỳ, lập tháng 11/1929.",
    3: "Hội ra đời từ năm 1925, dựa trên nhóm Cộng sản đoàn, và không phải là tổ chức cộng sản."
  },
  nguon: [{ t: "sach", p: [37], m: "I.3.1", q: "ở Trung Kỳ, những người tiên tiến trong tổ chức Tân Việt Cách mạng Đảng đã ra tuyên đạt thành lập Đông Dương Cộng sản Liên đoàn vào tháng 9/1929" }, { t: "sach", p: [36], m: "I.2" }]
},
{
  id: "q09", bai: 4, canh: "b4c2", nhan: ["lop"], goc: [{ t: "lop", lan: "II", cau: 15 }], nhanDapAn: "dapAnLop",
  cau: "Quá trình hợp nhất các tổ chức cộng sản hoàn thành với sự gia nhập của Đông Dương Cộng sản Liên đoàn vào thời gian nào?",
  lc: ["24/2/1930", "26/2/1930", "3/2/1930", "20/2/1930"],
  dung: 0,
  viSao: "Hội nghị kết thúc ngày 7/2/1930 nhưng chưa có Liên đoàn. Ngày 24/2/1930 Liên đoàn gia nhập, việc hợp nhất mới hoàn thành.",
  sai: {
    1: "Chỉ lệch hai ngày để thử trí nhớ. Sách không gắn ngày này với sự kiện nào trong bài.",
    2: "Bẫy mạnh nhất, vì 3/2/1930 là ngày kỷ niệm thành lập Đảng. Ngày này nằm trong thời gian họp hội nghị (6/1 - 7/2/1930), lúc Liên đoàn chưa gia nhập.",
    3: "Gần đúng tháng nhưng sai ngày. Sách không gắn ngày này với sự kiện nào trong bài."
  },
  nguon: [{ t: "sach", p: [38], m: "I.3.2", q: "Ngày 24/2/1930, quá trình hợp nhất các tổ chức cộng sản thành một chính đảng duy nhất được hoàn thành" }, { t: "sach", p: [37], m: "I.3.2" }, { t: "sach", p: [180], q: "kỷ niệm 70 năm thành lập Đảng (3/2/1930 - 3/2/2000)" }]
},
{
  id: "q10", bai: 4, canh: "b4c3", nhan: ["lop"], goc: [{ t: "lop", lan: "II", cau: 18 }, { t: "lop", lan: "III", cau: 2 }], nhanDapAn: "dapAnLop",
  cau: "Hai văn kiện nào hợp thành Cương lĩnh chính trị đầu tiên của Đảng Cộng sản Việt Nam (2/1930)?",
  lc: ["Chánh cương vắn tắt và Điều lệ vắn tắt.", "Sách lược vắn tắt và Chương trình tóm tắt.", "Chánh cương vắn tắt và Sách lược vắn tắt.", "Chánh cương vắn tắt và Chương trình tóm tắt."],
  dung: 2,
  viSao: "Chánh cương vắn tắt và Sách lược vắn tắt phản ánh những vấn đề cơ bản về chiến lược, sách lược, nên là Cương lĩnh chính trị đầu tiên.",
  sai: {
    0: "Đúng một nửa. Điều lệ vắn tắt cũng được hội nghị thông qua (slide 5, tr. 6) nhưng không nằm trong hai văn kiện hợp thành Cương lĩnh.",
    1: "Đúng một nửa. Chương trình tóm tắt cũng được hội nghị thông qua nhưng không thuộc Cương lĩnh.",
    3: "Đúng một nửa, thiếu Sách lược vắn tắt."
  },
  nguon: [{ t: "sach", p: [38], m: "I.3.3", q: "Chánh cương vắn tắt và Sách lược vắn tắt được thông qua tại Hội nghị thành lập Đảng" }, { t: "slide5", p: [6] }]
},
{
  id: "q11", bai: 4, canh: "b4c3", nhan: ["lop"], goc: [{ t: "lop", lan: "II", cau: 19 }, { t: "lop", lan: "III", cau: 24 }], nhanDapAn: "dapAnLop",
  cau: "Cương lĩnh chính trị đầu tiên của Đảng (tháng 2/1930) xác định mục tiêu chiến lược của cách mạng Việt Nam là gì?",
  lc: ["Làm cách mạng dân tộc dân chủ để tiến tới xây dựng chế độ tư bản chủ nghĩa.", "Làm cách mạng giải phóng dân tộc để thiết lập chế độ quân chủ lập hiến.", "Làm cách mạng dân chủ tư sản để thiết lập chính quyền của giai cấp tư sản.", "Làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản."],
  dung: 3,
  viSao: "Đây là câu nguyên văn trong Cương lĩnh. Sách gọi nó là tư tưởng cốt lõi của Cương lĩnh.",
  sai: {
    0: "Vế đầu nghe hợp lý vì Cương lĩnh có cả nhiệm vụ dân tộc và dân chủ. Nhưng đích đến là xã hội cộng sản, không phải chế độ tư bản.",
    1: "Giải phóng dân tộc là nhiệm vụ hàng đầu, nên vế đầu dễ đánh lừa. Nhưng Cương lĩnh muốn dựng chính phủ công nông binh, không phải chế độ có vua.",
    2: "Dễ nhầm vì có chữ tư sản. Tư sản dân quyền chỉ giai đoạn cách mạng, không có nghĩa là giai cấp tư sản nắm chính quyền."
  },
  nguon: [{ t: "sach", p: [38], m: "I.3.3", q: "làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản" }, { t: "sach", p: [39], m: "I.3.3" }]
},
{
  id: "q12", bai: 4, canh: "b4c4", nhan: ["lop"], goc: [{ t: "lop", lan: "III", cau: 9 }], nhanDapAn: "dapAnLop",
  cau: "Cương lĩnh chính trị đầu tiên (2/1930) xác định sách lược nào đối với tiểu tư sản, trí thức và tư bản An Nam?",
  lc: ["Tập hợp tư bản An Nam vào lực lượng lãnh đạo, còn tiểu tư sản và trí thức đứng trung lập.", "Giữ trung lập tiểu tư sản, trí thức; tập hợp mọi bộ phận tư bản An Nam vào khối công nông.", "Liên lạc tiểu tư sản, trí thức; đánh đổ cả tư bản An Nam chưa rõ mặt phản cách mạng.", "Liên lạc tiểu tư sản, trí thức; lợi dụng, trung lập tư bản An Nam chưa rõ mặt phản cách mạng."],
  dung: 3,
  viSao: "Tiểu tư sản, trí thức là bạn cần kéo về. Tư bản An Nam chưa rõ mặt phản cách mạng thì lợi dụng, rồi làm cho trung lập.",
  sai: {
    0: "Sai cả hai vế. Lãnh đạo là giai cấp công nhân; tiểu tư sản, trí thức thì phải hết sức liên lạc.",
    1: "Đảo vai hai nhóm. Nhóm cần trung lập là tư bản An Nam chưa rõ mặt phản cách mạng, không phải tiểu tư sản.",
    2: "Đúng vế đầu nên dễ chọn. Chỉ bộ phận đã ra mặt phản cách mạng mới phải đánh đổ."
  },
  nguon: [{ t: "sach", p: [39], m: "I.3.3", q: "tư bản An Nam mà chưa rõ mặt phản cách mạng thì phải lợi dụng, ít lâu mới làm cho họ đứng trung lập" }]
},
{
  id: "q13", bai: 5, canh: "b5c2", nhan: ["lop"], goc: [{ t: "lop", lan: "III", cau: 23 }], nhanDapAn: "dapAnLop",
  cau: "Trong phong trào cách mạng 1930 - 1931, hình thức chính quyền cách mạng nào đã xuất hiện ở Nghệ An và Hà Tĩnh?",
  lc: ["Chính quyền công nông binh.", "Chính quyền dân chủ nhân dân.", "Chính quyền cách mạng lâm thời.", "Chính quyền Xô viết."],
  dung: 3,
  viSao: "Khi chính quyền thực dân ở nhiều xã tan rã, nông hội ở thôn, xã đứng ra quản lý dưới hình thức ủy ban tự quản theo kiểu Xô viết.",
  sai: {
    0: "Dễ nhầm nhất. Chính phủ công nông binh là điều Cương lĩnh đặt ra để hướng tới, không phải tên hình thức chính quyền xuất hiện ở Nghệ Tĩnh.",
    1: "Sách dùng cụm này khi nói về xây dựng chính quyền sau Cách mạng Tháng Tám năm 1945, không phải giai đoạn 1930-1931.",
    2: "Dễ lẫn với Chính phủ Cách mạng lâm thời do Hồ Chí Minh làm Chủ tịch, ra đời năm 1945."
  },
  nguon: [{ t: "sach", p: [42], m: "II.1.1", q: "dưới hình thức các ủy ban tự quản theo kiểu Xô viết" }, { t: "sach", p: [38], m: "I.3.3" }, { t: "sach", p: [84], q: "Chính phủ Cách mạng lâm thời do Hồ Chí Minh làm Chủ tịch" }, { t: "sach", p: [107] }]
},
{
  id: "q14", bai: 5, canh: "b5c5", nhan: ["lop"], goc: [{ t: "lop", lan: "III", cau: 13 }], nhanDapAn: "dapAnLop",
  cau: "Luận cương chính trị tháng 10/1930 có hạn chế cơ bản nào về nhiệm vụ và lực lượng cách mạng?",
  lc: ["Xác định đúng mâu thuẫn dân tộc nhưng chưa làm rõ quan hệ giữa chống đế quốc và chống phong kiến.", "Ưu tiên giải phóng dân tộc nhưng chưa đánh giá đúng vai trò của công nhân, nông dân.", "Chưa xác định mâu thuẫn dân tộc là chủ yếu; nặng về đấu tranh giai cấp và hạn chế tập hợp lực lượng.", "Đề cao chống đế quốc nhưng chưa nhận thức đầy đủ nhiệm vụ cách mạng ruộng đất."],
  dung: 2,
  viSao: "Không thấy mâu thuẫn dân tộc là chủ yếu nên Luận cương nặng về đấu tranh giai cấp và ruộng đất, từ đó không đề ra được liên minh rộng rãi.",
  sai: {
    0: "Ngược cả hai vế. Luận cương không nêu ra được mâu thuẫn dân tộc là chủ yếu, nhưng lại nói rõ hai mặt chống đế quốc và chống phong kiến có liên lạc mật thiết với nhau.",
    1: "Ngược cả hai vế. Luận cương không đặt giải phóng dân tộc lên hàng đầu, còn công nhân và nông dân được coi là hai động lực chính.",
    3: "Ngược lại. Luận cương coi ruộng đất là cái cốt của cách mạng tư sản dân quyền."
  },
  nguon: [{ t: "sach", p: [45, 46], m: "II.1.2", q: "không đặt nhiệm vụ giải phóng dân tộc lên hàng đầu mà nặng về đấu tranh giai cấp và cách mạng ruộng đất" }, { t: "sach", p: [44], m: "II.1.2" }]
},
{
  id: "q15", bai: 5, canh: "b5c5", nhan: ["lop", "decuong"], goc: [{ t: "lop", lan: "III", cau: 21 }, { t: "decuong", cau: 7 }], nhanDapAn: "dapAnLop",
  cau: "Đối chiếu Cương lĩnh (2/1930) và Luận cương (10/1930) về tư sản dân tộc, kết luận nào đúng?",
  lc: ["Cương lĩnh kéo tư bản An Nam chưa phản cách mạng vào hàng ngũ công nông; Luận cương đánh giá thấp tư sản dân tộc.", "Cương lĩnh làm trung lập cả tư bản An Nam đã phản cách mạng; Luận cương phủ nhận mặt tích cực của tư sản dân tộc.", "Cương lĩnh chủ trương trung lập tư bản An Nam chưa phản cách mạng; Luận cương tiếp tục sách lược này.", "Cương lĩnh lợi dụng, trung lập tư bản An Nam chưa rõ mặt phản cách mạng; Luận cương phủ nhận mặt tích cực của tư sản dân tộc."],
  dung: 3,
  viSao: "Cả hai vế đều khớp sách. Cương lĩnh tìm cách lợi dụng, trung lập; Luận cương phủ nhận mặt tích cực của tư sản dân tộc.",
  sai: {
    0: "Vế Luận cương gần đúng nên dễ lừa. Nhưng Cương lĩnh chỉ muốn trung lập tư bản An Nam. Kéo về phe vô sản là với tiểu tư sản, trí thức, trung nông.",
    1: "Vế Luận cương đúng. Vế Cương lĩnh sai ở chữ đã: bộ phận đã ra mặt phản cách mạng thì phải đánh đổ.",
    2: "Vế Cương lĩnh đúng. Nhưng Luận cương không tiếp tục sách lược này."
  },
  nguon: [{ t: "sach", p: [39], m: "I.3.3", q: "Bộ phận nào đã ra mặt phản cách mạng (Đảng Lập hiến, v.v.) thì phải đánh đổ" }, { t: "sach", p: [46], m: "II.1.2", q: "phủ nhận mặt tích cực của tư sản dân tộc" }]
},
{
  id: "q16", bai: 5, canh: "b5c5", nhan: ["ai"], goc: [], nhanDapAn: "dapAnAI",
  cau: "Điểm nào có ở cả Cương lĩnh chính trị đầu tiên và Luận cương chính trị tháng 10/1930?",
  lc: ["Đặt nhiệm vụ giải phóng dân tộc lên hàng đầu.", "Khẳng định Đảng là đội tiên phong của giai cấp vô sản.", "Coi vấn đề ruộng đất là cái cốt của cách mạng tư sản dân quyền.", "Chủ trương hết sức liên lạc với tiểu tư sản, trí thức, trung nông."],
  dung: 1,
  viSao: "Cả hai văn kiện đều coi Đảng là đội tiên phong của giai cấp vô sản, giữ vai trò lãnh đạo. Đây là một trong các điểm giống nhau.",
  sai: {
    0: "Chỉ có ở Cương lĩnh. Không đặt nhiệm vụ này lên hàng đầu chính là hạn chế của Luận cương.",
    2: "Chỉ có ở Luận cương. Cương lĩnh cũng nói tới thổ địa cách mạng nhưng đặt chống đế quốc lên hàng đầu.",
    3: "Chỉ có ở Cương lĩnh. Luận cương đánh giá không đúng vai trò cách mạng của tiểu tư sản."
  },
  nguon: [{ t: "sach", p: [39], m: "I.3.3", q: "Đảng là đội tiên phong của đạo quân vô sản" }, { t: "sach", p: [45], m: "II.1.2", q: "Đảng là đội tiền phong của vô sản giai cấp" }, { t: "sach", p: [38, 44, 46] }]
},
{
  id: "q17", bai: 4, canh: "b4c5", nhan: ["lop"], goc: [{ t: "lop", lan: "II", cau: 17 }], nhanDapAn: "dapAnLop",
  cau: "Một sinh viên cho rằng sự ra đời của Đảng Cộng sản Việt Nam năm 1930 chỉ là kết quả phát triển của phong trào công nhân. Nhận định nào sau đây điều chỉnh chính xác cách giải thích đó?",
  lc: ["Phong trào công nhân giữ vai trò hình thành Đảng; phong trào yêu nước tham gia cách mạng sau khi Đảng ra đời.", "Sự ra đời của Đảng là kết quả kết hợp chủ nghĩa Mác - Lênin với phong trào công nhân và phong trào yêu nước Việt Nam.", "Phong trào yêu nước giữ vai trò hình thành Đảng; chủ nghĩa Mác - Lênin được tiếp nhận sau khi Đảng ra đời.", "Phong trào công nhân và phong trào yêu nước tạo nên Đảng; chủ nghĩa Mác - Lênin góp phần phát triển tổ chức sau khi Đảng ra đời."],
  dung: 1,
  viSao: "Đảng ra đời từ ba yếu tố kết hợp với nhau: chủ nghĩa Mác - Lênin, phong trào công nhân và phong trào yêu nước. Thiếu một yếu tố là chưa đủ.",
  sai: {
    0: "Phong trào yêu nước có trước Đảng và là một trong ba yếu tố tạo nên Đảng, không phải đến sau.",
    2: "Bỏ mất phong trào công nhân. Chủ nghĩa Mác - Lênin cũng được truyền bá vào Việt Nam trước khi Đảng ra đời.",
    3: "Có đủ ba yếu tố nên dễ chọn. Nhưng chủ nghĩa Mác - Lênin kết hợp ngay từ đầu để tạo nên Đảng, không phải chỉ góp phần về sau."
  },
  ghiChu: "Ảnh chụp câu này bị cắt mất cuối một lựa chọn sai. Đoạn cuối (phát triển tổ chức sau khi Đảng ra đời) do AI bổ sung.",
  nguon: [{ t: "sach", p: [40], m: "I.4", q: "Chủ nghĩa Mác - Lênin kết hợp với phong trào công nhân và phong trào yêu nước đã dẫn tới việc thành lập Đảng Cộng sản Đông Dương vào đầu năm 1930." }, { t: "sach", p: [34, 36] }]
},
{
  id: "q18", giuThuTu: true, bai: 4, canh: "b4c2", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [94], cau: 11 }], nhanDapAn: "dapAnAI",
  cau: "Có bao nhiêu tổ chức cộng sản tham gia hợp nhất tại Hội nghị thành lập Đảng diễn ra từ 06/01 đến 07/02 năm 1930?",
  lc: ["1", "2", "3", "4"],
  dung: 1,
  viSao: "Dự hội nghị có đại biểu của Đông Dương Cộng sản Đảng và An Nam Cộng sản Đảng, tức là hai. Đông Dương Cộng sản Liên đoàn gia nhập sau, ngày 24/2/1930.",
  sai: {
    0: "Hợp nhất thì phải có từ hai tổ chức trở lên. Số một là kết quả: một đảng duy nhất.",
    2: "Bẫy chính. Ba là tổng số tổ chức ra đời năm 1929 và là số tổ chức về chung một đảng khi hoàn thành hợp nhất, không phải số dự hội nghị.",
    3: "Sách chỉ nêu ba tổ chức cộng sản, không có tổ chức thứ tư."
  },
  ghiChu: "Sách (PDF 39) viết hội nghị đã quy tụ ba tổ chức cộng sản. Câu đó nói về kết quả của cả quá trình hợp nhất.",
  nguon: [{ t: "sach", p: [37], m: "I.3.2", q: "Nguyễn Thiệu và Châu Văn Liêm (đại biểu của An Nam Cộng sản Đảng)" }, { t: "sach", p: [38], m: "I.3.2", q: "được hoàn thành với sự gia nhập của Đông Dương Cộng sản Liên đoàn" }, { t: "sach", p: [39, 40], m: "I.4" }]
},
{
  id: "q19", bai: 3, canh: "b3c2", nhan: ["lop", "decuong"], goc: [{ t: "lop", lan: "II", cau: 3 }, { t: "decuong", cau: 11 }], nhanDapAn: "dapAnLop",
  cau: "Tháng 12/1920, Nguyễn Ái Quốc bỏ phiếu tán thành gia nhập tổ chức nào?",
  lc: ["Quốc tế I", "Quốc tế Công đoàn đỏ", "Quốc tế II", "Quốc tế III"],
  dung: 3,
  viSao: "Quốc tế III chính là Quốc tế Cộng sản, thành lập tháng 3/1919. Người tán thành gia nhập sau khi tìm thấy con đường cứu nước trong Luận cương của Lênin.",
  sai: {
    0: "Chỉ khác số thứ tự nên dễ nhìn nhầm. Sách không nhắc tổ chức này khi kể về hoạt động của Nguyễn Ái Quốc.",
    1: "Tên có chữ đỏ nên nghe hợp với phong trào cộng sản, nhưng sách không nhắc tổ chức này ở sự kiện tháng 12/1920.",
    2: "Bẫy chính, vì chỉ lệch một số. Tổ chức lãnh đạo phong trào cách mạng thế giới do Lênin đứng đầu là Quốc tế III."
  },
  nguon: [{ t: "sach", p: [35], m: "I.2", q: "Tháng 12/1920, Nguyễn Ái Quốc bỏ phiếu tán thành gia nhập Quốc tế III." }, { t: "sach", p: [31], m: "I.1.1" }]
},
{
  id: "q20", bai: 3, canh: "b3c3", nhan: ["lop", "decuong"], goc: [{ t: "lop", lan: "II", cau: 4 }, { t: "decuong", cau: 14 }], nhanDapAn: "dapAnLop",
  cau: "Năm 1921, Nguyễn Ái Quốc tham gia thành lập tổ chức nào tại Pháp?",
  lc: ["Hội Liên hiệp thuộc địa.", "Hội Việt Nam Cách mạng Thanh niên.", "Đông Dương Cộng sản Đảng.", "Đông Dương Cộng sản Liên đoàn."],
  dung: 0,
  viSao: "Giữa năm 1921, Người tham gia thành lập Hội Liên hiệp thuộc địa, cùng với báo Le Paria (Người cùng khổ). Đây là bước chuẩn bị về tư tưởng.",
  sai: {
    1: "Cũng do Nguyễn Ái Quốc lập nên dễ lẫn. Nhưng Hội này ra đời tháng 6/1925, sau khi lập nhóm Cộng sản đoàn.",
    2: "Ra đời ngày 17/6/1929, do đại biểu các tổ chức cộng sản ở Bắc Kỳ lập.",
    3: "Ra đời tháng 9/1929 ở Trung Kỳ, từ những người tiên tiến trong Tân Việt Cách mạng Đảng."
  },
  nguon: [{ t: "sach", p: [35], m: "I.2", q: "Giữa năm 1921, Nguyễn Ái Quốc tham gia thành lập Hội Liên hiệp thuộc địa, báo Le Paria (Người cùng khổ)" }, { t: "sach", p: [36], m: "I.2" }, { t: "sach", p: [37], m: "I.3.1" }]
},
{
  id: "q21", bai: 3, canh: "b3c4", nhan: ["lop"], goc: [{ t: "lop", lan: "II", cau: 6 }], nhanDapAn: "dapAnLop",
  cau: "Tờ báo nào được sáng lập làm cơ quan ngôn luận của Hội Việt Nam Cách mạng Thanh niên?",
  lc: ["Thanh niên", "Báo Công nông", "Báo Người cùng khổ", "Báo Búa liềm"],
  dung: 0,
  viSao: "Báo trùng tên với Hội: Nguyễn Ái Quốc sáng lập báo Thanh niên làm cơ quan ngôn luận của Hội.",
  sai: {
    1: "Tên nghe hợp với phong trào công nông, nhưng sách không nhắc tờ báo này khi nói về Hội.",
    2: "Bẫy chính, vì cũng gắn với Nguyễn Ái Quốc. Nhưng báo này (Le Paria) đi cùng Hội Liên hiệp thuộc địa, năm 1921.",
    3: "Búa liềm gợi đến Đảng Cộng sản. Hội Việt Nam Cách mạng Thanh niên thì chưa phải là một chính đảng cộng sản."
  },
  nguon: [{ t: "sach", p: [36], m: "I.2", q: "sáng lập tờ báo Thanh niên làm cơ quan ngôn luận của Hội" }, { t: "sach", p: [35], m: "I.2" }]
},
{
  id: "q22", bai: 3, canh: "b3c4", nhan: ["lop"], goc: [{ t: "lop", lan: "II", cau: 7 }], nhanDapAn: "dapAnLop",
  cau: "Tác phẩm nào được xuất bản năm 1927 từ các bài giảng của Nguyễn Ái Quốc ở Quảng Châu - Trung Quốc?",
  lc: ["Nhật ký trong tù.", "Đường cách mệnh.", "Bản án chế độ thực dân Pháp.", "Kháng chiến nhất định thắng lợi."],
  dung: 1,
  viSao: "Các bài giảng ở lớp đào tạo cán bộ tại Quảng Châu được tập hợp thành Đường cách mệnh, cuốn sách chính trị đầu tiên của cách mạng Việt Nam.",
  sai: {
    0: "Sách không nhắc tác phẩm này ở phần chuẩn bị thành lập Đảng. Câu hỏi nói rõ là sách làm từ các bài giảng.",
    2: "Dễ nhầm vì tên này hay đi cùng Nguyễn Ái Quốc. Nhưng cuốn tập hợp các bài giảng ở Quảng Châu là Đường cách mệnh.",
    3: "Tác phẩm này của Trường Chinh, tháng 8/1947, thuộc thời kháng chiến chống Pháp."
  },
  nguon: [{ t: "sach", p: [36], m: "I.2", q: "tập hợp và xuất bản thành tác phẩm Đường cách mệnh - cuốn sách chính trị đầu tiên của cách mạng Việt Nam" }, { t: "sach", p: [114] }]
},
{
  id: "q23", bai: 4, canh: "b4c1", nhan: ["lop", "decuong"], goc: [{ t: "lop", lan: "II", cau: 10 }, { t: "decuong", cau: 21 }], nhanDapAn: "dapAnLop",
  cau: "Đông Dương Cộng sản Đảng được thành lập ngày 17/6/1929 bởi lực lượng nào?",
  lc: ["Đại biểu của các tổ chức cộng sản ở Bắc Kỳ.", "Đại biểu của các tổ chức cộng sản ở Trung Kỳ.", "Đại biểu của các tổ chức cộng sản ở Nam Kỳ.", "Đại biểu của các tổ chức cộng sản trên cả ba kỳ."],
  dung: 0,
  viSao: "Đây là tổ chức ra đời sớm nhất trong ba tổ chức cộng sản, do đại biểu ở Bắc Kỳ lập.",
  sai: {
    1: "Trung Kỳ là nơi ra đời Đông Dương Cộng sản Liên đoàn, tháng 9/1929.",
    2: "Nam Kỳ là nơi ra đời An Nam Cộng sản Đảng, tháng 11/1929.",
    3: "Tên có chữ Đông Dương nên dễ tưởng là của cả ba kỳ. Phải tới đầu năm 1930 mới có một đảng chung."
  },
  nguon: [{ t: "sach", p: [37], m: "I.3.1", q: "Ngày 17/6/1929, đại biểu của các tổ chức cộng sản ở Bắc Kỳ thành lập Đông Dương Cộng sản Đảng." }, { t: "sach", p: [38], m: "I.3.2" }]
},
{
  id: "q24", bai: 4, canh: "b4c1", nhan: ["lop", "decuong"], goc: [{ t: "lop", lan: "II", cau: 11 }, { t: "decuong", cau: 23 }], nhanDapAn: "dapAnLop",
  cau: "An Nam Cộng sản Đảng được thành lập năm 1929 trên cơ sở các chi bộ cộng sản ở khu vực nào?",
  lc: ["Nam Kỳ.", "Trung Kỳ.", "Cả ba kỳ.", "Bắc Kỳ."],
  dung: 0,
  viSao: "An Nam Cộng sản Đảng ra đời tháng 11/1929 trên cơ sở các chi bộ cộng sản ở Nam Kỳ.",
  sai: {
    1: "An Nam dễ bị lẫn với Trung Kỳ. Tổ chức ở Trung Kỳ là Đông Dương Cộng sản Liên đoàn, tháng 9/1929.",
    2: "Năm 1929 chưa có tổ chức cộng sản nào thống nhất cả ba kỳ. Đó chính là lý do phải hợp nhất.",
    3: "Tổ chức ở Bắc Kỳ là Đông Dương Cộng sản Đảng, ngày 17/6/1929."
  },
  nguon: [{ t: "sach", p: [37], m: "I.3.1", q: "tháng 11/1929, An Nam Cộng sản Đảng được thành lập trên cơ sở các chi bộ cộng sản ở Nam Kỳ" }]
},
{
  id: "q25", bai: 4, canh: "b4c1", nhan: ["lop"], goc: [{ t: "lop", lan: "II", cau: 13 }], nhanDapAn: "dapAnLop",
  cau: "Ba tổ chức cộng sản ra đời năm 1929 có điểm chung nào về mục tiêu đấu tranh?",
  lc: ["Chống đế quốc, chống phong kiến theo một Cương lĩnh đã được thống nhất.", "Chống đế quốc, chống phong kiến dưới sự lãnh đạo của một cơ quan chung.", "Đều giương cao ngọn cờ chống đế quốc và chống phong kiến ở Việt Nam.", "Chống đế quốc, chống phong kiến theo kế hoạch hành động chung cả nước."],
  dung: 2,
  viSao: "Chung mục tiêu nhưng chưa chung tổ chức. Cả ba đều chống đế quốc, chống phong kiến, song lực lượng phân tán và thiếu thống nhất.",
  sai: {
    0: "Vế đầu đúng nên dễ chọn. Nhưng Cương lĩnh chung phải tới đầu năm 1930 mới được thông qua.",
    1: "Lúc đó chưa có cơ quan lãnh đạo chung. Sách ghi rõ là thiếu thống nhất về tổ chức trên cả nước.",
    3: "Không có kế hoạch chung. Ba tổ chức hoạt động riêng, gây phân tán lực lượng."
  },
  nguon: [{ t: "sach", p: [37], m: "I.3.1", q: "Các tổ chức này đều giương cao ngọn cờ chống đế quốc, chống phong kiến ở Việt Nam" }, { t: "sach", p: [38], m: "I.3.3" }]
},
{
  id: "q26", bai: 4, canh: "b4c2", nhan: ["lop", "decuong"], goc: [{ t: "lop", lan: "II", cau: 14 }, { t: "lop", lan: "III", cau: 4 }, { t: "decuong", cau: 16 }], nhanDapAn: "dapAnLop",
  cau: "Hội nghị thành lập Đảng Cộng sản Việt Nam do ai chủ trì?",
  lc: ["Nguyễn Ái Quốc", "Lê Hồng Phong", "Trần Phú", "Hà Huy Tập"],
  dung: 0,
  viSao: "Nguyễn Ái Quốc đến Hồng Kông triệu tập và chủ trì hội nghị hợp nhất, với tư cách đại biểu của Quốc tế Cộng sản.",
  sai: {
    1: "Lê Hồng Phong gắn với giai đoạn khôi phục Đảng, làm Tổng Bí thư tại Đại hội I (3/1935).",
    2: "Trần Phú chủ trì một hội nghị khác: Hội nghị Trung ương lần thứ nhất, 10/1930, cũng ở Hồng Kông nên dễ nhầm.",
    3: "Hà Huy Tập được nhắc ở giai đoạn sau, là người viết Sơ thảo lịch sử phong trào cộng sản Đông Dương (3/1933)."
  },
  nguon: [{ t: "sach", p: [38], m: "I.3.2", q: "Hội nghị thành lập Đảng Cộng sản Việt Nam dưới sự chủ trì của lãnh tụ Nguyễn Ái Quốc có giá trị như một Đại hội Đảng." }, { t: "sach", p: [37], m: "I.3.2" }, { t: "sach", p: [44], m: "II.1.2" }, { t: "sach", p: [48, 49], m: "II.1.3" }]
},
{
  id: "q27", bai: 4, canh: "b4c5", nhan: ["lop", "decuong"], goc: [{ t: "lop", lan: "II", cau: 16 }, { t: "lop", lan: "III", cau: 8 }, { t: "decuong", cau: 13 }], nhanDapAn: "dapAnLop",
  cau: "Việc hợp nhất các tổ chức cộng sản đầu năm 1930 tạo ra bước chuyển biến nào?",
  lc: ["Hình thành liên minh cộng sản nhưng vẫn duy trì các tổ chức lãnh đạo riêng.", "Hợp nhất các tổ chức cộng sản rồi mới xây dựng Cương lĩnh trong giai đoạn sau.", "Thành lập một đảng thống nhất về tư tưởng, chính trị, tổ chức và hành động.", "Hợp nhất thành một đảng và chuyển ưu tiên từ giải phóng dân tộc sang đấu tranh giai cấp."],
  dung: 2,
  viSao: "Ba tổ chức quy về một đảng duy nhất, theo một đường lối chính trị, nên thống nhất cả tư tưởng, chính trị, tổ chức và hành động.",
  sai: {
    0: "Đây là một đảng cộng sản duy nhất, không phải liên minh của nhiều tổ chức.",
    1: "Cương lĩnh được thông qua ngay tại Hội nghị thành lập Đảng, không phải để giai đoạn sau.",
    3: "Vế đầu đúng. Vế sau sai: Cương lĩnh đặt chống đế quốc, giành độc lập dân tộc lên hàng đầu. Nặng về đấu tranh giai cấp là hạn chế của Luận cương 10/1930."
  },
  nguon: [{ t: "sach", p: [39, 40], m: "I.4", q: "tạo nên sự thống nhất về tư tưởng, chính trị, tổ chức và hành động của phong trào cách mạng cả nước" }, { t: "sach", p: [38], m: "I.3.3" }, { t: "sach", p: [44, 46], m: "II.1.2" }]
},
{
  id: "q28", bai: 5, canh: "b5c4", nhan: ["lop"], goc: [{ t: "lop", lan: "III", cau: 18 }], nhanDapAn: "dapAnLop",
  cau: "Ai là người khởi thảo Luận cương chính trị tháng 10/1930 của Đảng Cộng sản Đông Dương?",
  lc: ["Trần Phú.", "Hà Huy Tập.", "Nguyễn Ái Quốc.", "Lê Hồng Phong."],
  dung: 0,
  viSao: "Trong bốn người, Trần Phú là người tham gia soạn thảo Luận cương và chủ trì hội nghị thảo luận văn kiện này.",
  sai: {
    1: "Hà Huy Tập viết tác phẩm khác: Sơ thảo lịch sử phong trào cộng sản Đông Dương (3/1933).",
    2: "Bẫy chính. Nguyễn Ái Quốc soạn thảo các văn kiện của Hội nghị thành lập Đảng, trong đó có Cương lĩnh (2/1930).",
    3: "Lê Hồng Phong gắn với giai đoạn khôi phục Đảng và Đại hội I (3/1935)."
  },
  ghiChu: "Sách (PDF 43, 44) viết Trần Phú tham gia vào nhóm soạn thảo Luận cương. Slide 6 (tr. 12) ghi do Trần Phú soạn thảo.",
  nguon: [{ t: "sach", p: [43, 44], m: "II.1.2" }, { t: "sach", p: [43], m: "II.1.2", q: "Trần Phú được bổ sung vào Ban Chấp hành Trung ương Đảng và tham gia vào nhóm soạn" }, { t: "sach", p: [37, 38, 39], m: "I.3.3" }, { t: "sach", p: [48, 49], m: "II.1.3" }, { t: "slide6", p: [12] }]
},
{
  id: "q29", bai: 5, canh: "b5c5", nhan: ["lop", "decuong"], goc: [{ t: "lop", lan: "III", cau: 25 }, { t: "decuong", cau: 20 }], nhanDapAn: "dapAnLop",
  cau: "Theo Luận cương chính trị tháng 10/1930, hai động lực chính của cách mạng là những giai cấp nào?",
  lc: ["Tư sản dân tộc và tiểu tư sản.", "Công nhân và nông dân.", "Công nhân và tư sản dân tộc.", "Nông dân và địa chủ vừa, nhỏ."],
  dung: 1,
  viSao: "Luận cương chỉ coi công nhân và nông dân là hai động lực chính của cách mạng tư sản dân quyền.",
  sai: {
    0: "Luận cương phủ nhận mặt tích cực của tư sản dân tộc và đánh giá không đúng vai trò của tiểu tư sản.",
    2: "Đúng một nửa. Vế sau sai, vì Luận cương không coi tư sản là lực lượng đi theo cách mạng.",
    3: "Đúng một nửa. Luận cương chưa thấy khả năng lôi kéo bộ phận địa chủ yêu nước. Trung lập trung, tiểu địa chủ là sách lược của Cương lĩnh."
  },
  nguon: [{ t: "sach", p: [44], m: "II.1.2", q: "Luận cương xác định giai cấp công nhân và nông dân là hai động lực chính của cách mạng tư sản dân quyền" }, { t: "sach", p: [45, 46], m: "II.1.2" }, { t: "sach", p: [39], m: "I.3.3" }]
},
{
  id: "q30", bai: 5, canh: "b5c8", nhan: ["lop"], goc: [{ t: "lop", lan: "III", cau: 28 }], nhanDapAn: "dapAnLop",
  cau: "Đại hội đại biểu lần thứ I của Đảng Cộng sản Đông Dương (tháng 3/1935) được tổ chức tại đâu?",
  lc: ["Quảng Châu (Trung Quốc)", "Hương Cảng (Trung Quốc)", "Ma Cao (Trung Quốc)", "Thượng Hải (Trung Quốc)"],
  dung: 2,
  viSao: "Đại hội I họp tại Ma Cao. Vì vậy Hồ Chí Minh sau này gọi là “Đại hội Ma Cao”.",
  sai: {
    0: "Quảng Châu là nơi Nguyễn Ái Quốc mở các lớp đào tạo cán bộ, từ giữa năm 1925 đến tháng 4/1927.",
    1: "Bẫy chính. Hương Cảng (Hồng Kông) là nơi họp Hội nghị thành lập Đảng và Hội nghị Trung ương lần thứ nhất, đều trong năm 1930.",
    3: "Cũng gắn với Lê Hồng Phong nên dễ lẫn. Thượng Hải là nơi họp Hội nghị Ban Chấp hành Trung ương ngày 26/7/1936, sau Đại hội I hơn một năm."
  },
  nguon: [{ t: "sach", p: [49], m: "II.1.3", q: "Đại hội đại biểu lần thứ I của Đảng diễn ra vào tháng 3/1935 tại Ma Cao (Trung Quốc)" }, { t: "sach", p: [36], m: "I.2" }, { t: "sach", p: [37], m: "I.3.2" }, { t: "sach", p: [44], m: "II.1.2" }, { t: "sach", p: [51] }]
},
{
  id: "q31", bai: 5, canh: "b5c7", nhan: ["decuong"], goc: [{ t: "decuong", cau: 24 }], nhanDapAn: "dapAnAI",
  cau: "Khi lập sơ đồ quá trình khôi phục tổ chức Đảng giai đoạn 1932 - 1935, trình tự nào sau đây là chính xác?",
  lc: ["Chương trình hành động → Ban Chỉ huy ở ngoài → Đại hội I → khôi phục các xứ ủy.", "Ban Chỉ huy ở ngoài → Chương trình hành động → khôi phục các xứ ủy → Đại hội I.", "Chương trình hành động → Ban Chỉ huy ở ngoài → khôi phục các xứ ủy → Đại hội I.", "Chương trình hành động → khôi phục các xứ ủy → Ban Chỉ huy ở ngoài → Đại hội I."],
  dung: 2,
  viSao: "Chương trình hành động (6/1932), Ban Chỉ huy ở ngoài (đầu năm 1934), các xứ ủy được lập lại (cuối năm 1934 đầu năm 1935), rồi Đại hội I (3/1935).",
  sai: {
    0: "Đảo hai bước cuối. Hệ thống tổ chức phục hồi là cơ sở để tiến tới Đại hội, nên xứ ủy phải có trước.",
    1: "Đảo hai bước đầu. Công bố Chương trình hành động (1932) là Ban lãnh đạo Trung ương, tên gần giống Ban Chỉ huy ở ngoài (1934) nên dễ lẫn.",
    3: "Đảo hai bước giữa. Ban Chỉ huy ở ngoài có trước, tập hợp các cơ sở đảng thành hệ thống, rồi các xứ ủy mới lần lượt được lập lại."
  },
  ghiChu: "Slide 6 (tr. 24) ghi năm 1934 ở tháng 6, nhưng thứ tự các bước vẫn vậy.",
  nguon: [{ t: "sach", p: [47, 48, 49], m: "II.1.3" }, { t: "sach", p: [48], m: "II.1.3", q: "Các xứ ủy Nam Kỳ, Trung Kỳ, Bắc Kỳ lần lượt được lập lại" }, { t: "slide6", p: [23, 24] }]
},
{
  id: "q32", bai: 5, canh: "b5c6", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [99], cau: 35 }], nhanDapAn: "dapAnAI",
  cau: "Ai trước lúc hy sinh còn căn dặn các đồng chí của mình: “Hãy giữ vững chí khí chiến đấu!”?",
  lc: ["Lê Hồng Phong", "Trần Phú", "Hà Huy Tập", "Nguyễn Văn Cừ"],
  dung: 1,
  viSao: "Đây là lời Tổng Bí thư Trần Phú trước lúc hy sinh tại nhà thương Chợ Quán (Sài Gòn) ngày 6/9/1931.",
  sai: {
    0: "Lê Hồng Phong cũng từng là Tổng Bí thư nhưng hy sinh sau đó nhiều năm, ngày 6/9/1942. Hai ngày mất trùng ngày và tháng nên rất dễ lẫn.",
    2: "Hà Huy Tập bị thực dân Pháp xử bắn ngày 26/8/1941. Sách không gắn câu nói này với Hà Huy Tập.",
    3: "Nguyễn Văn Cừ bị thực dân Pháp xử bắn ngày 26/8/1941. Sách không gắn câu nói này với Nguyễn Văn Cừ."
  },
  nguon: [{ t: "sach", p: [47], m: "II.1.3", q: "Trước sau tôi chỉ mong anh chị em hãy giữ vững chí khí chiến đấu" }, { t: "sach", p: [70] }]
},
{
  id: "q33", bai: 5, canh: "b5c6", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [99], cau: 36 }], nhanDapAn: "dapAnAI",
  cau: "Ai trước lúc hy sinh đã khảng khái nói: “Con đường của thanh niên chỉ có thể là con đường cách mạng”?",
  lc: ["Lê Văn Tám", "Võ Thị Sáu", "Lý Tự Trọng", "Kim Đồng"],
  dung: 2,
  viSao: "Đây là lời người thanh niên cộng sản Lý Tự Trọng nói trước mặt quân thù.",
  sai: {
    0: "Sách không nhắc tên này khi kể về giai đoạn 1931 - 1935. Câu nói được ghi là của Lý Tự Trọng.",
    1: "Sách không nhắc tên này khi kể về giai đoạn 1931 - 1935. Câu nói được ghi là của Lý Tự Trọng.",
    3: "Sách không nhắc tên này khi kể về giai đoạn 1931 - 1935. Câu nói được ghi là của Lý Tự Trọng."
  },
  nguon: [{ t: "sach", p: [46, 47, 48, 49], m: "II.1.3" }, { t: "sach", p: [47], m: "II.1.3", q: "con đường của thanh niên chỉ có thể là con đường cách mạng" }]
},
{
  id: "q34", bai: 5, canh: "b5c3", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [98], cau: 32 }], nhanDapAn: "dapAnAI",
  cau: "Đáp án nào sau đây không đúng khi nói về ý nghĩa lịch sử của phong trào cách mạng 1930-1931?",
  lc: ["Đã khẳng định trong thực tế quyền và năng lực lãnh đạo cách mạng của giai cấp công nhân", "Đem lại cho giai cấp nông dân niềm tin vào sự lãnh đạo của giai cấp công nhân", "Đem lại cho đông đảo quần chúng công nông niềm tin vào sức mạnh cách mạng to lớn của giai cấp mình", "Giúp giải phóng một số địa phương, đưa Đảng Cộng sản Việt Nam lên trở thành đảng cầm quyền"],
  dung: 3,
  viSao: "Câu này hỏi ý KHÔNG đúng. Chính quyền kiểu Xô viết chỉ xuất hiện ở một số nơi, rồi phong trào bị đàn áp. Đảng chưa trở thành đảng cầm quyền.",
  sai: {
    0: "Đây là ý nghĩa thứ nhất sách nêu, nên không phải đáp án cần chọn.",
    1: "Đây là ý nghĩa thứ hai sách nêu, nên không phải đáp án cần chọn.",
    2: "Đây là ý nghĩa thứ ba sách nêu, nên không phải đáp án cần chọn."
  },
  nguon: [{ t: "sach", p: [43], m: "II.1.1", q: "đã khẳng định trong thực tế quyền và năng lực lãnh đạo cách mạng của giai cấp công nhân, mà đại biểu là Đảng Cộng sản Việt Nam" }, { t: "sach", p: [42], m: "II.1.1" }]
},
{
  id: "q35", bai: 5, canh: "b5c8", nhan: ["ai"], goc: [], nhanDapAn: "dapAnAI",
  cau: "Đại hội đại biểu lần thứ I của Đảng (3/1935) có hạn chế nào?",
  lc: ["Chưa đặt nhiệm vụ giải phóng dân tộc lên hàng đầu.", "Chưa bầu được Ban Chấp hành Trung ương mới để lãnh đạo thống nhất.", "Chưa thông qua được Nghị quyết chính trị và Điều lệ Đảng.", "Chưa đề cập tới vấn đề ruộng đất trong cách mạng Đông Dương."],
  dung: 0,
  viSao: "Sách ghi Đại hội chưa đặt nhiệm vụ giải phóng dân tộc lên hàng đầu và chưa tập hợp lực lượng toàn dân tộc. Luận cương 10/1930 từng có hạn chế giống vậy.",
  sai: {
    1: "Đại hội đã bầu Ban Chấp hành Trung ương gồm 9 ủy viên chính thức và 4 ủy viên dự khuyết.",
    2: "Cả hai đều đã được Đại hội thông qua.",
    3: "Ngược lại. Đại hội cho rằng cách mạng phản đế và cách mạng điền địa (ruộng đất) phải gắn bó chặt chẽ và cùng đi với nhau."
  },
  nguon: [{ t: "sach", p: [49], m: "II.1.3", q: "chưa đặt nhiệm vụ giải phóng dân tộc lên hàng đầu và tập hợp lực lượng toàn dân tộc" }, { t: "sach", p: [46], m: "II.1.2" }]
},
{
  id: "q36", bai: 5, canh: "b5c8", nhan: ["ai"], goc: [], nhanDapAn: "dapAnAI",
  cau: "Nội dung nào KHÔNG thuộc ba nhiệm vụ chính trước mắt mà Đại hội lần thứ I (3/1935) đề ra?",
  lc: ["Củng cố và phát triển Đảng.", "Thâu phục quảng đại quần chúng lao động.", "Phát động tổng khởi nghĩa trong cả nước.", "Chống đế quốc chiến tranh."],
  dung: 2,
  viSao: "Năm 1935 Đảng vừa phục hồi, nhiệm vụ trước mắt là xây Đảng, vận động quần chúng và chống chiến tranh đế quốc. Tổng khởi nghĩa là chuyện của tháng 8/1945.",
  sai: {
    0: "Đây là nhiệm vụ thứ nhất. Đảng vừa trải qua tổn thất nặng nên phải củng cố trước.",
    1: "Đây là nhiệm vụ thứ hai. Thâu phục nghĩa là vận động để quần chúng đi theo.",
    3: "Đây là nhiệm vụ thứ ba."
  },
  nguon: [{ t: "sach", p: [49], m: "II.1.3", q: "Củng cố và phát triển Đảng; Thâu phục quảng đại quần chúng lao động; Chống đế quốc chiến tranh" }, { t: "sach", p: [46, 101] }]
},
{
  id: "q37", bai: 6, canh: "b6c2", nhan: ["lop", "decuong"], goc: [{ t: "lop", lan: "III", cau: 10 }, { t: "decuong", cau: 18 }], nhanDapAn: "dapAnLop",
  cau: "Hội nghị Ban Chấp hành Trung ương Đảng Cộng sản Đông Dương ngày 26/7/1936 xác định nhiệm vụ trước mắt của cách mạng là gì?",
  lc: ["Đánh đổ đế quốc Pháp, giành độc lập hoàn toàn và thành lập chính quyền công nông.", "Chống phát xít, chống chiến tranh đế quốc, chống phản động thuộc địa và tay sai, đòi tự do, dân chủ, cơm áo và hòa bình.", "Phát động tổng khởi nghĩa vũ trang, đánh đổ chính quyền thực dân và phong kiến trên cả nước.", "Tập trung thực hiện cách mạng ruộng đất, đánh đổ địa chủ và thiết lập chính quyền Xô viết."],
  dung: 1,
  viSao: "Phong trào quần chúng lúc đó chưa tới mức trực tiếp đánh đổ đế quốc Pháp. Đảng nắm lấy yêu cầu bức thiết của nhân dân là tự do, dân chủ, cải thiện đời sống.",
  sai: {
    0: "Đây là mục tiêu lâu dài, vẫn được giữ, nhưng Hội nghị tạm thời chưa nêu thành khẩu hiệu. Câu hỏi là nhiệm vụ trước mắt.",
    2: "Tổng khởi nghĩa là chuyện của tháng 8/1945. Giai đoạn 1936-1939 đẩy mạnh đấu tranh công khai, hợp pháp.",
    3: "Khẩu hiệu tịch thu ruộng đất của địa chủ cũng tạm thời chưa nêu. Chính quyền kiểu Xô viết gắn với phong trào 1930-1931."
  },
  nguon: [{ t: "sach", p: [51], m: "II.2.1", q: "nhiệm vụ trước mắt của cách mạng là chống phát xít, chống chiến tranh đế quốc, chống bọn phản động thuộc địa và tay sai, đòi tự do, dân chủ, cơm áo và hòa bình" }, { t: "sach", p: [42, 52, 58, 80] }]
},
{
  id: "q38", bai: 6, canh: "b6c4", nhan: ["lop", "decuong"], goc: [{ t: "lop", lan: "III", cau: 6 }, { t: "decuong", cau: 22 }], nhanDapAn: "dapAnLop",
  cau: "Khi lập sơ đồ cuộc vận động Đông Dương Đại hội năm 1936, nhóm sinh viên nên mô tả cách tập hợp quần chúng thế nào?",
  lc: ["Lập Ủy ban hành động để tổ chức bầu cử đại biểu vào các Viện dân biểu.", "Thu thập dân nguyện thông qua các tổ chức nghị trường được thành lập năm 1936.", "Lập Ủy ban hành động, tổ chức mít tinh và hội họp để thu thập dân nguyện.", "Tập hợp dân nguyện qua Mặt trận Dân chủ Đông Dương đã ra đời đầu năm 1936."],
  dung: 2,
  viSao: "Các Ủy ban hành động được lập khắp nhà máy, hầm mỏ, đồn điền, thành thị, nông thôn. Nguyện vọng của nhân dân được gom qua mít tinh, hội họp.",
  sai: {
    0: "Đúng là có Ủy ban hành động, nhưng để thu thập dân nguyện. Vận động tranh cử vào các Viện dân biểu là việc của Mặt trận Dân chủ, những năm 1937-1938.",
    1: "Dân nguyện được gom trực tiếp từ quần chúng, không qua nghị trường.",
    3: "Sai thời gian. Mặt trận Dân chủ Đông Dương được quyết định thành lập ở Hội nghị 3/1938."
  },
  nguon: [{ t: "sach", p: [55], m: "II.2.2", q: "từ thành thị đến nông thôn đã lập ra các “Ủy ban hành động” để tập hợp quần chúng" }, { t: "sach", p: [53, 54], m: "II.2.1" }, { t: "sach", p: [57], m: "II.2.2" }]
},
{
  id: "q39", bai: 6, canh: "b6c6", nhan: ["lop"], goc: [{ t: "lop", lan: "III", cau: 12 }], nhanDapAn: "dapAnLop",
  cau: "Sự thay đổi hình thức đấu tranh từ giai đoạn 1936 - 1939 sang 1939 - 1945 thể hiện như thế nào?",
  lc: ["Từ công khai, hợp pháp sang bí mật nhưng vẫn lấy hình thức hợp pháp làm chủ yếu.", "Từ đẩy mạnh công khai, hợp pháp sang chủ yếu hoạt động bí mật, bất hợp pháp và chuẩn bị khởi nghĩa.", "Từ công khai, hợp pháp sang bí mật và phát động Tổng khởi nghĩa ngay năm 1939.", "Từ hoạt động bí mật sang mở rộng đấu tranh nghị trường và vận động công khai."],
  dung: 1,
  viSao: "Chiến tranh nổ ra, Pháp đàn áp, các quyền tự do bị thủ tiêu nên không còn điều kiện đấu tranh hợp pháp. Hội nghị 11/1939 quyết định chuyển sang bí mật, bất hợp pháp, chuẩn bị bạo động.",
  sai: {
    0: "Nửa đầu đúng, nửa sau sai: hình thức hợp pháp không còn là chủ yếu.",
    2: "Năm 1939 mới chuẩn bị. Tổng khởi nghĩa diễn ra tháng 8/1945.",
    3: "Đây là chiều ngược lại, giống với bước chuyển sang giai đoạn 1936-1939."
  },
  nguon: [{ t: "sach", p: [63], m: "II.3.1", q: "từ hoạt động hợp pháp nửa hợp pháp sang hoạt động bí mật và bất hợp pháp, dự bị những điều kiện bước tới bạo động làm cách mạng giải phóng dân tộc" }, { t: "sach", p: [52], m: "II.2.1" }, { t: "sach", p: [58, 59, 80] }]
},
{
  id: "q40", bai: 6, canh: "b6c2", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [95], cau: 17 }], nhanDapAn: "dapAnAI",
  cau: "Trong bốn nhiệm vụ trước mắt của cách mạng Việt Nam giai đoạn 1936-1939 “chống phát xít; chống chiến tranh đế quốc; chống phản động thuộc địa và tay sai; đòi tự do, dân chủ, cơm áo và hòa bình” thì nhiệm vụ nào là bức thiết nhất?",
  lc: ["Chống phát xít", "Chống chiến tranh đế quốc", "Chống phản động thuộc địa và tay sai", "Đòi tự do, dân chủ, cơm áo và hòa bình"],
  dung: 3,
  viSao: "Sách dùng đúng chữ “bức thiết trước mắt” cho yêu cầu tự do, dân chủ, cải thiện đời sống của nhân dân ta.",
  sai: {
    0: "Là nhiệm vụ trước mắt của nhân dân thế giới theo Đại hội VII Quốc tế Cộng sản, và cũng là một trong bốn nhiệm vụ, nhưng không phải điều nhân dân ta cần gấp nhất.",
    1: "Cũng là một trong bốn nhiệm vụ, gắn với tình hình thế giới.",
    2: "Dễ nhầm nhất. Đây là kẻ thù trước mắt nguy hại nhất, còn câu hỏi là yêu cầu bức thiết nhất."
  },
  nguon: [{ t: "sach", p: [51], m: "II.2.1", q: "Hoàn cảnh lịch sử bấy giờ đặt ra yêu cầu bức thiết trước mắt của nhân dân ta là tự do, dân chủ, cải thiện đời sống." }, { t: "sach", p: [50], m: "II.2.1" }]
},
{
  id: "q41", bai: 6, canh: "b6c3", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [98], cau: 34 }], nhanDapAn: "dapAnAI",
  cau: "Trong văn kiện Chung quanh vấn đề chiến sách mới (10/1936), Đảng nêu quan điểm gì về mối quan hệ giữa hai nhiệm vụ phản đế và điền địa trong cách mạng ở Đông Dương?",
  lc: ["Cuộc dân tộc giải phóng không nhất định phải kết chặt với cuộc cách mạng điền địa", "Cuộc dân tộc giải phóng nhất định phải kết chặt với cuộc cách mạng điền địa", "Cách mạng điền địa phải thực hiện trước để đánh đổ địa chủ phong kiến, tạo điều kiện cho cuộc dân tộc giải phóng", "Muốn đánh đổ đế quốc cần phải phát triển cách mạng điền địa, muốn giải quyết vấn đề điền địa cần phải đánh đổ đế quốc"],
  dung: 0,
  viSao: "Đây là nhận thức mới: tùy hoàn cảnh mà chọn vấn đề quan trọng hơn để giải quyết trước, không buộc hai việc phải đi liền nhau.",
  sai: {
    1: "Ngược với văn kiện, chỉ bỏ đi một chữ “không”.",
    2: "Văn kiện không đặt ruộng đất lên trước. Nếu chống đế quốc là cần kíp thì có thể đánh đổ đế quốc trước rồi sau mới giải quyết điền địa.",
    3: "Văn kiện có nhắc ý này nhưng để phê phán, cho rằng lý thuyết ấy “có chỗ không xác đáng”."
  },
  nguon: [{ t: "sach", p: [52], m: "II.2.1", q: "Cuộc dân tộc giải phóng không nhất định phải kết chặt với cuộc cách mạng điền địa" }, { t: "sach", p: [53], m: "II.2.1" }]
},
{
  id: "q42", bai: 6, canh: "b6c5", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [99], cau: 37 }], nhanDapAn: "dapAnAI",
  cau: "Tác phẩm nào có ý nghĩa lý luận, thực tiễn về xây dựng Đảng, tự phê bình và phê bình để nâng cao năng lực lãnh đạo và bản chất cách mạng của Đảng?",
  lc: ["Đường cách mệnh", "Chủ nghĩa mác xít phổ thông", "Tự chỉ trích", "Vấn đề dân cày"],
  dung: 2,
  viSao: "Tự chỉ trích của Tổng Bí thư Nguyễn Văn Cừ, phát hành ngày 20/7/1939, bàn về nguyên tắc tự phê bình và phê bình của Đảng.",
  sai: {
    0: "Sách của Nguyễn Ái Quốc, năm 1927, từ các bài giảng ở Quảng Châu.",
    1: "Sách của Hải Triều, phát hành năm 1938, giới thiệu chủ nghĩa Mác.",
    3: "Sách của Trường Chinh và Võ Nguyên Giáp, viết về nông dân và ruộng đất."
  },
  nguon: [{ t: "sach", p: [57], m: "II.2.2", q: "Đây thực sự là một công cụ sắc bén trong cuộc đấu tranh phê bình và tự phê bình trong Đảng" }, { t: "sach", p: [56], m: "II.2.2" }, { t: "sach", p: [36], m: "I.2" }]
},
{
  id: "q43", bai: 6, canh: "b6c5", nhan: ["ai"], goc: [], nhanDapAn: "dapAnAI",
  cau: "Hội nghị Trung ương ngày 29 - 30/3/1938 quyết định việc nào sau đây?",
  lc: ["Thành lập Mặt trận thống nhất dân tộc phản đế Đông Dương, chuyển sang hoạt động bí mật.", "Thành lập Mặt trận Dân chủ Đông Dương, bầu Nguyễn Văn Cừ làm Tổng Bí thư.", "Thành lập Mặt trận Việt Minh, đổi tên các hội quần chúng thành Hội Cứu quốc.", "Thành lập Đảng Dân chủ Việt Nam để tập hợp tư sản dân tộc và trí thức yêu nước."],
  dung: 1,
  viSao: "Hội nghị 3/1938 lập Mặt trận Dân chủ Đông Dương để tập hợp rộng rãi lực lượng. Hà Huy Tập thôi giữ chức, Nguyễn Văn Cừ được bầu làm Tổng Bí thư.",
  sai: {
    0: "Đúng với Hội nghị 11/1939, cũng do Nguyễn Văn Cừ chủ trì nên dễ lẫn.",
    2: "Đúng với Hội nghị Trung ương lần thứ tám, 5/1941.",
    3: "Đảng Dân chủ Việt Nam thành lập tháng 6/1944, sau đó tham gia Việt Minh."
  },
  nguon: [{ t: "sach", p: [54], m: "II.2.1", q: "Hội nghị quyết định thành lập Mặt trận Dân chủ Đông Dương để tập hợp rộng rãi lực lượng" }, { t: "sach", p: [53, 55], m: "II.2.1" }, { t: "sach", p: [61, 63, 65, 67], m: "II.3.1" }, { t: "sach", p: [72], m: "II.3.2" }]
},
{
  id: "q44", bai: 7, canh: "b7c2", nhan: ["lop", "decuong"], goc: [{ t: "lop", lan: "III", cau: 14 }, { t: "decuong", cau: 30 }], nhanDapAn: "dapAnLop",
  cau: "Việc điều chỉnh nhiệm vụ cách mạng ruộng đất tại Hội nghị Trung ương tháng 11/1939 thể hiện chủ trương nào của Đảng?",
  lc: ["Ưu tiên chống đế quốc, đồng thời điều chỉnh các yêu sách về ruộng đất nhằm phục vụ nhiệm vụ giải phóng dân tộc.", "Ưu tiên chống đế quốc, đồng thời tiếp tục tiến hành cách mạng ruộng đất triệt để nhằm tập hợp lực lượng nông dân.", "Ưu tiên chống đế quốc, đồng thời tạm đình chỉ các yêu sách về ruộng đất cho đến khi giành được độc lập dân tộc.", "Ưu tiên chống đế quốc, đồng thời tịch thu ruộng đất của mọi địa chủ để phân chia ngay cho nông dân."],
  dung: 0,
  viSao: "Hội nghị tạm gác khẩu hiệu “cách mạng ruộng đất”, thay bằng các yêu sách nhẹ hơn như chống địa tô cao, chống cho vay nặng lãi. Yêu sách ruộng đất được điều chỉnh chứ không bị bỏ.",
  sai: {
    1: "Nếu vẫn làm triệt để thì không còn là điều chỉnh. Khẩu hiệu này đã được tạm gác.",
    2: "Dễ nhầm nhất. Thứ được tạm gác là khẩu hiệu “cách mạng ruộng đất”, còn các yêu sách về ruộng đất vẫn có, chỉ nhẹ hơn.",
    3: "Chỉ tịch thu của đế quốc và địa chủ phản bội quyền lợi dân tộc, không phải của mọi địa chủ."
  },
  nguon: [{ t: "sach", p: [62], m: "II.3.1", q: "tạm gác khẩu hiệu “cách mạng ruộng đất”, thay bằng các khẩu hiệu chống địa tô cao, chống cho vay nặng lãi, tịch thu ruộng đất của đế quốc và địa chủ phản bội quyền lợi dân tộc chia cho dân cày" }, { t: "slide8", p: [7] }]
},
{
  id: "q45", bai: 7, canh: "b7c2", nhan: ["lop", "decuong"], goc: [{ t: "lop", lan: "III", cau: 15 }, { t: "decuong", cau: 19 }], nhanDapAn: "dapAnLop",
  cau: "Trong Hội nghị Trung ương tháng 11/1939, Đảng xác định nhiệm vụ nào là quan trọng hơn trong quan hệ phản đế - phản phong?",
  lc: ["Nhiệm vụ chống phong kiến, thực hiện cách mạng ruộng đất.", "Nhiệm vụ phản đế, đấu tranh giành độc lập dân tộc.", "Nhiệm vụ đấu tranh đòi các quyền tự do, dân chủ.", "Nhiệm vụ cải cách chính trị và phát triển kinh tế."],
  dung: 1,
  viSao: "Mâu thuẫn gay gắt nhất lúc này là giữa đế quốc và các dân tộc Đông Dương, nên nhiệm vụ chính cốt là đánh đổ đế quốc.",
  sai: {
    0: "Hai nhiệm vụ vẫn khăng khít, nhưng không tiến hành ngang nhau. Chống phong kiến, chia ruộng đất được tạm gác khẩu hiệu.",
    2: "Đây là mục tiêu trước mắt của giai đoạn 1936-1939. Từ 11/1939, Đảng đã chuyển sang đánh đổ chính quyền đế quốc.",
    3: "Không thuộc quan hệ phản đế và phản phong mà câu hỏi nêu."
  },
  nguon: [{ t: "sach", p: [62], m: "II.3.1", q: "xác định rõ nhiệm vụ phản đế là quan trọng, làm rõ thêm tính chất khăng khít nhưng không tiến hành nhất loạt ngang nhau giữa hai nhiệm vụ đó" }, { t: "sach", p: [63], m: "II.3.1" }, { t: "sach", p: [58], m: "II.2.2" }]
},
{
  id: "q46", bai: 7, canh: "b7c6", nhan: ["lop"], goc: [{ t: "lop", lan: "III", cau: 19 }], nhanDapAn: "dapAnLop",
  cau: "Hội nghị Trung ương tháng 5/1941 xác định nhiệm vụ trung tâm trước mắt là gì?",
  lc: ["Xúc tiến công tác chuẩn bị khởi nghĩa vũ trang.", "Tiến hành cải cách ruộng đất trên phạm vi cả nước.", "Đẩy mạnh đấu tranh nghị trường và các hoạt động công khai.", "Tập trung đấu tranh đòi các quyền tự do, dân chủ."],
  dung: 0,
  viSao: "Hội nghị coi chuẩn bị khởi nghĩa vũ trang là nhiệm vụ trung tâm của Đảng và nhân dân trong giai đoạn đó.",
  sai: {
    1: "Khẩu hiệu đánh đổ địa chủ, chia ruộng đất tiếp tục được tạm gác. Chỉ giảm tô, giảm tức, chia lại ruộng đất công.",
    2: "Đúng với giai đoạn 1936-1939, khi còn điều kiện đấu tranh hợp pháp.",
    3: "Cũng là mục tiêu trước mắt của giai đoạn 1936-1939."
  },
  nguon: [{ t: "sach", p: [67], m: "II.3.1", q: "Hội nghị quyết định phải xúc tiến công tác chuẩn bị khởi nghĩa vũ trang, coi đây là nhiệm vụ trung tâm của Đảng và nhân dân ta trong giai đoạn hiện tại." }, { t: "sach", p: [66], m: "II.3.1" }, { t: "sach", p: [58], m: "II.2.2" }]
},
{
  id: "q47", bai: 7, canh: "b7c6", nhan: ["lop"], goc: [{ t: "lop", lan: "III", cau: 7 }], nhanDapAn: "dapAnLop",
  cau: "Hội nghị Trung ương lần thứ tám (5/1941) xác định chủ trương nào trong việc tập hợp lực lượng đấu tranh giải phóng dân tộc?",
  lc: ["Chỉ tập hợp công nhân và nông dân tham gia đấu tranh cách mạng.", "Chỉ liên minh với các lực lượng cách mạng theo khuynh hướng vô sản.", "Chỉ vận động các tầng lớp lao động tham gia các tổ chức cứu quốc.", "Đoàn kết rộng rãi mọi tầng lớp nhân dân có tinh thần yêu nước."],
  dung: 3,
  viSao: "Hội nghị không phân biệt thợ thuyền, dân cày, phú nông, địa chủ hay tư bản bản xứ. Ai có lòng yêu nước thì cùng thống nhất mặt trận.",
  sai: {
    0: "Công nông vẫn là lực lượng quan trọng, nhưng đánh Pháp đuổi Nhật là nhiệm vụ chung của toàn thể nhân dân, không riêng hai giai cấp này.",
    1: "Điều cốt yếu là tinh thần cứu quốc, không phải khuynh hướng vô sản.",
    2: "Hội Cứu quốc không chỉ dành cho người lao động."
  },
  nguon: [{ t: "sach", p: [67], m: "II.3.1", q: "không phân biệt thợ thuyền, dân cày, phú nông, địa chủ, tư bản bản xứ, ai có lòng yêu nước thương nòi sẽ cùng nhau thống nhất mặt trận" }, { t: "sach", p: [66], m: "II.3.1" }]
},
{
  id: "q48", bai: 7, canh: "b7c6", nhan: ["lop"], goc: [{ t: "lop", lan: "III", cau: 1 }], nhanDapAn: "dapAnLop",
  cau: "Vì sao các Hội Cứu quốc có khả năng tập hợp rộng rãi quần chúng yêu nước?",
  lc: ["Vì lấy tinh thần yêu nước và ý chí đấu tranh cứu quốc làm cơ sở tập hợp.", "Vì hội viên phải được giác ngộ đầy đủ chủ nghĩa cộng sản trước khi tham gia.", "Vì hội viên phải thống nhất về mục tiêu thực hiện cách mạng ruộng đất.", "Vì lấy khả năng tham gia đấu tranh vũ trang làm điều kiện kết nạp hội viên."],
  dung: 0,
  viSao: "Điều kiện vào hội rất rộng: chỉ cần có tinh thần cứu quốc và muốn tranh đấu cứu quốc.",
  sai: {
    1: "Ngược với nghị quyết: điều cốt yếu không phải là hội viên phải hiểu chủ nghĩa cộng sản.",
    2: "Khẩu hiệu cách mạng ruộng đất đang được tạm gác, không thể là điều kiện vào hội.",
    3: "Chuẩn bị khởi nghĩa vũ trang là nhiệm vụ trung tâm của Đảng, không phải điều kiện kết nạp hội viên."
  },
  nguon: [{ t: "sach", p: [67], m: "II.3.1", q: "điều cốt yếu hơn hết là họ có tinh thần cứu quốc và muốn tranh đấu cứu quốc" }, { t: "sach", p: [66], m: "II.3.1" }]
},
{
  id: "q49", bai: 7, canh: "b7c6", nhan: ["lop"], goc: [{ t: "lop", lan: "III", cau: 26 }], nhanDapAn: "dapAnLop",
  cau: "Hội nghị Trung ương tháng 5/1941 giải quyết vấn đề dân tộc và tổ chức mặt trận như thế nào?",
  lc: ["Từng dân tộc tự quyết; Việt Minh là mặt trận chung cho cả ba nước Đông Dương.", "Các dân tộc tự quyết trong một khuôn khổ chung; Việt Minh tập hợp lực lượng Việt Nam.", "Từng dân tộc tự quyết; tất cả các nước Đông Dương đều lập mặt trận tên Việt Minh.", "Từng dân tộc tự quyết; Việt Minh tập hợp rộng rãi các lực lượng yêu nước ở Việt Nam."],
  dung: 3,
  viSao: "Hội nghị giải quyết vấn đề dân tộc trong khuôn khổ từng nước và thi hành chính sách “dân tộc tự quyết”. Việt Minh là mặt trận của Việt Nam.",
  sai: {
    0: "Nửa đầu đúng. Nhưng Việt Minh là tên gọi tắt của Việt Nam độc lập đồng minh, không phải mặt trận chung của ba nước.",
    1: "Nửa sau đúng. Nhưng khuôn khổ là từng nước, không phải một khuôn khổ chung. Mặt trận chung cho cả Đông Dương là chuyện của Hội nghị 11/1939.",
    2: "Tên Việt Minh gắn với Việt Nam. Sách không ghi các nước khác lập mặt trận cùng tên."
  },
  nguon: [{ t: "sach", p: [67], m: "II.3.1", q: "giải quyết vấn đề dân tộc trong khuôn khổ từng nước ở Đông Dương, thi hành chính sách “dân tộc tự quyết”" }, { t: "sach", p: [71], m: "II.3.2", q: "Việt Minh là mặt trận đại đoàn kết toàn dân tộc Việt Nam" }, { t: "sach", p: [61, 63], m: "II.3.1" }]
},
{
  id: "q50", bai: 7, canh: "b7c5", nhan: ["lop"], goc: [{ t: "lop", lan: "III", cau: 27 }], nhanDapAn: "dapAnLop",
  cau: "Khi lập sơ đồ về sự chuyển hướng chỉ đạo của Đảng giai đoạn 1936 - 1941, trình tự nào sau đây là chính xác?",
  lc: ["Đòi dân sinh, dân chủ (1936) → giải phóng dân tộc (1939) → thành lập Việt Minh chung cho Đông Dương (1941).", "Đòi dân sinh, dân chủ (1936) → giải phóng dân tộc (1939) → phát động Tổng khởi nghĩa (1941).", "Đòi dân sinh, dân chủ (1936) → giải phóng dân tộc (1939) → lấy đấu tranh hợp pháp làm chủ yếu (1941).", "Đòi dân sinh, dân chủ (1936) → giải phóng dân tộc (1939) → chuẩn bị khởi nghĩa vũ trang là nhiệm vụ trung tâm (1941)."],
  dung: 3,
  viSao: "Hai mốc đầu giống nhau ở cả bốn lựa chọn, chỉ cần xét mốc 1941. Hội nghị 5/1941 coi chuẩn bị khởi nghĩa vũ trang là nhiệm vụ trung tâm.",
  sai: {
    0: "Việt Minh đúng là thành lập năm 1941, nhưng là mặt trận của Việt Nam, không phải chung cho Đông Dương.",
    1: "Năm 1941 mới chuẩn bị. Tổng khởi nghĩa được phát động tháng 8/1945.",
    2: "Đấu tranh hợp pháp gắn với giai đoạn 1936-1939. Từ 11/1939 đã chuyển sang bí mật, bất hợp pháp."
  },
  nguon: [{ t: "sach", p: [67], m: "II.3.1", q: "phải xúc tiến công tác chuẩn bị khởi nghĩa vũ trang, coi đây là nhiệm vụ trung tâm" }, { t: "sach", p: [51, 52], m: "II.2.1" }, { t: "sach", p: [61, 62, 63], m: "II.3.1" }, { t: "sach", p: [58], m: "II.2.2" }, { t: "sach", p: [80], m: "II.3.4" }]
},
{
  id: "q51", bai: 7, canh: "b7c7", nhan: ["lop"], goc: [{ t: "lop", lan: "III", cau: 20 }], nhanDapAn: "dapAnLop",
  cau: "Khi lập sơ đồ công tác văn hóa của Đảng giai đoạn 1943 - 1944, cách ghi nào chính xác?",
  lc: ["Đề cương văn hóa (1943) định hướng xây dựng văn hóa mới; Hội Văn hóa cứu quốc (1944) tập hợp trí thức, nhà hoạt động văn hóa.", "Đề cương văn hóa (1943) tập hợp trí thức; Hội Văn hóa cứu quốc (1944) xác định ba nguyên tắc xây dựng văn hóa.", "Đề cương văn hóa (1943) thành lập Hội Văn hóa cứu quốc; năm 1944 Hội mới công bố ba nguyên tắc văn hóa.", "Đề cương văn hóa (1943) đề ra ba nguyên tắc; Hội Văn hóa cứu quốc (1944) phụ trách sửa đổi nội dung Đề cương để vận động trí thức."],
  dung: 0,
  viSao: "Đề cương là văn kiện nên nêu định hướng và ba nguyên tắc. Hội là tổ chức nên tập hợp con người.",
  sai: {
    1: "Đảo vai trò của văn kiện và tổ chức.",
    2: "Ba nguyên tắc nằm ngay trong Đề cương năm 1943. Hội ra đời cuối năm 1944, không phải do Đề cương thành lập.",
    3: "Nửa đầu đúng. Nhưng Hội không sửa Đề cương, mà thu hút trí thức vào mặt trận đấu tranh vì nền văn hóa mới."
  },
  nguon: [{ t: "sach", p: [72], m: "II.3.2", q: "Hội Văn hóa cứu quốc Việt Nam ra đời, thu hút trí thức và các nhà hoạt động văn hóa vào mặt trận đấu tranh vì một nền văn hóa mới" }]
},
{
  id: "q52", bai: 7, canh: "b7c8", nhan: ["lop", "decuong"], goc: [{ t: "lop", lan: "III", cau: 3 }, { t: "decuong", cau: 12 }], nhanDapAn: "dapAnLop",
  cau: "Nhiệm vụ chủ yếu của Đội Việt Nam Tuyên truyền Giải phóng quân sau khi thành lập (22/12/1944) là gì?",
  lc: ["Tập trung tác chiến quân sự, chưa triển khai công tác vận động quần chúng.", "Đẩy mạnh vũ trang tuyên truyền, kết hợp chính trị với quân sự, xây dựng cơ sở cách mạng.", "Tổ chức tổng khởi nghĩa trên cả nước, giành chính quyền tại các đô thị lớn.", "Chủ yếu thực hiện hoạt động ngoại giao, liên lạc với lực lượng Đồng minh."],
  dung: 1,
  viSao: "Lúc này thời kỳ toàn dân khởi nghĩa chưa tới, chính trị còn trọng hơn quân sự. Tên đội có chữ tuyên truyền cũng vì vậy.",
  sai: {
    0: "Đội có thắng hai trận Phai Khắt, Nà Ngần, nhưng vẫn kết hợp chính trị và quân sự, không bỏ việc vận động quần chúng.",
    2: "Đó là việc của tháng 8/1945. Cuối năm 1944 thời cơ chưa tới.",
    3: "Liên lạc với Đồng minh là việc của một đoàn khác thuộc Tổng bộ Việt Minh, do Hoàng Quốc Việt dẫn đầu."
  },
  nguon: [{ t: "sach", p: [74], m: "II.3.2", q: "Đội đẩy mạnh vũ trang tuyên truyền, kết hợp chính trị và quân sự, xây dựng cơ sở cách mạng" }, { t: "sach", p: [73], m: "II.3.2" }, { t: "sach", p: [80], m: "II.3.4" }]
},
{
  id: "q53", bai: 7, canh: "b7c7", nhan: ["decuong"], goc: [{ t: "decuong", cau: 25 }], nhanDapAn: "dapAnAI",
  cau: "Việc Đảng Dân chủ Việt Nam tham gia Việt Minh năm 1944 có tác động chính trị nào?",
  lc: ["Làm thất bại âm mưu lôi kéo tư sản và trí thức của thực dân Pháp, tay sai.", "Làm thất bại âm mưu lôi kéo tư sản dân tộc, trí thức của phát xít Nhật, tay sai.", "Làm thất bại âm mưu lôi kéo công nhân, nông dân của phát xít Nhật, tay sai.", "Làm thất bại âm mưu lôi kéo công nhân, nông dân của thực dân Pháp, tay sai."],
  dung: 1,
  viSao: "Đảng Dân chủ là chính đảng của tư sản dân tộc và trí thức yêu nước. Đảng này vào Việt Minh thì mưu đồ lôi kéo hai nhóm đó của phát xít Nhật và tay sai bị thất bại.",
  sai: {
    0: "Đúng đối tượng, sai thủ phạm. Sách ghi là phát xít Nhật và tay sai.",
    2: "Đúng thủ phạm, sai đối tượng. Đảng Dân chủ không phải đảng của công nhân, nông dân.",
    3: "Sai cả đối tượng và thủ phạm."
  },
  nguon: [{ t: "sach", p: [72], m: "II.3.2", q: "làm thất bại âm mưu chia rẽ, lôi kéo tư sản dân tộc và trí thức của phát xít Nhật và tay sai" }]
},
{
  id: "q54", bai: 7, canh: "b7c5", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [95], cau: 18 }], nhanDapAn: "dapAnAI", giuThuTu: true,
  cau: "Hội nghị lần thứ tám Ban Chấp hành Trung ương Đảng (5/1941) xác định mâu thuẫn đòi hỏi phải được giải quyết cấp bách là mâu thuẫn giữa dân tộc Việt Nam với đối tượng nào?",
  lc: ["Đế quốc Pháp", "Phát xít Nhật", "Đế quốc Pháp và phát xít Nhật", "Đế quốc Pháp và phong kiến phản động"],
  dung: 2,
  viSao: "Năm 1941 Pháp và Nhật đang câu kết cùng thống trị Đông Dương, nên kẻ thù là cả hai.",
  sai: {
    0: "Thiếu Nhật. Quân Nhật đã vào Đông Dương từ tháng 9/1940.",
    1: "Đúng với sau ngày 9/3/1945, khi Nhật đã lật đổ Pháp.",
    3: "Nhiệm vụ chống phong kiến, chia ruộng đất của địa chủ đang được tạm gác."
  },
  nguon: [{ t: "sach", p: [66], m: "II.3.1", q: "mâu thuẫn giữa dân tộc Việt Nam với bọn đế quốc phát xít Pháp - Nhật" }, { t: "sach", p: [60], m: "II.3.1" }, { t: "sach", p: [75, 76], m: "II.3.3" }]
},
{
  id: "q55", bai: 7, canh: "b7c4", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [99], cau: 39 }], nhanDapAn: "dapAnAI", giuThuTu: true,
  cau: "Hội nghị nào thể hiện Trung ương Đảng vẫn chưa thực sự dứt khoát với chủ trương đặt nhiệm vụ giải phóng dân tộc lên hàng đầu?",
  lc: ["Hội nghị Ban Chấp hành Trung ương Đảng tháng 11/1939", "Hội nghị Ban Chấp hành Trung ương Đảng tháng 11/1940", "Hội nghị Ban Chấp hành Trung ương Đảng tháng 5/1941", "Hội nghị toàn quốc của Đảng tháng 8/1945"],
  dung: 1,
  viSao: "Hội nghị 11/1940 vẫn cho rằng phản đế và cách mạng ruộng đất phải “đồng thời tiến, không thể cái làm trước cái làm sau”.",
  sai: {
    0: "Đây là hội nghị mở đầu chủ trương đó, đặt quyền lợi dân tộc làm tối cao.",
    2: "Đây là hội nghị hoàn chỉnh chủ trương, khẳng định dứt khoát phải thay đổi chiến lược.",
    3: "Đây là hội nghị quyết định Tổng khởi nghĩa giành chính quyền."
  },
  nguon: [{ t: "sach", p: [65], m: "II.3.1", q: "chưa thật sự dứt khoát với chủ trương đặt nhiệm vụ giải phóng dân tộc lên hàng đầu được đề ra tại Hội nghị tháng 11/1939" }, { t: "sach", p: [62, 64, 66, 68], m: "II.3.1" }, { t: "sach", p: [80], m: "II.3.4" }]
},
{
  id: "q56", bai: 7, canh: "b7c5", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [100], cau: 40 }], nhanDapAn: "dapAnAI", giuThuTu: true,
  cau: "“Cuộc cách mạng Đông Dương hiện tại không phải là cuộc cách mạng tư sản dân quyền, cuộc cách mạng phải giải quyết hai vấn đề: phản đế và điền địa nữa, mà là cuộc cách mạng chỉ phải giải quyết một vấn đề cần kíp “dân tộc giải phóng”” là chủ trương được Đảng đưa ra tại Hội nghị nào?",
  lc: ["Hội nghị Ban Chấp hành Trung ương Đảng tháng 11/1939", "Hội nghị Ban Chấp hành Trung ương Đảng tháng 11/1940", "Hội nghị Ban Chấp hành Trung ương Đảng tháng 5/1941", "Hội nghị toàn quốc của Đảng tháng 8/1945"],
  dung: 2,
  viSao: "Chữ để nhận ra là “chỉ phải giải quyết một vấn đề cần kíp”. Đây là lời giải thích cho chủ trương “phải thay đổi chiến lược” của Hội nghị Trung ương lần thứ tám.",
  sai: {
    0: "Hội nghị 11/1939 đặt giải phóng dân tộc lên trước, nhưng vẫn gọi phản đế và điền địa là hai cái mấu chốt của cách mạng tư sản dân quyền.",
    1: "Hội nghị 11/1940 ngược lại, vẫn khẳng định cách mạng Đông Dương là cách mạng tư sản dân quyền.",
    3: "Hội nghị 8/1945 bàn về Tổng khởi nghĩa giành chính quyền."
  },
  nguon: [{ t: "sach", p: [66], m: "II.3.1", q: "phải thay đổi chiến lược" }, { t: "sach", p: [62, 64], m: "II.3.1" }, { t: "sach", p: [80], m: "II.3.4" }]
},
{
  id: "q57", bai: 7, canh: "b7c5", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [100], cau: 42 }], nhanDapAn: "dapAnAI", giuThuTu: true,
  cau: "Hội nghị nào đã khắc phục triệt để những hạn chế của Luận cương chính trị tháng 10/1930, khẳng định đường lối cách mạng giải phóng dân tộc đúng đắn trong Cương lĩnh chính trị đầu tiên của Đảng và lý luận cách mạng giải phóng dân tộc của Nguyễn Ái Quốc?",
  lc: ["Hội nghị Ban Chấp hành Trung ương Đảng tháng 11/1939", "Hội nghị Ban Chấp hành Trung ương Đảng tháng 11/1940", "Hội nghị Ban Chấp hành Trung ương Đảng tháng 5/1941", "Hội nghị toàn quốc của Đảng tháng 8/1945"],
  dung: 2,
  viSao: "Văn kiện 10/1936 mới bước đầu khắc phục, Hội nghị 11/1939 đề ra chủ trương mới, đến 5/1941 thì hoàn chỉnh và khắc phục triệt để.",
  sai: {
    0: "Hội nghị 11/1939 là nơi đề ra chủ trương chuyển hướng, chưa phải bước hoàn chỉnh.",
    1: "Hội nghị 11/1940 còn chưa thật sự dứt khoát.",
    3: "Hội nghị 8/1945 quyết định Tổng khởi nghĩa, sau khi đường lối đã hoàn chỉnh từ 5/1941."
  },
  nguon: [{ t: "sach", p: [68], m: "II.3.1", q: "đã hoàn chỉnh chủ trương thay đổi chiến lược cách mạng được đề ra từ Hội nghị tháng 11/1939, khắc phục triệt để những hạn chế của Luận cương chính trị tháng 10/1930" }, { t: "sach", p: [52, 53], m: "II.2.1" }, { t: "sach", p: [64, 65], m: "II.3.1" }, { t: "sach", p: [80], m: "II.3.4" }]
},
{
  id: "q58", bai: 7, canh: "b7c3", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [100], cau: 43 }], nhanDapAn: "dapAnAI", giuThuTu: true,
  cau: "Cuộc khởi nghĩa nào là “tiếng súng báo hiệu cho cuộc khởi nghĩa toàn quốc, là bước đầu đấu tranh bằng võ lực của các dân tộc ở một nước Đông Dương”?",
  lc: ["Khởi nghĩa Nam Kỳ (11/1940)", "Khởi nghĩa Bắc Sơn (9/1940)", "Binh biến Đô Lương (1/1941)", "Cả ba sự kiện trên"],
  dung: 3,
  viSao: "Sách dùng câu này để nói chung về ba cuộc nổi dậy ở cả ba miền Bắc, Trung, Nam trong vòng hơn 3 tháng.",
  sai: {
    0: "Đúng nhưng chưa đủ. Nam Kỳ là một trong ba cuộc.",
    1: "Đúng nhưng chưa đủ. Bắc Sơn là cuộc nổ ra sớm nhất.",
    2: "Đúng nhưng chưa đủ. Đô Lương là cuộc nổi dậy của binh lính người Việt trong quân đội Pháp."
  },
  nguon: [{ t: "sach", p: [70], m: "II.3.2", q: "những tiếng súng báo hiệu cho cuộc khởi nghĩa toàn quốc, là bước đầu đấu tranh bằng võ lực của các dân tộc ở một nước Đông Dương" }, { t: "sach", p: [68, 69], m: "II.3.2" }]
},
{
  id: "q59", bai: 7, canh: "b7c2", nhan: ["ai"], goc: [], nhanDapAn: "dapAnAI",
  cau: "Hội nghị Trung ương 11/1939 quyết định thành lập mặt trận nào, thay cho mặt trận không còn thích hợp?",
  lc: ["Mặt trận Thống nhất nhân dân phản đế Đông Dương, thay cho Mặt trận Dân chủ.", "Mặt trận thống nhất dân tộc phản đế Đông Dương, thay cho Mặt trận Dân chủ.", "Mặt trận Việt Nam độc lập đồng minh, thay cho Mặt trận thống nhất dân tộc phản đế Đông Dương.", "Mặt trận Dân chủ Đông Dương, thay cho Mặt trận Thống nhất nhân dân phản đế Đông Dương."],
  dung: 1,
  viSao: "Tình hình đổi, mục tiêu đổi từ đòi dân chủ sang giải phóng dân tộc, nên mặt trận cũng đổi. Chữ để nhớ là “dân tộc phản đế”.",
  sai: {
    0: "Tên gần giống nên rất dễ lẫn. Mặt trận nhân dân phản đế là chủ trương của Hội nghị 7/1936.",
    2: "Việt Minh được thành lập theo quyết định của Hội nghị 5/1941.",
    3: "Mặt trận Dân chủ Đông Dương do Hội nghị 3/1938 quyết định thành lập."
  },
  nguon: [{ t: "sach", p: [63], m: "II.3.1", q: "Ngày nay phải thành lập Mặt trận thống nhất dân tộc phản đế Đông Dương" }, { t: "sach", p: [61, 62, 65, 67], m: "II.3.1" }, { t: "sach", p: [51, 53, 54], m: "II.2.1" }]
},
{
  id: "q60", bai: 8, canh: "b8c1", nhan: ["lop", "decuong"], goc: [{ t: "lop", lan: "III", cau: 29 }, { t: "decuong", cau: 26 }], nhanDapAn: "dapAnLop",
  cau: "Một nhóm sinh viên dựng lại chủ trương của Đảng sau cuộc đảo chính Nhật - Pháp ngày 9/3/1945. Cách trình bày nào phù hợp với Chỉ thị ngày 12/3/1945?",
  lc: ["Xác định Nhật là kẻ thù chính trước mắt; phát động cao trào kháng Nhật và chuyển ngay sang Tổng khởi nghĩa do điều kiện đã chín muồi trên cả nước.", "Xác định Nhật là kẻ thù chính trước mắt; đổi khẩu hiệu “Đánh đuổi phátxít Nhật - Pháp”, chủ trương phát động cao trào kháng Nhật sau khi Nhật đầu hàng.", "Xác định Nhật là kẻ thù chính trước mắt; phát động cao trào kháng Nhật, đồng thời giữ nguyên khẩu hiệu “Đánh đuổi phátxít Nhật - Pháp”.", "Xác định Nhật là kẻ thù chính trước mắt; thay khẩu hiệu “Đánh đuổi phátxít Nhật - Pháp” bằng “Đánh đuổi phátxít Nhật” và phát động cao trào kháng Nhật làm tiền đề Tổng khởi nghĩa."],
  dung: 3,
  viSao: "Chỉ thị có đủ ba ý: Nhật là kẻ thù chính trước mắt, đổi khẩu hiệu, phát động cao trào kháng Nhật ngay để làm tiền đề cho tổng khởi nghĩa.",
  sai: {
    0: "Sai ở chữ chuyển ngay. Chỉ thị nhận định điều kiện khởi nghĩa “chưa thực sự chín muồi”.",
    1: "Đổi khẩu hiệu là đúng, nhưng cao trào bắt đầu ngay từ giữa tháng 3/1945, không chờ Nhật đầu hàng.",
    2: "Khẩu hiệu phải đổi, vì Pháp đã bị Nhật lật đổ, kẻ thù trước mắt chỉ còn Nhật."
  },
  ghiChu: "Câu hỏi ghi khẩu hiệu cũ là “Đánh đuổi phátxít Nhật - Pháp”. Sách (PDF 76) ghi là “Đánh đuổi Nhật, Pháp!”. Ý không đổi.",
  nguon: [{ t: "sach", p: [76], m: "II.3.3", q: "Đem khẩu hiệu “Đánh đuổi phát xít Nhật!” thay cho khẩu hiệu “Đánh đuổi Nhật, Pháp!”" }, { t: "sach", p: [75, 77], m: "II.3.3" }, { t: "decuong", p: [7] }]
},
{
  id: "q61", bai: 8, canh: "b8c3", nhan: ["lop"], goc: [{ t: "lop", lan: "III", cau: 22 }], nhanDapAn: "dapAnLop",
  cau: "Vì sao Nhật Bản đầu hàng Đồng minh tháng 8/1945 tạo thời cơ phát động Tổng khởi nghĩa?",
  lc: ["Quân Nhật đã bị giải giáp, bộ máy cai trị chấm dứt hoạt động trên toàn Đông Dương.", "Quân Đồng minh đã tiến vào Đông Dương, trực tiếp phối hợp với lực lượng cách mạng.", "Chính quyền thân Nhật rệu rã trong khi quân Đồng minh chưa tiến vào Đông Dương.", "Khởi nghĩa từng phần đã hoàn tất ở mọi địa phương trước khi Nhật Bản đầu hàng."],
  dung: 2,
  viSao: "Thời cơ nằm giữa hai mốc: kẻ thù cũ đã rệu rã, quân Đồng minh thì chưa tới. Vì vậy phải giành chính quyền thật nhanh.",
  sai: {
    0: "Quân Nhật vẫn còn đóng ở Đông Dương. Việc tước vũ khí là lý do quân Đồng minh chuẩn bị tiến vào.",
    1: "Lúc này họ mới chuẩn bị vào. Đảng chủ trương giành chính quyền trước khi quân Đồng minh tới.",
    3: "Khởi nghĩa từng phần chỉ diễn ra ở những nơi có điều kiện, chưa phải mọi địa phương."
  },
  nguon: [{ t: "sach", p: [79], m: "II.3.4", q: "vấn đề giành chính quyền được đặt ra như một cuộc chạy đua nước rút với quân Đồng minh" }, { t: "sach", p: [80], m: "II.3.4" }]
},
{
  id: "q62", bai: 8, canh: "b8c4", nhan: ["lop"], goc: [{ t: "lop", lan: "III", cau: 5 }], nhanDapAn: "dapAnLop",
  cau: "Hội nghị toàn quốc của Đảng (14 - 15/8/1945) xác định ba nguyên tắc chỉ đạo Tổng khởi nghĩa là gì?",
  lc: ["Chủ động, kiên quyết, linh hoạt.", "Đoàn kết, thống nhất, quyết thắng.", "Bí mật, bất ngờ, nhanh chóng.", "Tập trung, thống nhất, kịp thời."],
  dung: 3,
  viSao: "Tập trung lực lượng vào việc chính, thống nhất mọi phương diện và chỉ huy, kịp thời hành động, không bỏ lỡ cơ hội.",
  sai: {
    0: "Nghe hợp lý với một cuộc khởi nghĩa, nhưng không phải ba nguyên tắc Hội nghị nêu.",
    1: "Chỉ trúng chữ thống nhất.",
    2: "Gần với lối đánh du kích “bí mật, nhanh chóng” trong Chỉ thị lập Đội Việt Nam tuyên truyền giải phóng quân, năm 1944."
  },
  ghiChu: "Trong sách 2025 cũng có câu hỏi cùng nội dung (câu 45, PDF 100 - 101), khác các lựa chọn.",
  nguon: [{ t: "sach", p: [80], m: "II.3.4", q: "Tập trung - tập trung lực lượng vào những việc chính; Thống nhất - thống nhất về mọi phương diện quân sự, chính trị, hành động và chỉ huy; Kịp thời - kịp thời hành động, không bỏ lỡ cơ hội" }, { t: "sach", p: [74], m: "II.3.2" }, { t: "sach", p: [100, 101], m: "C" }, { t: "slide8", p: [28] }]
},
{
  id: "q63", bai: 8, canh: "b8c5", nhan: ["lop"], goc: [{ t: "lop", lan: "III", cau: 17 }], nhanDapAn: "dapAnLop", giuThuTu: true,
  cau: "Những cuộc khởi nghĩa có ý nghĩa quyết định thắng lợi của Cách mạng Tháng Tám trong phạm vi cả nước diễn ra tại các đô thị lớn nào?",
  lc: ["Hà Nội, Huế, Cần Thơ", "Hà Nội, Huế, Đà Nẵng", "Hà Nội, Huế, Sài Gòn", "Hà Nội, Hải Phòng, Sài Gòn"],
  dung: 2,
  viSao: "Ba thành phố nằm ở ba miền, là nơi đặt cơ quan đầu não của kẻ thù: Hà Nội (19/8), Huế (23/8), Sài Gòn (25/8).",
  sai: {
    0: "Thay Sài Gòn bằng Cần Thơ. Ở Nam Kỳ, nơi có ý nghĩa quyết định là Sài Gòn.",
    1: "Thay Sài Gòn bằng Đà Nẵng. Ở miền Trung, sách nêu Huế.",
    3: "Thiếu Huế, nơi dẫn tới việc Bảo Đại tuyên bố thoái vị."
  },
  ghiChu: "Sách (PDF 84) ghi đầy đủ là “ở Hà Nội, Huế, Sài Gòn và các đô thị”.",
  nguon: [{ t: "sach", p: [84], m: "II.3.4", q: "Các cuộc khởi nghĩa ở Hà Nội, Huế, Sài Gòn và các đô thị đập tan các cơ quan đầu não của kẻ thù có ý nghĩa quyết định" }, { t: "sach", p: [83], m: "II.3.4" }]
},
{
  id: "q64", bai: 8, canh: "b8c6", nhan: ["lop"], goc: [{ t: "lop", lan: "III", cau: 16 }], nhanDapAn: "dapAnLop",
  cau: "Cách mạng Tháng Tám năm 1945 làm thay đổi địa vị của đất nước và nhân dân Việt Nam như thế nào?",
  lc: ["Việt Nam độc lập và đã hoàn thành nhiệm vụ cách mạng ruộng đất.", "Việt Nam trở thành quốc gia độc lập, nhân dân từ thân phận nô lệ trở thành người làm chủ.", "Việt Nam độc lập nhưng nhân dân chỉ làm chủ đất nước sau Tổng tuyển cử năm 1946.", "Việt Nam độc lập và bước ngay vào cách mạng xã hội chủ nghĩa trên cả nước."],
  dung: 1,
  viSao: "Câu hỏi có hai vế. Đất nước: từ thuộc địa thành quốc gia độc lập có chủ quyền. Nhân dân: từ thân phận nô lệ lên địa vị người chủ đất nước.",
  sai: {
    0: "Cách mạng Tháng Tám chưa làm cách mạng ruộng đất. Đây là lý do sách nói tính chất dân chủ chưa đầy đủ và sâu sắc.",
    2: "Sách ghi địa vị đó có ngay từ thắng lợi của Cách mạng Tháng Tám, không phải chờ đến Tổng tuyển cử.",
    3: "Sách ghi là mở ra kỷ nguyên độc lập tự do và hướng tới chủ nghĩa xã hội, không phải bước ngay vào."
  },
  nguon: [{ t: "sach", p: [89, 90], m: "II.4", q: "thân phận nô lệ bước lên địa vị người chủ đất nước, có quyền quyết định vận mệnh của mình" }]
},
{
  id: "q65", bai: 8, canh: "b8c7", nhan: ["lop"], goc: [{ t: "lop", lan: "III", cau: 11 }], nhanDapAn: "dapAnLop",
  cau: "Vì sao Đảng kết hợp lực lượng chính trị và lực lượng vũ trang khi chuẩn bị Tổng khởi nghĩa?",
  lc: ["Để kết hợp đấu tranh chính trị, vũ trang và từ khởi nghĩa từng phần tiến lên tổng khởi nghĩa.", "Để lực lượng chính trị giành chính quyền trước, rồi mới xây dựng lực lượng vũ trang.", "Để lực lượng vũ trang giữ vai trò quyết định, lực lượng chính trị chỉ hỗ trợ quân sự.", "Để lực lượng chính trị hoạt động ở đô thị, còn lực lượng vũ trang hoạt động ở nông thôn."],
  dung: 0,
  viSao: "Đây là bài học về phương pháp cách mạng: hai lực lượng cùng xây dựng, cùng đấu tranh, đi từ khởi nghĩa từng phần tới tổng khởi nghĩa.",
  sai: {
    1: "Hai lực lượng được xây dựng song song. Đội Việt Nam tuyên truyền giải phóng quân có từ năm 1944, trước Tổng khởi nghĩa.",
    2: "Sách gọi lực lượng chính trị là lực lượng cơ bản và có ý nghĩa quyết định trong tổng khởi nghĩa, không phải chỉ hỗ trợ.",
    3: "Không chia theo địa bàn. Tổng khởi nghĩa nổ ra ở cả nông thôn và thành thị, có cả đội vũ trang tuyên truyền trong đô thị."
  },
  nguon: [{ t: "sach", p: [91], m: "II.4", q: "ra sức xây dựng lực lượng chính trị và lực lượng vũ trang, kết hợp đấu tranh chính trị với đấu tranh vũ trang" }, { t: "sach", p: [71, 74], m: "II.3.2" }, { t: "sach", p: [78], m: "II.3.3" }]
},
{
  id: "q66", bai: 8, canh: "b8c7", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [94], cau: 14 }], nhanDapAn: "dapAnAI", giuThuTu: true,
  cau: "Để đi tới thắng lợi của Cách mạng Tháng Tám năm 1945, cách mạng Việt Nam đã trả qua bao nhiêu cao trào cách mạng rộng lớn?",
  lc: ["2", "3", "4", "5"],
  dung: 1,
  viSao: "Ba cao trào trong 15 năm: 1930-1931, 1936-1939 và 1939-1945.",
  sai: {
    0: "Thường do quên cao trào 1936-1939, vì lúc đó đấu tranh công khai, hợp pháp.",
    2: "Có thể do tính thêm thời gian khôi phục phong trào 1932-1935, hoặc tách riêng cao trào kháng Nhật năm 1945.",
    3: "Không có căn cứ trong sách."
  },
  ghiChu: "Câu gốc in “đã trả qua”, có lẽ là lỗi in của chữ trải qua.",
  nguon: [{ t: "sach", p: [87], m: "II.3.4", q: "trực tiếp là cao trào vận động giải phóng dân tộc 1939-1945" }, { t: "sach", p: [94], m: "C" }, { t: "sach", p: [47, 49], m: "II.1.3" }, { t: "sach", p: [79], m: "II.3.3" }]
},
{
  id: "q67", bai: 8, canh: "b8c1", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [95], cau: 19 }], nhanDapAn: "dapAnAI", giuThuTu: true,
  cau: "Ngay sau khi Nhật đảo chính Pháp (09/3/1945), Đảng ta xác định kẻ thù cụ thể, trước mắt và duy nhất của nhân dân Đông Dương là đối tượng nào?",
  lc: ["Thực dân Pháp", "Phát xít Nhật", "Thực dân Pháp và phát xít Nhật", "Phong kiến phản động"],
  dung: 1,
  viSao: "Pháp đã bị Nhật truất quyền, Nhật chiếm hẳn Đông Dương. Chữ duy nhất trong câu hỏi cũng loại đáp án có hai kẻ thù.",
  sai: {
    0: "Pháp đã mất quyền thống trị sau đêm 9/3/1945.",
    2: "Đúng với trước đảo chính. Hội nghị 5/1941 nêu kẻ thù là đế quốc phát xít Pháp - Nhật.",
    3: "Chính phủ bù nhìn thân Nhật là tay sai, không phải kẻ thù chính được nêu trong Chỉ thị."
  },
  nguon: [{ t: "sach", p: [76], m: "II.3.3", q: "kẻ thù cụ thể trước mắt - duy nhất của nhân dân Đông Dương" }, { t: "sach", p: [66], m: "II.3.1" }, { t: "sach", p: [75], m: "II.3.3" }]
},
{
  id: "q68", bai: 8, canh: "b8c2", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [101, 102], cau: 49 }], nhanDapAn: "dapAnAI", giuThuTu: true,
  cau: "Hội nghị nào chủ trương thống nhất các lực lượng vũ trang thành Việt Nam giải phóng quân, phát triển lực lượng bán vũ trang và xây dựng bảy chiến khu trong cả nước?",
  lc: ["Hội nghị Ban Chấp hành Trung ương Đảng tháng 11/1940", "Hội nghị Ban Chấp hành Trung ương Đảng tháng 5/1941", "Hội nghị toàn quốc của Đảng tháng 8/1945", "Hội nghị quân sự cách mạng Bắc Kỳ (5/1945)"],
  dung: 3,
  viSao: "Thống nhất quân đội và lập chiến khu là việc quân sự. Hội nghị họp ngày 15/5/1945 tại Hiệp Hòa (Bắc Giang), trong cao trào kháng Nhật.",
  sai: {
    0: "Hội nghị 11/1940 quyết định duy trì lực lượng vũ trang Bắc Sơn, chưa có Việt Nam giải phóng quân.",
    1: "Hội nghị 5/1941 quyết định chuẩn bị khởi nghĩa vũ trang và lập Việt Minh.",
    2: "Hội nghị 8/1945 quyết định Tổng khởi nghĩa, lúc đó đã có Giải phóng quân."
  },
  nguon: [{ t: "sach", p: [77], m: "II.3.3", q: "thống nhất các lực lượng vũ trang sẵn có thành Việt Nam giải phóng quân; xây dựng bảy chiến khu chống Nhật trong cả nước" }, { t: "sach", p: [64, 66, 67], m: "II.3.1" }, { t: "sach", p: [80, 82], m: "II.3.4" }]
},
{
  id: "q69", bai: 8, canh: "b8c6", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [101], cau: 47 }], nhanDapAn: "dapAnAI",
  cau: "Tác phẩm nào là “kết quả của bao nhiêu hy vọng, gắng sức và tin tưởng của hơn hai mươi triệu nhân dân Việt Nam”?",
  lc: ["Đường cách mệnh", "Bản án chế độ thực dân Pháp", "Vấn đề dân cày", "Tuyên ngôn độc lập"],
  dung: 3,
  viSao: "Câu này nói về bản Tuyên ngôn Độc lập do Hồ Chí Minh soạn thảo tại nhà số 48 phố Hàng Ngang, đọc ngày 2/9/1945.",
  sai: {
    0: "Sách của Nguyễn Ái Quốc, năm 1927, dùng để huấn luyện cán bộ.",
    1: "Tác phẩm của Nguyễn Ái Quốc tố cáo chế độ thực dân, ra đời trước khi có Đảng.",
    2: "Sách của Trường Chinh và Võ Nguyên Giáp, viết trong thời kỳ 1936-1939."
  },
  nguon: [{ t: "sach", p: [85], m: "II.3.4", q: "Bản Tuyên ngôn Độc lập là kết quả của bao nhiêu hy vọng, gắng sức và tin tưởng của hơn hai mươi triệu nhân dân Việt Nam" }, { t: "sach", p: [86], m: "II.3.4" }, { t: "sach", p: [35, 36], m: "I.2" }, { t: "sach", p: [56, 58], m: "II.2.2" }]
},
{
  id: "q70", bai: 8, canh: "b8c7", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [102], cau: 50 }], nhanDapAn: "dapAnAI",
  cau: "Cách mạng Tháng Tám thành công để lại cho Đảng và nhân dân Việt Nam nhiều kinh nghiệm quý báu nào?",
  lc: ["Kinh nghiệm về chỉ đạo chiến lược, xây dựng lực lượng, phương pháp cách mạng và xây dựng Đảng", "Kinh nghiệm về xây dựng lực lượng, phương pháp cách mạng, xây dựng Đảng", "Kinh nghiệm về đoàn kết quốc tế, xây dựng Đảng, xây dựng chính quyền", "Kinh nghiệm về xây dựng kinh tế, chính trị, quân sự"],
  dung: 0,
  viSao: "Sách nêu đủ bốn bài học theo thứ tự: chỉ đạo chiến lược, xây dựng lực lượng, phương pháp cách mạng, xây dựng Đảng.",
  sai: {
    1: "Gần đúng nhưng thiếu bài học đầu tiên là chỉ đạo chiến lược: giương cao ngọn cờ giải phóng dân tộc.",
    2: "Chỉ trúng xây dựng Đảng. Đoàn kết quốc tế và xây dựng chính quyền không nằm trong bốn bài học này.",
    3: "Đây là các lĩnh vực chung, không phải cách sách chia bài học."
  },
  nguon: [{ t: "sach", p: [90], m: "II.4", q: "Thứ nhất, về chỉ đạo chiến lược, phải giương cao ngọn cờ giải phóng dân tộc" }, { t: "sach", p: [91], m: "II.4" }]
},
{
  id: "q71", bai: 8, canh: "b8c7", nhan: ["ai"], goc: [], nhanDapAn: "dapAnAI",
  cau: "Vì sao sách nói Cách mạng Tháng Tám có tính chất dân chủ nhưng chưa đầy đủ và sâu sắc?",
  lc: ["Vì chưa xóa bỏ được chế độ quân chủ phong kiến ở Việt Nam.", "Vì chưa lập được chính quyền nhà nước dân chủ nhân dân.", "Vì chưa làm cách mạng ruộng đất, chưa thực hiện người cày có ruộng.", "Vì chưa tập hợp được lực lượng của toàn dân tộc trong một mặt trận rộng rãi."],
  dung: 2,
  viSao: "Cách mạng Tháng Tám tập trung vào nhiệm vụ hàng đầu là giải phóng dân tộc. Quan hệ giữa địa chủ và nông dân nói chung vẫn như cũ.",
  sai: {
    0: "Cách mạng đã xóa bỏ chế độ quân chủ phong kiến. Cái chưa xóa được là chế độ phong kiến chiếm hữu ruộng đất.",
    1: "Ngược lại, cách mạng đã xây dựng chính quyền nhà nước dân chủ nhân dân đầu tiên ở Việt Nam.",
    3: "Lực lượng cách mạng bao gồm toàn dân tộc, đoàn kết trong Mặt trận Việt Minh."
  },
  nguon: [{ t: "sach", p: [89], m: "II.4", q: "Chính vì thế Cách mạng Tháng Tám có tính chất dân chủ, nhưng tính chất đó chưa được đầy đủ và sâu sắc" }, { t: "sach", p: [88], m: "II.4" }]
},
{
  id: "q72", bai: 9, canh: "b9c5", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 1 }], nhanDapAn: "dapAnLop",
  cau: "Ai gửi thư cho đồng bào Nam Bộ ngày 26/9/1945?",
  lc: ["Phạm Văn Đồng", "Lê Văn Lương", "Trường Chinh", "Hồ Chí Minh"],
  dung: 3,
  viSao: "Ba ngày sau khi Pháp nổ súng ở Sài Gòn, Chủ tịch Hồ Chí Minh gửi thư, hứa Chính phủ và cả nước sẽ hết sức giúp Nam Bộ.",
  sai: {
    0: "Phạm Văn Đồng gắn với một việc khác: dẫn đầu phái đoàn sang Paris ngày 31/5/1946.",
    1: "Lê Văn Lương gắn với Đại hội II (2/1951), trình bày báo cáo về Tổ chức và Điều lệ Đảng.",
    2: "Trường Chinh là tác giả Kháng chiến nhất định thắng lợi (8/1947), không phải bức thư này."
  },
  nguon: [{ t: "sach", p: [109], m: "2.I.1.2", q: "Trong thư gửi đồng bào Nam bộ vào ngày 26/9, Chủ tịch Hồ Chí Minh nêu rõ" }, { t: "sach", p: [112, 114, 117], m: undefined }]
},
{
  id: "q73", bai: 9, canh: "b9c5", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 2 }], nhanDapAn: "dapAnLop",
  cau: "Ủy ban kháng chiến Nam Bộ lập bao nhiêu mặt trận ở ngoại thành Sài Gòn – Chợ Lớn – Gia Định?",
  lc: ["Năm", "Ba", "Hai", "Bốn"],
  dung: 3,
  viSao: "Ủy ban kháng chiến Nam Bộ lập bốn mặt trận ở ngoại thành để vây, ngăn quân Pháp đánh rộng ra.",
  sai: {
    0: "Sách ghi bốn, không phải năm. Câu này chỉ cần nhớ đúng con số.",
    1: "Dễ nhầm với ba lực lượng trong Chính phủ liên hiệp (Việt Minh, Việt Cách, Việt Quốc).",
    2: "Sách ghi bốn mặt trận, hai là chưa đủ."
  },
  nguon: [{ t: "sach", p: [109], m: "2.I.1.2", q: "Ủy ban kháng chiến Nam bộ thành lập bốn mặt trận, ngăn không cho quân địch đánh ra vùng ngoại thành" }, { t: "sach", p: [110], m: "2.I.1.2" }]
},
{
  id: "q74", bai: 9, canh: "b9c5", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 3 }], nhanDapAn: "dapAnLop",
  cau: "Việc lập các mặt trận ở ngoại thành Sài Gòn năm 1945 nhằm mục đích gì?",
  lc: ["Ngăn không cho quân địch đánh ra vùng ngoại thành", "Giải phóng các tỉnh ven biển miền Trung", "Mở rộng quan hệ thông thương với Trung Quốc", "Bảo vệ cơ quan đầu não ở Việt Bắc"],
  dung: 0,
  viSao: "Các mặt trận đặt ở ngoại thành Sài Gòn - Chợ Lớn - Gia Định, nhằm giữ chân quân Pháp trong thành phố.",
  sai: {
    1: "Các mặt trận này nằm quanh Sài Gòn, không ở miền Trung.",
    2: "Mở đường thông thương với Trung Quốc là một mục đích của Chiến dịch Biên giới năm 1950.",
    3: "Bảo vệ cơ quan đầu não ở Việt Bắc là chuyện của Chiến dịch Việt Bắc năm 1947."
  },
  nguon: [{ t: "sach", p: [109], m: "2.I.1.2", q: "ngăn không cho quân địch đánh ra vùng ngoại thành" }, { t: "sach", p: [115, 116], m: "2.I.2.1" }]
},
{
  id: "q75", bai: 9, canh: "b9c6", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 4 }], nhanDapAn: "dapAnLop",
  cau: "Ngoài Việt Minh và Việt Quốc, lực lượng nào có đại diện tham gia Chính phủ liên hiệp khi Chính phủ lâm thời được cải tổ?",
  lc: ["Liên Việt", "Đông Dương Đại hội", "Mặt trận Dân chủ Đông Dương", "Việt Cách"],
  dung: 3,
  viSao: "Chính phủ liên hiệp có đại diện của ba lực lượng: Việt Minh, Việt Cách và Việt Quốc. Câu hỏi đã nêu hai, còn lại là Việt Cách.",
  sai: {
    0: "Liên Việt tới 29/5/1946 mới thành lập. Đây là tổ chức mặt trận để đoàn kết, không phải đảng phái theo quân Tưởng.",
    1: "Đông Dương Đại hội là cuộc vận động năm 1936, không phải một lực lượng năm 1945.",
    2: "Mặt trận Dân chủ Đông Dương thuộc thời kỳ 1936-1939."
  },
  nguon: [{ t: "sach", p: [110], m: "2.I.1.2", q: "có sự tham gia của đại diện ba lực lượng chính trị (Việt Minh, Việt Cách và Việt Quốc)" }, { t: "sach", p: [108], m: "2.I.1.2" }, { t: "sach", p: [54, 55], m: undefined }]
},
{
  id: "q76", bai: 9, canh: "b9c7", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 5 }], nhanDapAn: "dapAnLop",
  cau: "Ai đại diện Chính phủ Pháp ký Hiệp định Sơ bộ tại Hà Nội?",
  lc: ["De Castries", "Bidault", "Jean Sainteny", "H. Navarre"],
  dung: 2,
  viSao: "Ngày 6/3/1946, Jean Sainteny thay mặt Chính phủ Pháp ký với Chủ tịch Hồ Chí Minh.",
  sai: {
    0: "De Castries là tướng chỉ huy ở Điện Biên Phủ, bị bắt sống ngày 7/5/1954.",
    1: "Bidault là tên gắn với Chính phủ Pháp đã mời Chủ tịch Hồ Chí Minh sang thăm năm 1946, không phải người ký Hiệp định.",
    3: "H. Navarre sang làm Tổng chỉ huy quân Pháp từ tháng 5/1953."
  },
  nguon: [{ t: "sach", p: [111], m: "2.I.1.2", q: "đàm phán và ký với đại diện Chính phủ Pháp tại Hà Nội là Jean Sainteny bản Hiệp định sơ bộ" }, { t: "sach", p: [112], m: "2.I.1.2" }, { t: "sach", p: [120, 121], m: "2.I.3.3" }]
},
{
  id: "q77", bai: 9, canh: "b9c8", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 6 }], nhanDapAn: "dapAnLop",
  cau: "Hội nghị trù bị Việt – Pháp tháng 4 và tháng 5/1946 diễn ra ở đâu?",
  lc: ["Đà Lạt", "Paris", "Hà Nội", "Genève"],
  dung: 0,
  viSao: "Hội nghị trù bị họp ở Đà Lạt từ ngày 19/4 đến ngày 11/5/1946, trước khi phái đoàn ta sang Pháp.",
  sai: {
    1: "Paris là nơi phái đoàn lên đường tới ngày 31/5/1946, sau hội nghị trù bị.",
    2: "Hà Nội là nơi ký Hiệp định Sơ bộ ngày 6/3/1946.",
    3: "Genève là nơi họp về Đông Dương năm 1954."
  },
  nguon: [{ t: "sach", p: [112], m: "2.I.1.2", q: "đại diện của hai bên tiếp tục xúc tiến hội đàm tại Hội nghị trù bị Đà Lạt (từ ngày 19/4 đến ngày 11/5/1946)" }, { t: "sach", p: [111], m: "2.I.1.2" }, { t: "sach", p: [121], m: "2.I.3.3" }]
},
{
  id: "q78", bai: 9, canh: "b9c8", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 7 }], nhanDapAn: "dapAnLop",
  cau: "Ai dẫn đầu đoàn Việt Nam lên đường sang Paris ngày 31/5/1946?",
  lc: ["Lê Văn Lương", "Hồ Chí Minh", "Phạm Văn Đồng", "Trường Chinh"],
  dung: 2,
  viSao: "Phạm Văn Đồng dẫn đầu phái đoàn Chính phủ. Câu này rất dễ chọn nhầm Hồ Chí Minh.",
  sai: {
    0: "Lê Văn Lương gắn với báo cáo về Tổ chức và Điều lệ Đảng ở Đại hội II.",
    1: "Hồ Chí Minh cũng sang Pháp ngay sau đó, nhưng là đi thăm theo lời mời của Chính phủ Pháp, không dẫn đầu phái đoàn đàm phán.",
    3: "Trường Chinh không có mặt trong sự kiện này theo sách."
  },
  nguon: [{ t: "sach", p: [112], m: "2.I.1.2", q: "phái đoàn Chính phủ Việt Nam Dân chủ Cộng hòa do Thủ tướng Phạm Văn Đồng dẫn đầu đã lên đường sang Paris" }, { t: "sach", p: [117], m: "2.I.3.1" }]
},
{
  id: "q79", bai: 9, canh: "b9c8", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 8 }], nhanDapAn: "dapAnLop",
  cau: "Hội nghị Việt – Pháp khai mạc ngày 6/7/1946 mang tên gì?",
  lc: ["Paris", "Genève", "Fontainebleau", "Đà Lạt"],
  dung: 2,
  viSao: "Hội nghị Fontainebleau khai mạc ngày 6/7/1946 và không đạt kết quả nào, vì Pháp không từ bỏ thái độ thực dân.",
  sai: {
    0: "Đàm phán ở Paris về kết thúc chiến tranh bắt đầu từ năm 1968, với Mỹ chứ không phải với Pháp.",
    1: "Hội nghị Genève khai mạc ngày 8/5/1954.",
    3: "Đà Lạt là hội nghị trù bị, họp trước đó vào tháng 4 và tháng 5/1946."
  },
  nguon: [{ t: "sach", p: [112], m: "2.I.1.2", q: "Ngày 6/7/1946, Hội nghị Fontainebleau được tổ chức giữa Việt Nam và Pháp" }, { t: "sach", p: [121], m: "2.I.3.3" }, { t: "sach", p: [139], m: "2.II.2.3" }]
},
{
  id: "q80", bai: 9, canh: "b9c7", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 10 }], nhanDapAn: "dapAnLop",
  cau: "Chỉ thị nào được ban hành ngày 9/3/1946, sau khi ký Hiệp định Sơ bộ?",
  lc: ["Kháng chiến kiến quốc", "Hòa để tiến", "Tình hình và chủ trương", "Toàn dân kháng chiến"],
  dung: 1,
  viSao: "Nhiều người thắc mắc vì sao lại ký với Pháp. Chỉ thị Hòa để tiến ra ngày 9/3/1946 để giải thích chủ trương này.",
  sai: {
    0: "Kháng chiến kiến quốc ra ngày 25/11/1945, trước đó hơn ba tháng.",
    2: "Tình hình và chủ trương ra ngày 3/3/1946, tức là trước khi ký, để chọn hướng hòa hoãn. Hai chỉ thị chỉ cách nhau vài ngày nên rất dễ lẫn.",
    3: "Toàn dân kháng chiến ra ngày 12/12/1946, khi không còn hòa hoãn được nữa."
  },
  nguon: [{ t: "sach", p: [111], m: "2.I.1.2", q: "ngày 9/3/1946, Thường vụ Trung ương Đảng ra Chỉ thị Hòa để tiến" }, { t: "sach", p: [114], m: "2.I.2.1" }]
},
{
  id: "q81", bai: 10, canh: "b10c2", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 11 }], nhanDapAn: "dapAnLop",
  cau: "Văn kiện nào ra đời ngày 12/12/1946?",
  lc: ["Lời kêu gọi toàn quốc kháng chiến", "Chỉ thị Kháng chiến kiến quốc", "Chỉ thị Hòa để tiến", "Chỉ thị Toàn dân kháng chiến"],
  dung: 3,
  viSao: "Chỉ thị Toàn dân kháng chiến ra ngày 12/12/1946, trước Lời kêu gọi của Chủ tịch Hồ Chí Minh đúng một tuần.",
  sai: {
    0: "Lời kêu gọi toàn quốc kháng chiến là ngày 19/12/1946. Cùng tháng 12 nên dễ lẫn.",
    1: "Chỉ thị Kháng chiến kiến quốc là ngày 25/11/1945.",
    2: "Chỉ thị Hòa để tiến là ngày 9/3/1946, khi ta còn tạm hòa hoãn với Pháp."
  },
  nguon: [{ t: "sach", p: [114], m: "2.I.2.1", q: "Chỉ thị Toàn dân kháng chiến (ngày 12/12/1946), Lời kêu gọi toàn quốc kháng chiến của Chủ tịch Hồ Chí Minh (ngày 19/12/1946)" }]
},
{
  id: "q82", bai: 10, canh: "b10c4", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 12 }], nhanDapAn: "dapAnLop",
  cau: "Trong những năm 1947–1950, cơ quan nào được thành lập ở các cấp để tổ chức kháng chiến và quản lý hành chính?",
  lc: ["Ủy ban kháng chiến hành chính", "Hội đồng cung cấp mặt trận", "Ủy ban chi viện tiền tuyến", "Ủy ban Dân tộc giải phóng"],
  dung: 0,
  viSao: "Tên cơ quan ghép đúng hai việc trong câu hỏi: kháng chiến và hành chính.",
  sai: {
    1: "Hội đồng cung cấp mặt trận lập trong Đông Xuân 1953-1954, để cung cấp cho tiền tuyến.",
    2: "Ủy ban chi viện tiền tuyến cũng lập để phục vụ Chiến dịch Điện Biên Phủ.",
    3: "Ủy ban Dân tộc giải phóng gắn với Cách mạng Tháng Tám năm 1945."
  },
  nguon: [{ t: "sach", p: [115], m: "2.I.2.1", q: "thành lập Ủy ban kháng chiến hành chính các cấp" }, { t: "sach", p: [120], m: "2.I.3.3" }, { t: "sach", p: [84], m: undefined }]
},
{
  id: "q83", bai: 10, canh: "b10c4", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 13 }], nhanDapAn: "dapAnLop",
  cau: "Ba tính chất của nền văn hóa mới mà Đảng chủ trương xây dựng trong kháng chiến chống Pháp là gì?",
  lc: ["Dân tộc, khoa học, đại chúng", "Dân tộc, khoa học, hiện đại", "Dân chủ, khoa học, nhân dân", "Dân tộc, dân chủ, đại chúng"],
  dung: 0,
  viSao: "Ba tính chất được sách ghi theo thứ tự: dân tộc, khoa học, đại chúng.",
  sai: {
    1: "Đúng hai phần đầu. Sách không ghi hiện đại.",
    2: "Chỉ đúng khoa học. Dân chủ, nhân dân nghe quen vì có trong tên gọi chế độ dân chủ nhân dân.",
    3: "Thiếu khoa học. Dân tộc, dân chủ là tính chất của cách mạng, không phải của nền văn hóa mới."
  },
  nguon: [{ t: "sach", p: [115], m: "2.I.2.1", q: "xây dựng nền văn hóa mới với tính chất dân tộc, khoa học, đại chúng" }]
},
{
  id: "q84", bai: 10, canh: "b10c4", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 14 }], nhanDapAn: "dapAnLop",
  cau: "Bên cạnh bộ đội chủ lực và bộ đội địa phương, lực lượng nào hợp thành ba thứ quân?",
  lc: ["Dân quân du kích", "Dân công hỏa tuyến", "Thanh niên xung phong", "Công an nhân dân"],
  dung: 0,
  viSao: "Ba thứ quân gồm bộ đội chủ lực, bộ đội địa phương và dân quân du kích.",
  sai: {
    1: "Dân công làm nhiệm vụ phục vụ chiến đấu, không phải một trong ba thứ quân.",
    2: "Thanh niên xung phong không nằm trong cách chia ba thứ quân của sách.",
    3: "Công an nhân dân được sách kể riêng, bên cạnh ba thứ quân."
  },
  nguon: [{ t: "sach", p: [115], m: "2.I.2.1", q: "lực lượng vũ trang ba thứ quân (gồm bộ đội chủ lực, bộ đội địa phương, dân quân du kích) và lực lượng Công an nhân dân Việt Nam" }]
},
{
  id: "q85", bai: 10, canh: "b10c5", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 15 }], nhanDapAn: "dapAnLop",
  cau: "Từ cuối năm 1948 đến đầu năm 1949, ngoài Lào và Campuchia, Đảng chủ trương tăng cường phối hợp chiến đấu với quân dân nước nào?",
  lc: ["Thái Lan", "Trung Quốc", "Liên Xô", "Ấn Độ"],
  dung: 1,
  viSao: "Cùng với Lào và Campuchia, sách nêu Trung Quốc, nước có chung đường biên giới phía Bắc với ta.",
  sai: {
    0: "Sách không nêu Thái Lan trong chủ trương này.",
    2: "Liên Xô công nhận và giúp đỡ ta từ đầu năm 1950, không phải nơi phối hợp chiến đấu.",
    3: "Sách không nêu Ấn Độ trong chủ trương này."
  },
  nguon: [{ t: "sach", p: [116], m: "2.I.2.1", q: "tăng cường phối hợp chiến đấu với quân, dân Lào, Campuchia và Trung Quốc" }, { t: "sach", p: [115], m: "2.I.2.1" }]
},
{
  id: "q86", bai: 10, canh: "b10c5", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 16 }], nhanDapAn: "dapAnLop",
  cau: "Hai tỉnh nào thuộc địa bàn tiến công được xác định khi quyết định mở Chiến dịch Biên giới tháng 6/1950?",
  lc: ["Cao Bằng và Lạng Sơn", "Cao Bằng và Bắc Kạn", "Lạng Sơn và Thái Nguyên", "Thái Nguyên và Tuyên Quang"],
  dung: 0,
  viSao: "Chiến dịch đánh dọc tuyến biên giới Việt - Trung, thuộc tỉnh Cao Bằng và Lạng Sơn.",
  sai: {
    1: "Đúng một nửa. Bắc Kạn không được sách nêu trong địa bàn này.",
    2: "Đúng một nửa. Thái Nguyên nằm trong vùng an toàn khu, ở phía trong.",
    3: "Đây là hai tỉnh có an toàn khu của Trung ương ở Việt Bắc, không phải hướng tiến công."
  },
  nguon: [{ t: "sach", p: [116], m: "2.I.2.1", q: "tiến công địch dọc tuyến biên giới Việt - Trung thuộc tỉnh Cao Bằng và Lạng Sơn" }]
},
{
  id: "q87", bai: 11, canh: "b11c1", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 17 }], nhanDapAn: "dapAnLop",
  cau: "Ai trình bày báo cáo về Tổ chức và Điều lệ Đảng tại Đại hội II?",
  lc: ["Trường Chinh", "Hồ Chí Minh", "Phạm Văn Đồng", "Lê Văn Lương"],
  dung: 3,
  viSao: "Đại hội II có ba báo cáo chính. Báo cáo về Tổ chức và Điều lệ Đảng là của Lê Văn Lương.",
  sai: {
    0: "Trường Chinh trình bày báo cáo về đường lối cách mạng: hoàn thành giải phóng dân tộc, phát triển dân chủ nhân dân, tiến tới chủ nghĩa xã hội.",
    1: "Hồ Chí Minh trình bày Báo cáo chính trị.",
    2: "Phạm Văn Đồng không có trong ba người trình bày báo cáo mà sách nêu."
  },
  nguon: [{ t: "sach", p: [117], m: "2.I.3.1", q: "Báo cáo về “Tổ chức và Điều lệ Đảng” của Lê Văn Lương" }]
},
{
  id: "q88", bai: 11, canh: "b11c1", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 18 }], nhanDapAn: "dapAnLop",
  cau: "Báo cáo chính trị tại Đại hội II rút ra bài học từ bao nhiêu năm hoạt động của Đảng?",
  lc: ["19 năm", "24 năm", "15 năm", "21 năm"],
  dung: 3,
  viSao: "Đảng ra đời đầu năm 1930, Đại hội II họp tháng 2/1951, tức là 21 năm.",
  sai: {
    0: "19 là số ủy viên chính thức của Ban Chấp hành Trung ương được bầu ở Đại hội II, không phải số năm.",
    1: "24 năm sẽ là năm 1954, sau Đại hội II ba năm.",
    2: "15 năm là quãng từ 1930 tới Cách mạng Tháng Tám 1945."
  },
  nguon: [{ t: "sach", p: [117], m: "2.I.3.1", q: "rút ra bài học trong 21 năm hoạt động của Đảng" }, { t: "sach", p: [22, 23], m: undefined }]
},
{
  id: "q89", bai: 11, canh: "b11c1", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 19 }], nhanDapAn: "dapAnLop",
  cau: "Tại Đại hội II, ai được bầu lại làm Tổng Bí thư?",
  lc: ["Hồ Chí Minh", "Trường Chinh", "Lê Duẩn", "Lê Văn Lương"],
  dung: 1,
  viSao: "Trường Chinh đang là Tổng Bí thư và được bầu lại. Hồ Chí Minh được bầu làm Chủ tịch Đảng.",
  sai: {
    0: "Hồ Chí Minh giữ chức Chủ tịch Đảng. Hai chức khác nhau nên rất dễ nhầm.",
    2: "Lê Duẩn được bầu làm Bí thư Thứ nhất ở Đại hội III, năm 1960.",
    3: "Lê Văn Lương trình bày báo cáo về Tổ chức và Điều lệ Đảng."
  },
  nguon: [{ t: "sach", p: [117], m: "2.I.3.1", q: "Hồ Chí Minh được bầu làm Chủ tịch Đảng và đồng chí Trường Chinh được bầu lại làm Tổng Bí thư" }, { t: "sach", p: [128, 129], m: "2.II.1.2" }]
},
{
  id: "q90", bai: 11, canh: "b11c2", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 20 }], nhanDapAn: "dapAnLop",
  cau: "Theo Chính cương năm 1951, ngoài bốn giai cấp, những ai còn thuộc động lực cách mạng?",
  lc: ["Thân hào ở nông thôn thuộc mọi khuynh hướng", "Những thân sĩ (thân hào, địa chủ) yêu nước và tiến bộ", "Toàn bộ địa chủ trong cả nước", "Những người thuộc phong kiến phản động"],
  dung: 1,
  viSao: "Động lực gồm công nhân, nông dân, tiểu tư sản, tư sản dân tộc, thêm những thân sĩ yêu nước và tiến bộ.",
  sai: {
    0: "Không phải thân hào thuộc mọi khuynh hướng. Điều kiện là yêu nước và tiến bộ.",
    2: "Chỉ những địa chủ yêu nước và tiến bộ, không phải toàn bộ địa chủ.",
    3: "Phong kiến phản động là đối tượng phụ của cách mạng, không phải động lực."
  },
  nguon: [{ t: "sach", p: [118], m: "2.I.3.1", q: "ngoài ra còn có những thân sĩ (thân hào, địa chủ) yêu nước và tiến bộ" }]
},
{
  id: "q91", bai: 11, canh: "b11c4", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 21 }], nhanDapAn: "dapAnLop",
  cau: "Chiến dịch nào được mở vào tháng 12/1951?",
  lc: ["Biên giới", "Việt Bắc", "Hòa Bình", "Tây Bắc"],
  dung: 2,
  viSao: "Chiến dịch Hòa Bình mở tháng 12/1951, trước Chiến dịch Tây Bắc gần một năm.",
  sai: {
    0: "Chiến dịch Biên giới là năm 1950.",
    1: "Chiến dịch Việt Bắc là thu đông năm 1947.",
    3: "Chiến dịch Tây Bắc là từ tháng 10 đến tháng 12 năm 1952. Cùng có tháng 12 nhưng khác năm."
  },
  nguon: [{ t: "sach", p: [118], m: "2.I.3.2", q: "Chiến dịch Hòa Bình (tháng 12/1951) và Chiến dịch Tây Bắc (từ tháng 10 đến tháng 12 năm 1952)" }, { t: "sach", p: [115, 116], m: "2.I.2.1" }]
},
{
  id: "q92", bai: 11, canh: "b11c4", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 22 }], nhanDapAn: "dapAnLop",
  cau: "Hủa Phăn và Xiêng Khoảng thuộc địa bàn nào khi Việt Nam phối hợp với cách mạng Lào mở chiến dịch năm 1953?",
  lc: ["Trung Lào", "Đông Bắc Campuchia", "Hạ Lào", "Thượng Lào"],
  dung: 3,
  viSao: "Sách ghi chiến dịch Thượng Lào gồm tỉnh Hủa Phăn và Xiêng Khoảng.",
  sai: {
    0: "Trung Lào là hướng mở vào tháng 12/1953, để kéo dãn lực lượng địch.",
    1: "Đông Bắc Campuchia cũng là hướng đánh nghi binh cuối năm 1953.",
    2: "Hạ Lào là hướng đánh cùng với Đông Bắc Campuchia, tháng 12/1953."
  },
  nguon: [{ t: "sach", p: [119], m: "2.I.3.2", q: "mở chiến dịch Thượng Lào (gồm tỉnh Hủa Phăn và Xiêng Khoảng)" }, { t: "sach", p: [120], m: "2.I.3.3" }]
},
{
  id: "q93", bai: 11, canh: "b11c3", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 23 }], nhanDapAn: "dapAnLop",
  cau: "Hội nghị Trung ương tháng 4/1952 xác định công tác trọng tâm trong xây dựng Đảng và quân đội là gì?",
  lc: ["Tăng gia sản xuất, thực hành tiết kiệm", "Giảm tô, giảm tức", "Cải cách thuế khóa, tài chính", "Chỉnh Đảng, chỉnh quân"],
  dung: 3,
  viSao: "Hội nghị Trung ương lần thứ ba (4/1952) đề ra công tác chỉnh Đảng, chỉnh quân.",
  sai: {
    0: "Tăng gia, tiết kiệm là cuộc vận động về kinh tế, làm cùng thời gian đó.",
    1: "Triệt để giảm tô, giảm tức được phát động từ đầu năm 1953.",
    2: "Chấn chỉnh thuế khóa, tài chính là việc về kinh tế, không phải xây dựng Đảng và quân đội."
  },
  nguon: [{ t: "sach", p: [119], m: "2.I.3.2", q: "“chỉnh Đảng, chỉnh quân”, xác định đây là nhiệm vụ trọng tâm của công tác xây dựng Đảng, xây dựng quân đội" }]
},
{
  id: "q94", bai: 11, canh: "b11c4", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 25 }], nhanDapAn: "dapAnLop",
  cau: "Tháng 5/1953, Pháp cử ai làm Tổng chỉ huy quân đội viễn chinh ở Đông Dương?",
  lc: ["Jean Sainteny", "H. Navarre", "De Castries", "Bidault"],
  dung: 1,
  viSao: "Navarre sang Đông Dương tháng 5/1953, tới tháng 7 thì vạch ra kế hoạch mang tên mình.",
  sai: {
    0: "Jean Sainteny là người ký Hiệp định Sơ bộ năm 1946.",
    2: "De Castries chỉ huy tập đoàn cứ điểm Điện Biên Phủ, dưới quyền Navarre.",
    3: "Bidault gắn với Chính phủ Pháp năm 1946."
  },
  nguon: [{ t: "sach", p: [120], m: "2.I.3.3", q: "tháng 5/1953, Pháp cử tướng H. Navarre sang làm Tổng chỉ huy quân đội viễn chinh Pháp ở Đông Dương" }, { t: "sach", p: [111, 112], m: "2.I.1.2" }, { t: "sach", p: [121], m: "2.I.3.3" }]
},
{
  id: "q95", bai: 11, canh: "b11c4", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 26 }], nhanDapAn: "dapAnLop",
  cau: "Trong Đông Xuân 1953–1954, ta muốn buộc đối phương điều chỉnh lực lượng theo hướng nào?",
  lc: ["Tập trung lực lượng ở đồng bằng Bắc Bộ", "Tập trung lực lượng ở biên giới Việt – Trung", "Dồn toàn bộ lực lượng về Nam Bộ", "Phân tán lực lượng để đối phó"],
  dung: 3,
  viSao: "Navarre muốn tập trung quân, nên ta làm ngược lại: buộc địch chia quân ra nhiều nơi để đối phó.",
  sai: {
    0: "Đây là điều ta muốn phá. Navarre chủ trương tập trung binh lực để quyết chiến.",
    1: "Đánh ở biên giới Việt - Trung là chuyện của năm 1950.",
    2: "Ta mở nhiều hướng trên khắp Đông Dương, không dồn địch về một nơi."
  },
  nguon: [{ t: "sach", p: [120], m: "2.I.3.3", q: "giữ vững thế chủ động, buộc địch phải phân tán lực lượng để đối phó" }, { t: "sach", p: [116], m: "2.I.2.1" }]
},
{
  id: "q96", bai: 11, canh: "b11c5", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 27 }], nhanDapAn: "dapAnLop",
  cau: "Bộ Chính trị quyết định mở Chiến dịch Điện Biên Phủ vào ngày nào?",
  lc: ["6/12/1953", "7/5/1954", "13/3/1954", "19/12/1953"],
  dung: 0,
  viSao: "Câu hỏi về ngày quyết định, không phải ngày đánh. Bộ Chính trị quyết định ngày 6/12/1953.",
  sai: {
    1: "7/5/1954 là ngày chiến dịch toàn thắng.",
    2: "13/3/1954 là ngày nổ súng mở màn.",
    3: "19/12/1953 là ngày Chủ tịch Hồ Chí Minh ký ban hành Luật cải cách ruộng đất."
  },
  ghiChu: "Slide 11 (tr. 9) ghi quyết định này ngày 6/12/1954. Web theo sách.",
  nguon: [{ t: "sach", p: [120], m: "2.I.3.3", q: "Ngày 6/12/1953, Bộ Chính trị đã quyết định mở Chiến dịch Điện Biên Phủ." }, { t: "sach", p: [121], m: "2.I.3.3" }, { t: "sach", p: [119], m: "2.I.3.2" }]
},
{
  id: "q97", bai: 11, canh: "b11c6", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 28 }], nhanDapAn: "dapAnLop",
  cau: "Hội nghị bàn về chấm dứt chiến tranh, lập lại hòa bình ở Đông Dương khai mạc tại Genève ngày nào?",
  lc: ["8/5/1954", "13/3/1954", "21/7/1954", "7/5/1954"],
  dung: 0,
  viSao: "Hội nghị khai mạc ngày 8/5/1954, chỉ một ngày sau chiến thắng Điện Biên Phủ.",
  sai: {
    1: "13/3/1954 là ngày mở màn Chiến dịch Điện Biên Phủ.",
    2: "21/7/1954 là ngày Hội nghị kết thúc, thông qua Tuyên bố cuối cùng.",
    3: "7/5/1954 là ngày kết thúc Chiến dịch Điện Biên Phủ, sát ngày khai mạc nên dễ nhầm nhất."
  },
  nguon: [{ t: "sach", p: [121], m: "2.I.3.3", q: "Ngày 8/5/1954, Hội nghị về chấm dứt chiến tranh lập lại hòa bình ở Đông Dương được khai mạc tại Genève" }]
},
{
  id: "q98", bai: 11, canh: "b11c6", nhan: ["lop"], goc: [{ t: "lop", lan: "IV", cau: 29 }], nhanDapAn: "dapAnLop",
  cau: "Bài học về phương thức tiến hành chiến tranh chống Pháp nhấn mạnh sự kết hợp nào?",
  lc: ["Đấu tranh nghị trường với đấu tranh báo chí", "Đấu tranh công khai với đấu tranh bán công khai", "Bãi công kinh tế với bãi công chính trị", "Chiến tranh chính quy với chiến tranh du kích"],
  dung: 3,
  viSao: "Câu hỏi về phương thức tiến hành chiến tranh, nên đáp án phải là hai cách đánh: chính quy và du kích.",
  sai: {
    0: "Đấu tranh nghị trường và báo chí là hình thức công khai thời kỳ 1936-1939.",
    1: "Công khai, bán công khai là hình thức đấu tranh chính trị, không phải cách đánh giặc.",
    2: "Bãi công là cách đấu tranh của công nhân, không phải phương thức chiến tranh."
  },
  nguon: [{ t: "sach", p: [122], m: "2.I.4", q: "sự kết hợp chiến tranh chính quy với chiến tranh du kích ở cả mặt trận chính diện, vùng sau lưng địch và vùng tạm chiến" }, { t: "sach", p: [57, 58], m: undefined }]
},
{
  id: "q99", bai: 9, canh: "b9c7", nhan: ["decuong"], goc: [{ t: "decuong", cau: 32 }], nhanDapAn: "dapAnAI",
  cau: "Vì sao Hiệp định Sơ bộ (6/3/1946) là một quyết định sách lược linh hoạt?",
  lc: ["Vì Hiệp định tạo điều kiện để Việt Nam giải quyết triệt để những bất đồng với Pháp và nhanh chóng ổn định tình hình đất nước.", "Vì Hiệp định giúp Việt Nam chấm dứt hoàn toàn sự hiện diện của các lực lượng nước ngoài và tập trung xây dựng chính quyền.", "Vì Hiệp định giúp Việt Nam tránh tình thế đối đầu cùng lúc với nhiều kẻ thù, tranh thủ thời gian hòa hoãn để củng cố lực lượng cách mạng.", "Vì Hiệp định tạo cơ sở để Việt Nam thiết lập quan hệ hợp tác lâu dài với Pháp và từng bước giải quyết các vấn đề về chủ quyền."],
  dung: 2,
  viSao: "Ký với Pháp để đẩy nhanh quân Tưởng về nước, bớt đi một kẻ thù và có thời gian chuẩn bị lực lượng.",
  sai: {
    0: "Bất đồng với Pháp chưa được giải quyết. Hai bên còn phải đàm phán tiếp.",
    1: "15.000 quân Pháp vẫn ra miền Bắc, nên quân nước ngoài chưa hết.",
    3: "Đây là hòa hoãn tạm thời, không phải hợp tác lâu dài với Pháp."
  },
  nguon: [{ t: "sach", p: [111], m: "2.I.1.2", q: "để tránh tình thế bất lợi phải đối phó với nhiều kẻ thù cùng lúc và bảo toàn lực lượng, chuẩn bị cho cuộc kháng chiến mới" }]
},
{
  id: "q100", bai: 9, canh: "b9c6", nhan: ["decuong"], goc: [{ t: "decuong", cau: 35 }], nhanDapAn: "dapAnAI",
  cau: "Vì sao Việt Nam chủ trương hòa hoãn với quân Trung Hoa Dân quốc cuối năm 1945?",
  lc: ["Nhằm tranh thủ sự ủng hộ của quân Trung Hoa Dân quốc để giải quyết những khó khăn về kinh tế và ổn định đời sống nhân dân.", "Nhằm tránh tình thế phải đối phó cùng lúc với nhiều kẻ thù, bảo toàn lực lượng và tập trung đấu tranh chống thực dân Pháp xâm lược.", "Nhằm thiết lập quan hệ hợp tác lâu dài với quân Trung Hoa Dân quốc, tạo điều kiện xây dựng và củng cố chính quyền cách mạng.", "Nhằm tranh thủ thời gian hoàn thiện bộ máy nhà nước, từng bước chuyển trọng tâm sang giải quyết các vấn đề kinh tế và xã hội."],
  dung: 1,
  viSao: "Kẻ thù chính là thực dân Pháp. Muốn dồn sức chống Pháp thì phải tránh đối đầu với quân Tưởng cùng lúc.",
  sai: {
    0: "Ngược lại, chính ta phải cung cấp một phần lương thực cho quân Tưởng.",
    2: "Ta nhân nhượng tạm thời, không hợp tác lâu dài. Quân Tưởng có ý đồ lật đổ chính quyền cách mạng.",
    3: "Trọng tâm vẫn là chống thực dân Pháp, không chuyển sang kinh tế và xã hội."
  },
  nguon: [{ t: "sach", p: [110], m: "2.I.1.2", q: "Muốn tập trung chống Pháp, cần phải tránh một lúc đối đầu với nhiều kẻ thù." }]
},
{
  id: "q101", bai: 9, canh: "b9c3", nhan: ["decuong"], goc: [{ t: "decuong", cau: 36 }], nhanDapAn: "dapAnAI",
  cau: "Sau Cách mạng Tháng Tám, phong trào Bình dân học vụ hướng tới nhiệm vụ chủ yếu nào?",
  lc: ["Phổ cập chương trình trung học cho các vùng nông thôn.", "Xóa nạn mù chữ, nâng cao dân trí và xây dựng đời sống văn hóa mới.", "Đào tạo đội ngũ giảng viên cho hệ thống đại học.", "Đổi mới chế độ thi cử và tuyển sinh trên cả nước."],
  dung: 1,
  viSao: "Bình dân học vụ là phong trào toàn dân học chữ quốc ngữ, đi cùng với xây dựng nếp sống mới.",
  sai: {
    0: "Gần 95% dân số còn mù chữ, việc cần trước hết là biết đọc, biết viết.",
    2: "Đào tạo giáo sư là việc của Đại học Văn khoa, lập tháng 10/1945.",
    3: "Thi cử, tuyển sinh không phải mục tiêu của phong trào này."
  },
  nguon: [{ t: "sach", p: [107], m: "2.I.1.2", q: "“Bình dân học vụ” toàn dân học chữ quốc ngữ để từng bước xóa bỏ nạn dốt" }, { t: "sach", p: [105], m: "2.I.1.1" }]
},
{
  id: "q102", bai: 9, canh: "b9c2", nhan: ["decuong"], goc: [{ t: "decuong", cau: 38 }], nhanDapAn: "dapAnAI",
  cau: "Chỉ thị Kháng chiến kiến quốc (25/11/1945) xác định những nhiệm vụ chủ yếu trước mắt nào?",
  lc: ["Củng cố chính quyền, chống thực dân Pháp, thực hiện cải cách ruộng đất và phát triển kinh tế.", "Củng cố chính quyền, chống thực dân Pháp xâm lược, bài trừ nội phản và cải thiện đời sống nhân dân.", "Củng cố chính quyền, chống quân Tưởng, phát triển lực lượng vũ trang và chuẩn bị tổng phản công.", "Củng cố chính quyền, chống thực dân Pháp, mở rộng quan hệ quốc tế và tiến hành cách mạng ruộng đất."],
  dung: 1,
  viSao: "Bốn nhiệm vụ: củng cố chính quyền, chống thực dân Pháp, bài trừ nội phản, cải thiện đời sống nhân dân.",
  sai: {
    0: "Đúng hai nhiệm vụ đầu. Cải cách ruộng đất tới năm 1953 mới có luật.",
    2: "Với quân Tưởng, chủ trương là “Hoa - Việt thân thiện”, không phải chống.",
    3: "Đúng hai nhiệm vụ đầu. Chỉ thị không đặt ra cách mạng ruộng đất, vì nhiệm vụ lúc này là giải phóng dân tộc."
  },
  nguon: [{ t: "sach", p: [106], m: "2.I.1.2", q: "củng cố chính quyền, chống thực dân Pháp xâm lược, bài trừ nội phản, cải thiện đời sống nhân dân" }, { t: "sach", p: [119], m: "2.I.3.2" }]
},
{
  id: "q103", bai: 9, canh: "b9c8", nhan: ["decuong"], goc: [{ t: "decuong", cau: 41 }], nhanDapAn: "dapAnAI",
  cau: "Văn kiện ngoại giao Việt - Pháp được ký ngày 14/9/1946 là gì?",
  lc: ["Hiệp định Sơ bộ Việt - Pháp.", "Hiệp định Genève về Đông Dương.", "Hiệp định Paris về Việt Nam.", "Tạm ước Việt - Pháp."],
  dung: 3,
  viSao: "Ngày 14/9/1946 gắn với bản Tạm ước, ký sau khi Hội nghị Fontainebleau không đạt kết quả.",
  sai: {
    0: "Hiệp định Sơ bộ ký ngày 6/3/1946, trước đó nửa năm.",
    1: "Hiệp định Genève là tháng 7/1954.",
    2: "Hiệp định Paris ký ngày 27/1/1973, với Mỹ."
  },
  ghiChu: "Sách ghi bản Tạm ước 14/9/1946 được ký ngày 15/9/1946 tại nhà riêng của Bộ trưởng Moutet. Đáp án không đổi.",
  nguon: [{ t: "sach", p: [112], m: "2.I.1.2", q: "đã ký bản Tạm ước 14/9/1946, trong đó nhân nhượng thêm cho Pháp một số quyền lợi kinh tế, văn hóa ở Việt Nam" }, { t: "sach", p: [111], m: "2.I.1.2" }, { t: "sach", p: [121], m: "2.I.3.3" }, { t: "sach", p: [142], m: "2.II.2.4" }]
},
{
  id: "q104", bai: 9, canh: "b9c7", nhan: ["decuong"], goc: [{ t: "decuong", cau: 43 }], nhanDapAn: "dapAnAI",
  cau: "Hiệp định Sơ bộ (6/3/1946) quy định nội dung cơ bản nào giữa Việt Nam và Pháp?",
  lc: ["Pháp công nhận Việt Nam là quốc gia độc lập; Việt Nam đồng ý để quân Pháp đóng quân lâu dài trên toàn lãnh thổ.", "Pháp công nhận nền độc lập hoàn toàn của Việt Nam; Việt Nam đồng ý cho quân Pháp thay quân Trung Hoa Dân quốc.", "Pháp công nhận Việt Nam là một quốc gia tự do; Việt Nam đồng ý cho quân Pháp ra miền Bắc thay quân Trung Hoa Dân quốc.", "Pháp công nhận quyền thống nhất của Việt Nam; Việt Nam đồng ý để quân Pháp kiểm soát toàn bộ hoạt động quốc phòng."],
  dung: 2,
  viSao: "Chữ cần nhớ là quốc gia tự do, chưa phải độc lập. Đổi lại, ta để 15.000 quân Pháp ra Bắc thay quân Tưởng.",
  sai: {
    0: "Sai cả hai vế: Pháp chưa công nhận độc lập, và quân Pháp phải rút dần trong 5 năm.",
    1: "Vế sau đúng, vế đầu sai. Pháp mới công nhận là quốc gia tự do.",
    3: "Hiệp định ghi Việt Nam có quân đội riêng, không để Pháp kiểm soát quốc phòng."
  },
  nguon: [{ t: "sach", p: [111], m: "2.I.1.2", q: "Chính phủ Pháp công nhận Việt Nam là một quốc gia tự do, có chính phủ, nghị viện, tài chính và quân đội riêng" }]
},
{
  id: "q105", bai: 9, canh: "b9c2", nhan: ["decuong"], goc: [{ t: "decuong", cau: 48 }], nhanDapAn: "dapAnAI",
  cau: "Chỉ thị Kháng chiến kiến quốc xác định kẻ thù chính của cách mạng Việt Nam lúc đó là ai?",
  lc: ["Thực dân Pháp đang trở lại xâm lược.", "Quân Tưởng đang tiến vào miền Bắc.", "Quân Anh đang hiện diện ở Nam Bộ.", "Quân Nhật còn chờ được giải giáp."],
  dung: 0,
  viSao: "Pháp đang trở lại xâm lược, nên Chỉ thị yêu cầu tập trung ngọn lửa đấu tranh vào thực dân Pháp.",
  sai: {
    1: "Quân Tưởng đông và gây nhiều khó khăn, nhưng sách ghi rõ không phải kẻ thù chính.",
    2: "Quân Anh giúp Pháp trở lại, nhưng không phải bên xâm lược chính.",
    3: "Quân Nhật đã đầu hàng, đang chờ bị giải giáp."
  },
  nguon: [{ t: "sach", p: [106], m: "2.I.1.2", q: "Kẻ thù chính của cách mạng Việt Nam lúc này là thực dân Pháp xâm lược, phải tập trung ngọn lửa đấu tranh vào chúng." }, { t: "sach", p: [105], m: "2.I.1.1" }, { t: "sach", p: [110], m: "2.I.1.2" }]
},
{
  id: "q106", bai: 9, canh: "b9c7", nhan: ["decuong"], goc: [{ t: "decuong", cau: 55 }], nhanDapAn: "dapAnAI",
  cau: "Có ý kiến cho rằng chủ trương hòa hoãn năm 1946 là từ bỏ mục tiêu độc lập. Nhận định nào phản biện đúng?",
  lc: ["Hòa hoãn đồng nghĩa với việc đặt yêu cầu hòa bình lên trên độc lập dân tộc.", "Hòa hoãn chủ yếu nhằm thay nhiệm vụ bảo vệ độc lập bằng giải pháp ngoại giao.", "Hòa hoãn chỉ có thể bảo vệ độc lập nếu không chấp nhận bất kỳ nhượng bộ nào.", "Nhân nhượng có nguyên tắc giúp tránh đối đầu bất lợi, tranh thủ thời gian củng cố lực lượng."],
  dung: 3,
  viSao: "Hòa hoãn là cách đi, độc lập vẫn là đích. Nhân nhượng có nguyên tắc để tránh đối đầu nhiều kẻ thù cùng lúc.",
  sai: {
    0: "Ngược lại, ta đòi Pháp thừa nhận quyền dân tộc tự quyết của Việt Nam.",
    1: "Ngoại giao đi cùng với chuẩn bị kháng chiến, không thay thế nhiệm vụ bảo vệ độc lập.",
    2: "Ta có nhân nhượng, ví dụ về lợi ích kinh tế, nhưng có nguyên tắc."
  },
  nguon: [{ t: "sach", p: [111], m: "2.I.1.2", q: "tạm thời hòa hoãn với Pháp, nhân nhượng về lợi ích kinh tế, nhưng đòi Pháp phải thừa nhận quyền dân tộc tự quyết của Việt Nam" }, { t: "sach", p: [110], m: "2.I.1.2" }]
},
{
  id: "q107", bai: 9, canh: "b9c5", nhan: ["decuong"], goc: [{ t: "decuong", cau: 57 }], nhanDapAn: "dapAnAI",
  cau: "Cuộc kháng chiến chống Pháp tại Nam Bộ bùng nổ vào ngày nào?",
  lc: ["Ngày 23 tháng 9 năm 1945.", "Ngày 25 tháng 11 năm 1945.", "Ngày 19 tháng 12 năm 1946.", "Ngày 6 tháng 1 năm 1946."],
  dung: 0,
  viSao: "Ở Nam Bộ, kháng chiến bắt đầu ngay khi Pháp nổ súng ở Sài Gòn, ngày 23/9/1945.",
  sai: {
    1: "25/11/1945 là ngày ra Chỉ thị Kháng chiến kiến quốc.",
    2: "19/12/1946 là ngày toàn quốc kháng chiến. Câu hỏi chỉ nói Nam Bộ.",
    3: "6/1/1946 là ngày Tổng tuyển cử đầu tiên."
  },
  nguon: [{ t: "sach", p: [105], m: "2.I.1.1", q: "rạng sáng ngày 23/9/1945, thực dân Pháp nổ súng đánh vào trụ sở Ủy ban hành chánh Nam bộ" }, { t: "sach", p: [106, 108], m: "2.I.1.2" }, { t: "sach", p: [113], m: "2.I.2.1" }]
},
{
  id: "q108", bai: 9, canh: "b9c1", nhan: ["decuong"], goc: [{ t: "decuong", cau: 58 }], nhanDapAn: "dapAnAI",
  cau: "Vì sao bảo vệ chính quyền là nhiệm vụ cấp bách ngay sau Cách mạng Tháng Tám năm 1945?",
  lc: ["Vì chính quyền cách mạng đã được củng cố nhưng chưa đủ điều kiện để phát triển kinh tế và ổn định đời sống nhân dân.", "Vì chính quyền cách mạng cần tập trung khôi phục kinh tế trước khi giải quyết những vấn đề về chính trị và quốc phòng.", "Vì chính quyền cách mạng còn non trẻ, phải đối mặt với nhiều khó khăn trong nước và sự chống phá của các thế lực thù địch.", "Vì chính quyền cách mạng chưa hoàn thiện bộ máy quản lý và cần ưu tiên xây dựng quan hệ ngoại giao với các nước."],
  dung: 2,
  viSao: "Chính quyền mới lập, chưa vững, lại gặp nạn đói, nạn dốt và nhiều quân đội nước ngoài cùng lúc.",
  sai: {
    0: "Sai ngay vế đầu: chính quyền chưa được củng cố vững chắc.",
    1: "Ta làm đồng thời kháng chiến và kiến quốc, không để quốc phòng lại sau.",
    3: "Ngoại giao quan trọng, nhưng mối nguy lớn nhất là mất độc lập và mất chính quyền."
  },
  nguon: [{ t: "sach", p: [106], m: "2.I.1.1", q: "nền độc lập của Tổ quốc bị đe dọa nghiêm trọng" }, { t: "sach", p: [105], m: "2.I.1.1" }]
},
{
  id: "q109", bai: 10, canh: "b10c3", nhan: ["decuong"], goc: [{ t: "decuong", cau: 31 }], nhanDapAn: "dapAnAI",
  cau: "Vì sao kháng chiến chống Pháp phải được tiến hành toàn diện?",
  lc: ["Vì thắng lợi quân sự giữ vai trò quyết định nên cần huy động các lĩnh vực khác chủ yếu để phục vụ hoạt động chiến đấu trên chiến trường.", "Vì cần kết hợp đấu tranh quân sự với đấu tranh ngoại giao nhằm tạo ưu thế trên chiến trường và thúc đẩy việc giải quyết chiến tranh.", "Vì cuộc kháng chiến không chỉ là cuộc đấu tranh quân sự mà còn là cuộc đấu tranh trên nhiều lĩnh vực, đòi hỏi phát huy sức mạnh tổng hợp để đánh bại kẻ thù.", "Vì cần đồng thời phát triển kinh tế, văn hóa và củng cố chính quyền nhằm xây dựng hậu phương vững mạnh, bảo đảm điều kiện cho kháng chiến lâu dài."],
  dung: 2,
  viSao: "Toàn diện nghĩa là đánh địch trên mọi lĩnh vực, không chỉ bằng quân sự, để tạo sức mạnh tổng hợp.",
  sai: {
    0: "Quân sự đúng là mũi nhọn, nhưng các mặt khác cũng là mặt trận, không chỉ để phục vụ chiến đấu.",
    1: "Chỉ nói được hai mặt là quân sự và ngoại giao, chưa phải toàn diện.",
    3: "Nói về xây dựng hậu phương, đúng nhưng thiếu ý đấu tranh trên nhiều lĩnh vực."
  },
  nguon: [{ t: "sach", p: [114], m: "2.I.2.1", q: "Kháng chiến toàn diện là đánh địch trên mọi lĩnh vực, mọi mặt trận, không chỉ bằng quân sự mà cả về chính trị, kinh tế, văn hóa, tư tưởng, ngoại giao" }]
},
{
  id: "q110", bai: 10, canh: "b10c3", nhan: ["decuong"], goc: [{ t: "decuong", cau: 33 }], nhanDapAn: "dapAnAI",
  cau: "Vì sao đường lối kháng chiến chống Pháp nhấn mạnh dựa vào sức mình là chính?",
  lc: ["Vì cuộc kháng chiến cần chủ động xây dựng tiềm lực trong nước, đồng thời hạn chế sự hỗ trợ từ quốc tế để bảo đảm tính độc lập.", "Vì cuộc kháng chiến cần tập trung phát triển kinh tế và xây dựng hậu phương, coi đây là những yếu tố thay thế cho sức mạnh quân sự.", "Vì cuộc kháng chiến cần tranh thủ tối đa sự giúp đỡ quốc tế, lấy nguồn viện trợ bên ngoài làm cơ sở chủ yếu để phát triển lực lượng.", "Vì cuộc kháng chiến phải dựa vào sức mạnh của chính mình là chủ yếu, phát huy nội lực và chủ động tranh thủ sự ủng hộ, giúp đỡ quốc tế."],
  dung: 3,
  viSao: "Nội lực là chỗ dựa chủ yếu, nhưng vẫn tranh thủ sự giúp đỡ của quốc tế khi có điều kiện.",
  sai: {
    0: "Ta không hạn chế sự hỗ trợ quốc tế, chỉ không trông chờ vào đó.",
    1: "Kinh tế và hậu phương hỗ trợ chứ không thay thế sức mạnh quân sự.",
    2: "Ngược với phương châm: lấy viện trợ bên ngoài làm cơ sở chủ yếu thì không còn là dựa vào sức mình."
  },
  nguon: [{ t: "sach", p: [114], m: "2.I.2.1", q: "làm chỗ dựa chủ yếu, nguồn lực chủ yếu của cuộc chiến tranh" }, { t: "sach", p: [115], m: "2.I.2.1", q: "trên cơ sở đó tranh thủ sự ủng hộ, giúp đỡ của quốc tế khi có điều kiện" }]
},
{
  id: "q111", bai: 10, canh: "b10c2", nhan: ["decuong"], goc: [{ t: "decuong", cau: 34 }], nhanDapAn: "dapAnAI",
  cau: "Văn kiện nào của Trường Chinh trình bày tập trung đường lối kháng chiến chống Pháp năm 1947?",
  lc: ["Chính cương Đảng Lao động Việt Nam.", "Báo cáo chính trị tại Đại hội II.", "Chỉ thị Kháng chiến kiến quốc.", "Tác phẩm Kháng chiến nhất định thắng lợi."],
  dung: 3,
  viSao: "Kháng chiến nhất định thắng lợi là tác phẩm của Trường Chinh, tháng 8/1947.",
  sai: {
    0: "Chính cương là văn kiện của Đại hội II, năm 1951.",
    1: "Báo cáo chính trị tại Đại hội II là của Hồ Chí Minh, năm 1951.",
    2: "Kháng chiến kiến quốc là chỉ thị của Trung ương Đảng, năm 1945."
  },
  nguon: [{ t: "sach", p: [114], m: "2.I.2.1", q: "tác phẩm Kháng chiến nhất định thắng lợi của đồng chí Trường Chinh (tháng 8/1947)" }, { t: "sach", p: [117, 118], m: "2.I.3.1" }]
},
{
  id: "q112", bai: 10, canh: "b10c4", nhan: ["decuong"], goc: [{ t: "decuong", cau: 37 }], nhanDapAn: "dapAnAI",
  cau: "Vì sao chiến thắng Việt Bắc Thu - Đông 1947 có ý nghĩa quan trọng đối với cuộc kháng chiến?",
  lc: ["Vì chiến thắng đã giúp quân ta giành quyền chủ động chiến lược trên chiến trường chính Bắc Bộ, tạo điều kiện mở rộng các cuộc tiến công.", "Vì chiến thắng đã bảo vệ được cơ quan đầu não kháng chiến, giữ vững căn cứ địa Việt Bắc và làm thất bại chiến lược “đánh nhanh, thắng nhanh” của thực dân Pháp.", "Vì chiến thắng đã phá vỡ thế bao vây của thực dân Pháp, khai thông tuyến biên giới Việt - Trung và mở rộng khả năng tiếp nhận viện trợ quốc tế.", "Vì chiến thắng đã làm phá sản hoàn toàn kế hoạch quân sự của thực dân Pháp, tạo điều kiện trực tiếp kết thúc cuộc kháng chiến bằng giải pháp ngoại giao."],
  dung: 1,
  viSao: "Ta giữ được cơ quan đầu não và căn cứ địa, đồng thời làm hỏng kế hoạch đánh nhanh, thắng nhanh.",
  sai: {
    0: "Giành chủ động trên chiến trường chính Bắc Bộ là kết quả của Chiến dịch Biên giới 1950.",
    2: "Khai thông biên giới Việt - Trung cũng là mục đích của Chiến dịch Biên giới 1950.",
    3: "Mở đường cho giải pháp ngoại giao là ý nghĩa của Chiến dịch Điện Biên Phủ 1954."
  },
  nguon: [{ t: "sach", p: [116], m: "2.I.2.1", q: "Chiến thắng góp phần bảo toàn được cơ quan đầu não và căn cứ địa kháng chiến, đánh bại âm mưu, kế hoạch đánh nhanh, thắng nhanh của thực dân Pháp." }, { t: "sach", p: [121], m: "2.I.3.3" }]
},
{
  id: "q113", bai: 10, canh: "b10c5", nhan: ["decuong"], goc: [{ t: "decuong", cau: 53 }], nhanDapAn: "dapAnAI",
  cau: "Một sinh viên cho rằng kháng chiến chống Pháp chưa nhận được sự công nhận quốc tế vào năm 1950. Dữ kiện nào bác bỏ nhận định đó?",
  lc: ["Trung Quốc, Liên Xô và một số nước xã hội chủ nghĩa công nhận, thiết lập quan hệ ngoại giao với Việt Nam.", "Trung Quốc công nhận Việt Nam, còn Liên Xô chỉ thiết lập quan hệ sau năm 1954.", "Liên Xô công nhận Việt Nam, nhưng Trung Quốc chưa thiết lập quan hệ ngoại giao năm 1950.", "Chỉ sau Hiệp định Genève, Việt Nam mới thiết lập quan hệ với các nước xã hội chủ nghĩa."],
  dung: 0,
  viSao: "Đầu năm 1950, Trung Quốc, Liên Xô và một số nước lần lượt công nhận, đặt quan hệ ngoại giao với ta.",
  sai: {
    1: "Liên Xô cũng công nhận ta từ năm 1950, không đợi đến sau năm 1954.",
    2: "Trung Quốc cũng công nhận ta năm 1950, ngay trước Chiến dịch Biên giới.",
    3: "Quan hệ ngoại giao với các nước này có trước Hiệp định Genève bốn năm."
  },
  nguon: [{ t: "sach", p: [115], m: "2.I.2.1", q: "lần lượt Chính phủ Trung Quốc, Liên Xô và các nước dân chủ nhân dân Đông Âu, Triều Tiên công nhận và đặt quan hệ ngoại giao với nước ta" }, { t: "sach", p: [116], m: "2.I.2.1" }, { t: "sach", p: [121], m: "2.I.3.3" }]
},
{
  id: "q114", bai: 10, canh: "b10c1", nhan: ["decuong"], goc: [{ t: "decuong", cau: 54 }], nhanDapAn: "dapAnAI",
  cau: "Hội nghị Ban Thường vụ Trung ương quyết định toàn quốc kháng chiến (12/1946) họp ở đâu?",
  lc: ["Làng Tân Trào, Tuyên Quang.", "Làng Vạn Phúc, Hà Đông.", "Định Hóa, Thái Nguyên.", "Chiêm Hóa, Tuyên Quang."],
  dung: 1,
  viSao: "Ban Thường vụ họp tại làng Vạn Phúc (Hà Đông), dưới sự chủ trì của Chủ tịch Hồ Chí Minh.",
  sai: {
    0: "Tân Trào gắn với Tổng khởi nghĩa tháng Tám năm 1945.",
    2: "Định Hóa thuộc an toàn khu ở Việt Bắc, nơi cơ quan lãnh đạo đóng sau khi rời Hà Nội.",
    3: "Chiêm Hóa là nơi họp Đại hội II, năm 1951."
  },
  nguon: [{ t: "sach", p: [113], m: "2.I.2.1", q: "Ban Thường vụ Trung ương Đảng họp tại làng Vạn Phúc (Hà Đông) dưới sự chủ trì của Chủ tịch Hồ Chí Minh" }, { t: "sach", p: [80, 82], m: undefined }, { t: "sach", p: [116, 117], m: undefined }]
},
{
  id: "q115", bai: 11, canh: "b11c1", nhan: ["decuong"], goc: [{ t: "decuong", cau: 39 }], nhanDapAn: "dapAnAI",
  cau: "Vì sao Đại hội II (1951) chủ trương tổ chức một đảng cách mạng riêng ở mỗi nước Đông Dương?",
  lc: ["Để phù hợp nhiệm vụ mỗi dân tộc, đồng thời tiếp tục đoàn kết ba nước Đông Dương.", "Để phát triển tổ chức riêng, đồng thời giảm sự phối hợp cách mạng giữa ba nước.", "Để chuyển trọng tâm từ giải phóng dân tộc sang xây dựng kinh tế ở mỗi nước.", "Để mỗi phong trào tự phát triển mà không cần tổ chức chính đảng lãnh đạo."],
  dung: 0,
  viSao: "Mỗi nước có đặc điểm và nhiệm vụ riêng nên cần đảng riêng, nhưng ba nước vẫn liên minh với nhau.",
  sai: {
    1: "Không giảm phối hợp. Ngày 11/3/1951, khối liên minh nhân dân Việt Nam - Lào - Campuchia được thành lập.",
    2: "Trọng tâm lúc này vẫn là hoàn thành giải phóng dân tộc, chưa chuyển sang kinh tế.",
    3: "Đại hội quyết định mỗi nước có một đảng riêng, không phải là không cần đảng lãnh đạo."
  },
  ghiChu: "Sách chỉ ghi quyết định, không ghi lý do trực tiếp. Đáp án được suy từ quyết định lập đảng riêng và việc lập khối liên minh ba nước ngay sau đó.",
  nguon: [{ t: "sach", p: [117], m: "2.I.3.1", q: "Đại hội quyết định thành lập ở mỗi nước Đông Dương một Đảng Cộng sản riêng." }, { t: "sach", p: [118], m: "2.I.3.1" }, { t: "sach", p: [119], m: "2.I.3.2", q: "thành lập khối liên minh nhân dân Việt Nam - Lào - Campuchia" }]
},
{
  id: "q116", bai: 11, canh: "b11c6", nhan: ["decuong"], goc: [{ t: "decuong", cau: 42 }], nhanDapAn: "dapAnAI",
  cau: "Hiệp định Genève về Đông Dương được ký kết vào thời gian nào?",
  lc: ["Tháng 2 năm 1951.", "Tháng 5 năm 1954.", "Tháng 7 năm 1954.", "Tháng 1 năm 1973."],
  dung: 2,
  viSao: "Hội nghị khai mạc tháng 5, nhưng tới ngày 21/7/1954 mới đạt thỏa thuận.",
  sai: {
    0: "Tháng 2/1951 là Đại hội II của Đảng.",
    1: "Tháng 5/1954 là lúc Hội nghị khai mạc và Chiến dịch Điện Biên Phủ toàn thắng.",
    3: "Tháng 1/1973 là Hiệp định Paris."
  },
  nguon: [{ t: "sach", p: [121], m: "2.I.3.3", q: "ngày 21/7/1954, Hội nghị đã thông qua bản Tuyên bố cuối cùng về vấn đề lập lại hòa bình ở Đông Dương" }, { t: "sach", p: [117], m: "2.I.3.1" }, { t: "sach", p: [142], m: "2.II.2.4" }]
},
{
  id: "q117", bai: 11, canh: "b11c3", nhan: ["decuong"], goc: [{ t: "decuong", cau: 45 }], nhanDapAn: "dapAnAI",
  cau: "Mặt trận nào ra đời từ việc thống nhất Việt Minh và Liên Việt năm 1951?",
  lc: ["Mặt trận Dân chủ Đông Dương.", "Mặt trận Tổ quốc Việt Nam.", "Mặt trận Dân tộc giải phóng miền Nam Việt Nam.", "Mặt trận Liên hiệp quốc dân Việt Nam."],
  dung: 3,
  viSao: "Ngày 7/3/1951, Việt Minh và Liên Việt thống nhất thành Mặt trận Liên hiệp quốc dân Việt Nam.",
  sai: {
    0: "Mặt trận Dân chủ Đông Dương thuộc thời kỳ 1936-1939.",
    1: "Sách không nêu tên này trong giai đoạn 1945-1954.",
    2: "Mặt trận Dân tộc giải phóng miền Nam Việt Nam thành lập ngày 20/12/1960."
  },
  nguon: [{ t: "sach", p: [119], m: "2.I.3.2", q: "Đại hội toàn quốc thống nhất Việt Minh và Liên Việt để thành lập Mặt trận Liên hiệp quốc dân Việt Nam (Liên Việt)" }, { t: "sach", p: [54], m: undefined }, { t: "sach", p: [128], m: "2.II.1.1" }]
},
{
  id: "q118", bai: 9, canh: "b9c2", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [146], cau: 3 }], nhanDapAn: "dapAnAI",
  cau: "Chỉ thị “Kháng chiến kiến quốc” ngày 25/11/1945, Đảng đưa ra nguyên tắc gì trong đấu tranh với thực dân Pháp?",
  lc: ["Độc lập về chính trị, nhân nhượng về kinh tế", "Độc lập về kinh tế, nhân nhượng về chính trị", "Độc lập về chính trị, nhân nhượng về kinh tế - văn hóa", "Nhân nhượng với Pháp về kinh tế, văn hóa, chính trị"],
  dung: 0,
  viSao: "Giữ chắc độc lập về chính trị, chỉ nhượng bộ về kinh tế.",
  sai: {
    1: "Đảo ngược hai vế. Nhân nhượng về chính trị là mất độc lập.",
    2: "Gần đúng, nhưng Chỉ thị chỉ ghi kinh tế. Nhân nhượng thêm về văn hóa có trong Tạm ước 14/9/1946.",
    3: "Không bao giờ nhân nhượng về chính trị."
  },
  nguon: [{ t: "sach", p: [106], m: "2.I.1.2", q: "đối với Pháp, thực hành độc lập về chính trị, nhân nhượng" }, { t: "sach", p: [107], m: "2.I.1.2" }, { t: "sach", p: [112], m: "2.I.1.2" }]
},
{
  id: "q119", bai: 9, canh: "b9c4", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [147], cau: 8 }], nhanDapAn: "dapAnAI",
  cau: "Cuộc Tổng tuyển cử toàn quốc để bầu ra Quốc hội đầu tiên của nước Việt Nam Dân chủ Cộng hòa diễn ra vào thời gian nào?",
  lc: ["Ngày 2/9/1945", "Ngày 02/3/1946", "Ngày 03/2/1945", "Ngày 6/1/1946"],
  dung: 3,
  viSao: "Ngày 6/1/1946, cả nước bầu Quốc hội đầu tiên, được 333 đại biểu.",
  sai: {
    0: "2/9/1945 là ngày đọc Tuyên ngôn Độc lập.",
    1: "2/3/1946 là ngày Quốc hội khóa I họp kỳ đầu tiên, sau khi đã bầu xong.",
    2: "Ngày 3/2 gắn với thành lập Đảng, không phải Tổng tuyển cử."
  },
  nguon: [{ t: "sach", p: [108], m: "2.I.1.2", q: "Ngày 6/1/1946, tổ chức Tổng tuyển cử toàn quốc để bầu ra Quốc hội đầu tiên" }, { t: "sach", p: [85], m: undefined }]
},
{
  id: "q120", bai: 9, canh: "b9c6", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [147], cau: 9 }], nhanDapAn: "dapAnAI",
  cau: "Đối với quân Tưởng kéo vào miền Bắc Việt Nam năm 1945, Đảng đề ra chủ trương thực hiện sách lược đối phó như thế nào?",
  lc: ["Tránh xung đột vũ trang, giao thiệp thân thiện, ứng xử mềm dẻo, thỏa hiệp", "Triệt để lợi dụng mâu thuẫn kẻ thù, hòa hoãn, nhân nhượng có nguyên tắc", "Đấu tranh đòi Tưởng rút quân về nước", "Nhân nhượng về lợi ích kinh tế, chính trị, văn hóa, xã hội"],
  dung: 1,
  viSao: "Câu hỏi hỏi về sách lược, và sách ghi nguyên câu này sau chữ sách lược.",
  sai: {
    0: "Gần đúng nhất trong các đáp án sai. Sách gọi đây là biện pháp, tức là cách làm cụ thể, không phải sách lược.",
    2: "Ta không đòi quân Tưởng rút ngay. Đẩy nhanh quân Tưởng về nước là kết quả của Hiệp định Sơ bộ tháng 3/1946.",
    3: "Thiếu chữ có nguyên tắc. Nhân nhượng mọi mặt là sai."
  },
  nguon: [{ t: "sach", p: [110], m: "2.I.1.2", q: "thực hiện sách lược “triệt để lợi dụng mâu thuẫn kẻ thù, hòa hoãn, nhân nhượng có nguyên tắc”" }, { t: "sach", p: [111], m: "2.I.1.2" }]
},
{
  id: "q121", bai: 9, canh: "b9c2", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [148], cau: 13 }], nhanDapAn: "dapAnAI",
  cau: "Chỉ thị “Kháng chiến kiến quốc” đã chỉ ra tính chất của cuộc cách mạng Đông Dương là gì?",
  lc: ["Cuộc cách mạng dân tộc giải phóng", "Cuộc cách mạng dân chủ", "Cuộc cách mạng xã hội chủ nghĩa", "Cuộc đấu tranh chống chủ nghĩa phát xít"],
  dung: 0,
  viSao: "Nước ta chưa hoàn toàn độc lập nên cách mạng vẫn là dân tộc giải phóng, đang tiếp diễn.",
  sai: {
    1: "Có nội dung dân chủ, nhưng Chỉ thị không dùng chữ này để gọi tính chất.",
    2: "Cách mạng xã hội chủ nghĩa chỉ đặt ra ở miền Bắc, sau năm 1954.",
    3: "Chống phát xít là nhiệm vụ của giai đoạn trước, khi Nhật chưa đầu hàng."
  },
  nguon: [{ t: "sach", p: [106], m: "2.I.1.2", q: "Tính chất của cuộc cách mạng Đông Dương vẫn là cuộc cách mạng dân tộc giải phóng." }, { t: "sach", p: [124], m: "2.II.1.1" }]
},
{
  id: "q122", bai: 9, canh: "b9c2", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [148], cau: 15 }], nhanDapAn: "dapAnAI",
  cau: "Chỉ thị Kháng chiến kiến quốc đã xác định khẩu hiệu cách mạng Việt Nam sau Cách mạng Tháng Tám năm 1945 là gì?",
  lc: ["Dân tộc giải phóng", "Thành lập chính quyền cách mạng", "Dân tộc trên hết, Tổ quốc trên hết", "Thực hiện đại đoàn kết dân tộc và đoàn kết quốc tế"],
  dung: 2,
  viSao: "Hai câu khẩu hiệu đi liền nhau trong Chỉ thị.",
  sai: {
    0: "Dân tộc giải phóng là mục tiêu của cách mạng trong Chỉ thị, không phải khẩu hiệu. Hai ý này nằm cạnh nhau trong sách nên rất dễ nhầm.",
    1: "Chính quyền đã có rồi. Việc lúc này là củng cố chính quyền.",
    3: "Đoàn kết là chủ trương chung, không phải khẩu hiệu của Chỉ thị."
  },
  nguon: [{ t: "sach", p: [106], m: "2.I.1.2", q: "Mục tiêu của cách mạng là “dân tộc giải phóng”. Khẩu hiệu: “Dân tộc trên hết”, “Tổ quốc trên hết”." }]
},
{
  id: "q123", bai: 10, canh: "b10c1", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [146], cau: 4 }], nhanDapAn: "dapAnAI",
  cau: "Cuộc kháng chiến chống thực dân Pháp bùng nổ trên phạm vi cả nước từ ngày, tháng, năm nào?",
  lc: ["19/12/1946", "9/12/1945", "2/9/1945", "5/6/1946"],
  dung: 0,
  viSao: "Từ 20 giờ ngày 19/12/1946, Hà Nội và các đô thị từ vĩ tuyến 16 trở ra đồng loạt nổ súng.",
  sai: {
    1: "Không gắn với sự kiện nào trong sách. Chú ý năm: kháng chiến toàn quốc là năm 1946.",
    2: "2/9/1945 là ngày Độc lập.",
    3: "Tháng 6/1946 ta còn đang đàm phán với Pháp."
  },
  nguon: [{ t: "sach", p: [113], m: "2.I.2.1", q: "bắt đầu từ 20 giờ ngày 19/12/1946" }, { t: "sach", p: [112], m: "2.I.1.2" }, { t: "sach", p: [85], m: undefined }]
},
{
  id: "q124", bai: 10, canh: "b10c1", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [149], cau: 16 }], nhanDapAn: "dapAnAI",
  cau: "Điền vào chỗ trống để hoàn thiện luận điểm sau: “Chúng ta muốn …, chúng ta phải nhân nhượng. Nhưng chúng ta càng nhân nhượng, thực dân Pháp càng lấn tới, vì chúng quyết tâm cướp nước ta lần nữa!”",
  lc: ["độc lập", "bình yên", "hòa bình", "hợp tác"],
  dung: 2,
  viSao: "Muốn hòa bình nên phải nhân nhượng. Đây là câu trong Lời kêu gọi toàn quốc kháng chiến.",
  sai: {
    0: "Độc lập là điều không nhân nhượng. Đọc lại vế sau: càng nhân nhượng, chúng càng lấn tới.",
    1: "Gần nghĩa nhưng không đúng chữ trong Lời kêu gọi.",
    3: "Hợp tác không phải mục đích của việc nhân nhượng."
  },
  nguon: [{ t: "sach", p: [113], m: "2.I.2.1", q: "Chúng ta muốn hòa bình, chúng ta phải nhân nhượng. Nhưng chúng ta càng nhân nhượng, thực dân Pháp càng lấn tới, vì chúng quyết tâm cướp nước ta lần nữa!", cua: "Lời kêu gọi toàn quốc kháng chiến, Chủ tịch Hồ Chí Minh" }]
},
{
  id: "q125", bai: 11, canh: "b11c2", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [150], cau: 24 }], nhanDapAn: "dapAnAI",
  cau: "Đại hội đại biểu toàn quốc lần thứ hai (2/1951) Đảng đã thông qua một văn kiện mang tính chất Cương lĩnh. Đó là văn kiện nào?",
  lc: ["Cương lĩnh cách mạng Việt Nam", "Luận cương cách mạng Việt Nam", "Chính cương của Đảng Lao động Việt Nam", "Cương lĩnh của Đảng Lao động Việt Nam"],
  dung: 2,
  viSao: "Đại hội II đổi tên Đảng thành Đảng Lao động Việt Nam và thông qua Chính cương của Đảng.",
  sai: {
    0: "Đây không phải tên văn kiện nào trong sách.",
    1: "Luận cương gắn với năm 1930.",
    3: "Rất gần đúng, chỉ khác một chữ: văn kiện này tên là Chính cương, không phải Cương lĩnh."
  },
  nguon: [{ t: "sach", p: [118], m: "2.I.3.1", q: "Chính cương Đảng Lao động Việt Nam được Đại hội Đảng lần II thông qua" }, { t: "sach", p: [43], m: undefined }]
},
{
  id: "q126", bai: 11, canh: "b11c2", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [150, 151], cau: 26 }], nhanDapAn: "dapAnAI",
  cau: "Chính cương Đảng Lao động Việt Nam (2/1951) đã nêu ra các tính chất của xã hội Việt Nam lúc này là gì?",
  lc: ["Dân chủ nhân dân, một phần thuộc địa và nửa phong kiến", "Dân chủ và dân tộc", "Thuộc địa nửa phong kiến", "Dân tộc và dân chủ mới"],
  dung: 0,
  viSao: "Sau Cách mạng Tháng Tám, xã hội đã có thêm tính chất mới là dân chủ nhân dân.",
  sai: {
    1: "Dân tộc, dân chủ là tính chất của cách mạng, không phải của xã hội.",
    2: "Gần đúng, nhưng đây là cách nói về xã hội trước Cách mạng Tháng Tám, thiếu tính chất dân chủ nhân dân.",
    3: "Dân chủ mới là tính chất của cuộc kháng chiến, không phải của xã hội Việt Nam."
  },
  nguon: [{ t: "sach", p: [118], m: "2.I.3.1", q: "3 tính chất: dân chủ nhân dân, một phần thuộc địa và nửa phong kiến" }, { t: "sach", p: [114], m: "2.I.2.1" }]
},
{
  id: "q127", bai: 12, canh: "b12c2", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 1 }], nhanDapAn: "dapAnAI",
  cau: "Khi đợt 5 cải cách ruộng đất cơ bản hoàn thành ở miền Bắc, chế độ sở hữu nào bị xóa bỏ?",
  lc: ["Chế độ sở hữu nhà nước về ruộng đất", "Chế độ chiếm hữu ruộng đất phong kiến", "Chế độ sở hữu ruộng đất của nông dân", "Chế độ sở hữu tập thể về ruộng đất"],
  dung: 1,
  viSao: "Đợt 5 cơ bản hoàn thành tháng 7/1956. Ruộng đất của địa chủ được chia cho hơn 2 triệu hộ nông dân.",
  sai: {
    0: "Cải cách ruộng đất nhắm vào ruộng của địa chủ, không phải ruộng của Nhà nước.",
    2: "Ngược lại, nông dân là người được chia ruộng.",
    3: "Sở hữu tập thể gắn với hợp tác hóa nông nghiệp, từ năm 1959 về sau."
  },
  nguon: [{ t: "sach", p: [124], m: "2.II.1.1", q: "chế độ chiếm hữu ruộng đất phong kiến ở miền Bắc bị xóa bỏ hoàn toàn" }, { t: "sach", p: [125], m: "2.II.1.1" }]
},
{
  id: "q128", bai: 12, canh: "b12c2", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 2 }], nhanDapAn: "dapAnAI",
  cau: "Trước những sai lầm trong cải cách ruộng đất và chỉnh đốn tổ chức ở miền Bắc, Ban Chấp hành Trung ương Đảng đã xử lý trách nhiệm như thế nào?",
  lc: ["Giao cấp ủy địa phương kiểm điểm và quyết định hình thức kỷ luật đối với cán bộ Trung ương.", "Công khai tự phê bình trước nhân dân và thi hành kỷ luật đối với một số Ủy viên Bộ Chính trị và Ủy viên Trung ương Đảng.", "Yêu cầu các đội cải cách tự phê bình trước nhân dân và giao cấp xã xem xét trách nhiệm của cán bộ chỉ đạo.", "Tổ chức kiểm điểm trong nội bộ Trung ương và giao các đoàn cải cách công bố kết quả xử lý cán bộ."],
  dung: 1,
  viSao: "Hội nghị Trung ương lần thứ 10 (9/1956) nhận trách nhiệm công khai và kỷ luật ngay ở cấp cao nhất.",
  sai: {
    0: "Trung ương tự kiểm điểm và kỷ luật, không giao cho địa phương quyết định.",
    2: "Người tự phê bình trước nhân dân là Trung ương Đảng, không phải đội cải cách hay cấp xã.",
    3: "Không chỉ kiểm điểm trong nội bộ. Điểm quan trọng là công khai trước nhân dân."
  },
  nguon: [{ t: "sach", p: [125], m: "2.II.1.1", q: "công khai tự phê bình trước nhân dân, thi hành kỷ luật đối với một số Ủy viên Bộ Chính trị và Ủy viên Trung ương Đảng" }]
},
{
  id: "q129", bai: 12, canh: "b12c3", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 3 }], nhanDapAn: "dapAnAI",
  cau: "Bên cạnh nhiệm vụ phát triển kinh tế và văn hóa, kế hoạch ba năm ở miền Bắc (1958–1960) xác định những thành phần kinh tế nào là đối tượng cải tạo xã hội chủ nghĩa?",
  lc: ["Kinh tế cá thể và kinh tế hợp tác xã.", "Kinh tế quốc doanh và kinh tế tư bản tư doanh.", "Kinh tế hợp tác xã và kinh tế quốc doanh.", "Kinh tế cá thể và kinh tế tư bản tư doanh."],
  dung: 3,
  viSao: "Đối tượng cải tạo là kinh tế cá thể và kinh tế tư bản tư doanh, vì hai thành phần này còn dựa trên sở hữu tư nhân.",
  sai: {
    0: "Đúng một nửa. Hợp tác xã là đích đến của việc cải tạo kinh tế cá thể.",
    1: "Đúng một nửa. Kinh tế quốc doanh là của Nhà nước, không phải đối tượng cải tạo.",
    2: "Cả hai đều đã thuộc thành phần xã hội chủ nghĩa."
  },
  nguon: [{ t: "sach", p: [125], m: "2.II.1.1", q: "cải tạo xã hội chủ nghĩa đối với kinh tế cá thể và kinh tế tư bản tư doanh (1958-1960)" }]
},
{
  id: "q130", bai: 12, canh: "b12c3", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 4 }], nhanDapAn: "dapAnAI",
  cau: "Ngoài cải tạo công thương nghiệp tư bản tư doanh, Hội nghị Trung ương tháng 4/1959 thông qua nghị quyết về vấn đề nào?",
  lc: ["Cải cách ruộng đất", "Hợp tác hóa nông nghiệp", "Khôi phục giao thông sau chiến tranh phá hoại", "Chuyển hướng kinh tế thời chiến"],
  dung: 1,
  viSao: "Hội nghị Trung ương 16 ra hai nghị quyết: hợp tác hóa nông nghiệp, và cải tạo công thương nghiệp tư bản tư doanh.",
  sai: {
    0: "Cải cách ruộng đất đã cơ bản hoàn thành từ tháng 7/1956.",
    2: "Chiến tranh phá hoại của Mỹ ở miền Bắc bắt đầu từ năm 1964, sau hội nghị này.",
    3: "Chuyển hướng kinh tế thời chiến là chủ trương năm 1965."
  },
  nguon: [{ t: "sach", p: [125], m: "2.II.1.1", q: "Nghị quyết về vấn đề hợp tác hóa nông nghiệp và Nghị quyết về vấn đề cải tạo công thương nghiệp tư bản tư doanh" }, { t: "sach", p: [124], m: "2.II.1.1" }, { t: "sach", p: [133, 134], m: "2.II.2.2" }, { t: "sach", p: [135], m: "2.II.2.3" }]
},
{
  id: "q131", bai: 12, canh: "b12c4", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 5 }], nhanDapAn: "dapAnAI",
  cau: "Ai viết dự thảo Đường lối cách mạng miền Nam tháng 8/1956?",
  lc: ["Phạm Văn Đồng", "Lê Duẩn", "Nguyễn Văn Linh", "Trường Chinh"],
  dung: 1,
  viSao: "Lê Duẩn khi đó là Bí thư Xứ ủy Nam Bộ. Dự thảo được thảo luận tại Hội nghị Xứ ủy tháng 12/1956.",
  sai: {
    0: "Phạm Văn Đồng gắn với đoàn đàm phán ở Pháp năm 1946.",
    2: "Nguyễn Văn Linh được cử làm Bí thư Trung ương Cục miền Nam năm 1961. Cùng hoạt động ở miền Nam nên dễ lẫn.",
    3: "Trường Chinh gắn với đường lối kháng chiến chống Pháp."
  },
  nguon: [{ t: "sach", p: [127], m: "2.II.1.1", q: "Tháng 8/1956, Lê Duẩn đã viết dự thảo Đường lối cách mạng miền Nam." }, { t: "sach", p: [126], m: "2.II.1.1" }, { t: "sach", p: [132], m: "2.II.1.2" }, { t: "sach", p: [114], m: "2.I.2.1" }, { t: "sach", p: [112], m: "2.I.1.2" }]
},
{
  id: "q132", bai: 12, canh: "b12c4", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 6 }], nhanDapAn: "dapAnAI",
  cau: "Dự thảo Đường lối cách mạng miền Nam khẳng định điều gì về con đường đấu tranh của nhân dân miền Nam?",
  lc: ["Hiệp thương tổng tuyển cử là con đường quyết định để nhân dân miền Nam giành quyền làm chủ.", "Đấu tranh nghị trường là con đường chủ yếu để nhân dân miền Nam thay đổi chính quyền.", "Muốn cứu nước và tự cứu mình, nhân dân miền Nam không có con đường nào khác ngoài con đường cách mạng.", "Đấu tranh ngoại giao là con đường quyết định để nhân dân miền Nam thực hiện thống nhất đất nước."],
  dung: 2,
  viSao: "Đối phương đã từ chối hiệp thương và đàn áp, nên con đường duy nhất là con đường cách mạng.",
  sai: {
    0: "Ngày 17/7/1955, Ngô Đình Diệm đã tuyên bố không hiệp thương Tổng tuyển cử, nên không thể coi đó là con đường quyết định.",
    1: "Có lợi dụng bầu cử để đưa người vào bên trong, nhưng đó chỉ là một cách hoạt động hợp pháp, không phải con đường chính.",
    3: "Mặt trận ngoại giao được mở từ tháng 1/1967, và là để phối hợp với quân sự, chính trị."
  },
  nguon: [{ t: "sach", p: [127], m: "2.II.1.1", q: "muốn cứu nước và tự cứu mình, nhân dân miền Nam không có con đường nào khác ngoài con đường cách mạng" }, { t: "sach", p: [125], m: "2.II.1.1" }, { t: "sach", p: [138], m: "2.II.2.3" }]
},
{
  id: "q133", bai: 12, canh: "b12c5", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 7 }], nhanDapAn: "dapAnAI",
  cau: "Trong hai tuyến vận tải mang tên Hồ Chí Minh, tuyến trên biển có số hiệu nào?",
  lc: ["559", "759", "551", "719"],
  dung: 1,
  viSao: "Trên biển là đường 759, trên bộ theo Trường Sơn là đường 559.",
  sai: {
    0: "559 là tuyến trên bộ. Hai số chỉ khác nhau chữ số đầu nên hay lẫn.",
    2: "Con số này không xuất hiện trong sách.",
    3: "719 là số trong tên cuộc hành quân “Lam Sơn 719” năm 1971."
  },
  nguon: [{ t: "sach", p: [128], m: "2.II.1.1", q: "cả trên bộ theo dãy Trường Sơn (đường 559" }, { t: "sach", p: [142], m: "2.II.2.4", q: "cuộc hành quân quy mô lớn “Lam Sơn 719” đánh vào Đường 9 - Nam Lào" }]
},
{
  id: "q134", bai: 12, canh: "b12c5", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 8 }], nhanDapAn: "dapAnAI",
  cau: "Đến cuối năm 1960, nhân dân ở 1.383 xã đã lập hình thức chính quyền nào qua phong trào Đồng khởi?",
  lc: ["Ủy ban kháng chiến hành chính", "Ủy ban Dân tộc giải phóng", "Chính quyền tự quản", "Chính phủ liên hiệp"],
  dung: 2,
  viSao: "Chính quyền cơ sở của địch tan rã, nhân dân tự lập chính quyền tự quản.",
  sai: {
    0: "Ủy ban kháng chiến hành chính lập trong kháng chiến chống Pháp, những năm 1947-1950.",
    1: "Ủy ban Dân tộc giải phóng gắn với Cách mạng Tháng Tám năm 1945.",
    3: "Chính phủ liên hiệp là chuyện ở miền Bắc, giai đoạn 1945-1946."
  },
  nguon: [{ t: "sach", p: [128], m: "2.II.1.1", q: "nhân dân lập chính quyền tự quản" }, { t: "sach", p: [115], m: "2.I.2.1" }, { t: "sach", p: [84], m: undefined }, { t: "sach", p: [110], m: "2.I.1.2" }]
},
{
  id: "q135", bai: 13, canh: "b13c2", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 9 }], nhanDapAn: "dapAnAI",
  cau: "Theo Đại hội III, xây dựng chủ nghĩa xã hội ở miền Bắc có tác dụng gì đối với cuộc đấu tranh thống nhất nước nhà?",
  lc: ["Tạo điều kiện để miền Nam cùng miền Bắc tiến hành cải tạo xã hội chủ nghĩa.", "Củng cố miền Bắc thành cơ sở vững mạnh cho cuộc đấu tranh thống nhất nước nhà.", "Tạo điều kiện để chuyển nhiệm vụ giải phóng miền Nam thành nhiệm vụ trực tiếp của miền Bắc.", "Chuẩn bị cho cuộc đấu tranh thống nhất nước nhà sau khi miền Bắc hoàn thành xây dựng chủ nghĩa xã hội."],
  dung: 1,
  viSao: "Xây dựng miền Bắc cũng là góp phần vào thống nhất, vì miền Bắc vững thì cuộc đấu tranh thống nhất mới có chỗ dựa.",
  sai: {
    0: "Miền Nam lúc này làm cách mạng dân tộc dân chủ nhân dân, chưa cải tạo xã hội chủ nghĩa.",
    2: "Giải phóng miền Nam là nhiệm vụ miền Nam giữ vai trò quyết định trực tiếp. Miền Bắc hậu thuẫn.",
    3: "Hai việc làm đồng thời, không đợi miền Bắc xây dựng xong."
  },
  nguon: [{ t: "sach", p: [130], m: "2.II.1.2", q: "củng cố miền Bắc trở thành cơ sở vững mạnh cho cuộc đấu tranh thống nhất nước nhà" }, { t: "sach", p: [129], m: "2.II.1.2" }]
},
{
  id: "q136", bai: 13, canh: "b13c3", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 10 }], nhanDapAn: "dapAnAI",
  cau: "Điển hình thi đua trong công nghiệp miền Bắc thời kỳ kế hoạch 5 năm lần thứ nhất (1961 - 1965) là đơn vị nào?",
  lc: ["Trường cấp II Bắc Lý", "Hợp tác xã Đại Phong", "Hợp tác xã thủ công nghiệp Thành Công", "Nhà máy cơ khí Duyên Hải"],
  dung: 3,
  viSao: "Công nghiệp là Nhà máy cơ khí Duyên Hải ở Hải Phòng.",
  sai: {
    0: "Bắc Lý là trường học, điển hình của ngành giáo dục.",
    1: "Đại Phong ở Quảng Bình, điển hình của nông nghiệp.",
    2: "Thành Công ở Thanh Hóa, điển hình của tiểu thủ công nghiệp. Chữ công nghiệp trong tên dễ gây nhầm."
  },
  nguon: [{ t: "sach", p: [131], m: "2.II.1.2", q: "trong công nghiệp có phong trào thi đua với Nhà máy cơ khí Duyên Hải (Hải Phòng)" }]
},
{
  id: "q137", bai: 13, canh: "b13c3", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 11 }], nhanDapAn: "dapAnAI",
  cau: "Trường cấp II Bắc Lý, điển hình thi đua của ngành giáo dục, thuộc tỉnh thành nào?",
  lc: ["Quảng Bình", "Hà Nam", "Thanh Hóa", "Hà Nội"],
  dung: 1,
  viSao: "Trường cấp II Bắc Lý ở Hà Nam.",
  sai: {
    0: "Quảng Bình là nơi có Hợp tác xã Đại Phong, điển hình nông nghiệp.",
    2: "Thanh Hóa là nơi có Hợp tác xã Thành Công, điển hình tiểu thủ công nghiệp.",
    3: "Hà Nội không có trong danh sách điển hình này của sách. Chữ Hà ở đầu tên dễ gây nhầm."
  },
  nguon: [{ t: "sach", p: [131], m: "2.II.1.2", q: "trong ngành giáo dục có phong trào thi đua học tập Trường cấp II Bắc Lý (Hà Nam)" }]
},
{
  id: "q138", bai: 13, canh: "b13c3", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 12 }], nhanDapAn: "dapAnAI",
  cau: "Phong trào thi đua nào được sách nêu riêng cho quân đội trong kế hoạch 5 năm lần thứ nhất?",
  lc: ["Bốn bám", "Ba nhất", "Đồng khởi", "Bình dân học vụ"],
  dung: 1,
  viSao: "Sách ghi riêng cho quân đội là phong trào thi đua “Ba nhất”.",
  sai: {
    0: "“Bốn bám” là phương châm ở nông thôn miền Nam khi chống Mỹ.",
    2: "Đồng khởi là phong trào nổi dậy ở miền Nam những năm 1959-1960.",
    3: "Bình dân học vụ là phong trào xóa mù chữ sau Cách mạng Tháng Tám."
  },
  nguon: [{ t: "sach", p: [131], m: "2.II.1.2", q: "trong quân đội có phong trào thi đua “Ba nhất”" }, { t: "sach", p: [137], m: "2.II.2.3" }, { t: "sach", p: [128], m: "2.II.1.1" }, { t: "sach", p: [107], m: "2.I.1.2" }]
},
{
  id: "q139", bai: 13, canh: "b13c4", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 13 }], nhanDapAn: "dapAnAI",
  cau: "Ai được cử làm Bí thư Trung ương Cục miền Nam khi cơ quan này được thành lập năm 1961?",
  lc: ["Nguyễn Văn Linh", "Trường Chinh", "Lê Văn Lương", "Lê Duẩn"],
  dung: 0,
  viSao: "Nguyễn Văn Linh được cử làm Bí thư Trung ương Cục miền Nam khi cơ quan này thành lập.",
  sai: {
    1: "Trường Chinh được bầu lại làm Tổng Bí thư tại Đại hội II.",
    2: "Lê Văn Lương gắn với Đại hội II, năm 1951.",
    3: "Lê Duẩn từng là Bí thư Xứ ủy Nam Bộ từ năm 1954, tới năm 1960 là Bí thư Thứ nhất. Đây là chỗ dễ nhầm nhất."
  },
  nguon: [{ t: "sach", p: [132], m: "2.II.1.2", q: "Nguyễn Văn Linh được cử làm Bí thư Trung ương Cục" }, { t: "sach", p: [126], m: "2.II.1.1" }, { t: "sach", p: [128, 129], m: "2.II.1.2" }, { t: "sach", p: [117], m: "2.I.3.1" }]
},
{
  id: "q140", bai: 13, canh: "b13c5", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 14 }], nhanDapAn: "dapAnAI",
  cau: "Năm 1961, Mặt trận Dân tộc giải phóng miền Nam Việt Nam làm thêm chức năng của tổ chức nào?",
  lc: ["Hội đồng Chính phủ miền Bắc", "Trung ương Cục miền Nam", "Chính quyền cách mạng", "Xứ ủy Nam Bộ"],
  dung: 2,
  viSao: "Mặt trận vừa tập hợp quần chúng, vừa làm thêm việc của chính quyền cách mạng.",
  sai: {
    0: "Mặt trận là tổ chức ở miền Nam, không làm thay cơ quan của miền Bắc.",
    1: "Trung ương Cục là cơ quan của Đảng, chỉ đạo toàn bộ công tác đảng ở miền Nam.",
    3: "Xứ ủy Nam Bộ cũng là tổ chức của Đảng, được tái lập tháng 10/1954."
  },
  nguon: [{ t: "sach", p: [132], m: "2.II.1.2", q: "Mặt trận Dân tộc giải phóng miền Nam Việt Nam làm thêm chức năng của chính quyền cách mạng." }, { t: "sach", p: [126], m: "2.II.1.1" }]
},
{
  id: "q141", bai: 13, canh: "b13c4", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 15 }], nhanDapAn: "dapAnAI",
  cau: "Ngày 15/2/1961, các lực lượng vũ trang cách mạng ở miền Nam được thống nhất dưới tên gọi nào?",
  lc: ["Việt Nam Tuyên truyền Giải phóng quân", "Quân giải phóng miền Nam Việt Nam", "Vệ quốc đoàn", "Việt Nam Giải phóng quân"],
  dung: 1,
  viSao: "Các lực lượng vũ trang ở miền Nam thống nhất với tên gọi Quân giải phóng miền Nam Việt Nam.",
  sai: {
    0: "Đội Việt Nam Tuyên truyền Giải phóng quân thành lập cuối năm 1944.",
    2: "Tên gọi này không xuất hiện trong sách ở giai đoạn chống Mỹ.",
    3: "Việt Nam Giải phóng quân là tên gọi năm 1945, khi thống nhất các lực lượng vũ trang trước Cách mạng Tháng Tám. Tên rất giống nên dễ nhầm."
  },
  nguon: [{ t: "sach", p: [132], m: "2.II.1.2", q: "Ngày 15/2/1961, các lực lượng vũ trang ở miền Nam được thống nhất với tên gọi Quân giải phóng miền Nam Việt Nam." }, { t: "sach", p: [74, 77], m: undefined }]
},
{
  id: "q142", bai: 13, canh: "b13c6", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 16 }], nhanDapAn: "dapAnAI",
  cau: "Phương châm nào gắn với phong trào phá ấp chiến lược từ đầu năm 1963?",
  lc: ["Xe chưa qua, nhà không tiếc", "Tất cả vì miền Nam ruột thịt", "Bám đất, bám làng", "Mỗi người làm việc bằng hai"],
  dung: 2,
  viSao: "Phá ấp là giữ lấy đất và làng của mình, nên phương châm là “bám đất, bám làng”.",
  sai: {
    0: "“Xe chưa qua, nhà không tiếc” là khẩu hiệu bảo đảm giao thông ở miền Bắc.",
    1: "“Tất cả vì miền Nam ruột thịt” là tinh thần của miền Bắc chi viện miền Nam.",
    3: "“Mỗi người làm việc bằng hai” là phong trào thi đua ở miền Bắc."
  },
  nguon: [{ t: "sach", p: [132], m: "2.II.1.2", q: "phong trào đấu tranh phá “ấp chiến lược” phát triển mạnh mẽ, với phương châm “bám đất, bám làng”, “một tấc không đi, một ly không rời”" }, { t: "sach", p: [131], m: "2.II.1.2" }, { t: "sach", p: [135], m: "2.II.2.3" }]
},
{
  id: "q143", bai: 13, canh: "b13c6", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 17 }], nhanDapAn: "dapAnAI",
  cau: "Chiến thắng nào ngày 2/1/1963 ở Mỹ Tho tiêu biểu cho phong trào phá ấp chiến lược?",
  lc: ["Núi Thành", "Vạn Tường", "Ấp Bắc", "Plâyme"],
  dung: 2,
  viSao: "Ấp Bắc ở Mỹ Tho, ngày 2/1/1963, thuộc giai đoạn Chiến tranh đặc biệt.",
  sai: {
    0: "Núi Thành là tháng 5/1965, khi đánh với quân Mỹ.",
    1: "Vạn Tường là tháng 8/1965, thuộc giai đoạn Chiến tranh cục bộ.",
    3: "Plâyme là tháng 11/1965."
  },
  nguon: [{ t: "sach", p: [132], m: "2.II.1.2", q: "chiến thắng vang dội ở Ấp Bắc (Mỹ Tho) vào ngày 2/1/1963" }, { t: "sach", p: [137], m: "2.II.2.3" }]
},
{
  id: "q144", bai: 14, canh: "b14c1", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 18 }], nhanDapAn: "dapAnAI",
  cau: "Khẩu hiệu chung của nhân dân cả nước được nêu trong đường lối kháng chiến chống Mỹ năm 1965 là gì?",
  lc: ["Mỗi người làm việc bằng hai", "Một tấc không đi, một ly không rời", "Tất cả để đánh thắng giặc Mỹ xâm lược", "Xe chưa qua, nhà không tiếc"],
  dung: 2,
  viSao: "Khẩu hiệu chung cho cả nước, nêu trong đường lối năm 1965.",
  sai: {
    0: "Đây là phong trào thi đua ở miền Bắc, gắn với Lời kêu gọi của Chủ tịch Hồ Chí Minh.",
    1: "Đây là phương châm của phong trào phá ấp chiến lược ở miền Nam.",
    3: "Đây là khẩu hiệu trong bảo đảm giao thông vận tải ở miền Bắc."
  },
  nguon: [{ t: "sach", p: [135], m: "2.II.2.2", q: "Khẩu hiệu chung của nhân dân cả nước lúc này là “Tất cả để đánh thắng giặc Mỹ xâm lược”." }, { t: "sach", p: [131, 132], m: "2.II.1.2" }, { t: "sach", p: [135], m: "2.II.2.3" }]
},
{
  id: "q145", bai: 14, canh: "b14c2", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 19 }], nhanDapAn: "dapAnAI",
  cau: "Khi miền Bắc chuyển hướng kinh tế sang thời chiến, phong trào sản xuất nào được đẩy mạnh ở nhiều địa phương?",
  lc: ["Khai hoang, mở rộng diện tích canh tác.", "Cải tiến nông cụ, phát triển cơ khí nhỏ.", "Thâm canh, tăng vụ.", "Chuyên canh, mở rộng vùng trồng cây công nghiệp."],
  dung: 2,
  viSao: "Thâm canh, tăng vụ giúp tăng sản lượng trên ruộng đang có, nên vẫn bảo đảm lương thực khi có chiến tranh.",
  sai: {
    0: "Nghe hợp lý, nhưng sách không nêu khai hoang là phong trào được đẩy mạnh lúc này.",
    1: "Có trang bị cơ khí nhỏ cho hợp tác xã, nhưng sách kể đó là cơ sở vật chất, không gọi là phong trào.",
    3: "Cây công nghiệp được coi trọng trong kế hoạch 5 năm 1961-1965, trước khi chuyển hướng."
  },
  nguon: [{ t: "sach", p: [136], m: "2.II.2.3", q: "Phong trào thâm canh tăng vụ được đẩy mạnh ở nhiều địa phương." }, { t: "sach", p: [130], m: "2.II.1.2" }]
},
{
  id: "q146", bai: 14, canh: "b14c3", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 20 }], nhanDapAn: "dapAnAI",
  cau: "Chiến thắng nào tháng 8/1965 thúc đẩy cao trào đánh Mỹ, diệt ngụy trên khắp chiến trường miền Nam?",
  lc: ["Vạn Tường", "Ấp Bắc", "Plâyme", "Núi Thành"],
  dung: 0,
  viSao: "Sách ghi rõ cao trào “đánh Mỹ, diệt ngụy” dâng lên sau chiến thắng Vạn Tường.",
  sai: {
    1: "Ấp Bắc là ngày 2/1/1963, gắn với phong trào phá ấp chiến lược.",
    2: "Plâyme là tháng 11/1965, sau Vạn Tường ba tháng.",
    3: "Núi Thành là tháng 5/1965, trước Vạn Tường. Ba trận cùng năm nên cần nhớ tháng."
  },
  nguon: [{ t: "sach", p: [137], m: "2.II.2.3", q: "Sau chiến thắng Vạn Tường, một cao trào “đánh Mỹ, diệt ngụy” dâng lên mạnh mẽ khắp chiến trường miền Nam." }, { t: "sach", p: [132], m: "2.II.1.2" }]
},
{
  id: "q147", bai: 14, canh: "b14c3", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 21 }], nhanDapAn: "dapAnAI",
  cau: "Trong phương châm Bốn bám, nội dung nào gắn trực tiếp với tổ chức Đảng?",
  lc: ["Đảng bám đô thị", "Đảng bám dân", "Đảng bám đất", "Đảng bám địch"],
  dung: 1,
  viSao: "Bốn bám gồm: cấp trên bám cấp dưới, Đảng bám dân, dân bám đất, bộ đội du kích bám địch.",
  sai: {
    0: "Bốn bám là phương châm ở nông thôn, không có bám đô thị.",
    2: "Bám đất là việc của dân.",
    3: "Bám địch là việc của bộ đội, du kích."
  },
  nguon: [{ t: "sach", p: [137], m: "2.II.2.3", q: "Cấp trên bám cấp dưới; Đảng bám dân; dân bám đất; bộ đội du kích bám địch, đánh địch" }]
},
{
  id: "q148", bai: 13, canh: "b13c5", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 22 }], nhanDapAn: "dapAnAI",
  cau: "Cùng với quân sự và chính trị, lĩnh vực nào hợp thành ba mũi giáp công ở miền Nam?",
  lc: ["Binh vận", "Kinh tế", "Ngoại giao", "Văn hóa"],
  dung: 0,
  viSao: "Ba mũi giáp công là quân sự, chính trị và binh vận.",
  sai: {
    1: "Kinh tế không phải một mũi tiến công địch trong phương châm này.",
    2: "Ngoại giao là một mặt trận riêng, mở từ tháng 1/1967. Đây là chỗ dễ nhầm nhất.",
    3: "Văn hóa thuộc phần xây dựng hậu phương."
  },
  nguon: [{ t: "sach", p: [131], m: "2.II.1.2", q: "bằng ba mũi giáp công: quân sự, chính trị và binh vận" }, { t: "sach", p: [137, 138], m: "2.II.2.3" }]
},
{
  id: "q149", bai: 14, canh: "b14c4", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 23 }], nhanDapAn: "dapAnAI",
  cau: "Sau cuộc Tổng tiến công và nổi dậy Tết Mậu Thân, Mỹ đã từng bước thu hẹp việc ném bom miền Bắc như thế nào?",
  lc: ["Ngừng ném bom từ vĩ tuyến 20 trở vào, sau đó ngừng ném bom toàn miền Bắc.", "Ngừng ném bom các đô thị, sau đó ngừng ném bom các tuyến giao thông trên toàn miền Bắc.", "Ngừng ném bom từ vĩ tuyến 20 trở ra, sau đó chỉ ngừng ném bom các đô thị ở phía nam vĩ tuyến 20.", "Ngừng ném bom từ vĩ tuyến 20 trở ra, sau đó ngừng hoàn toàn việc ném bom miền Bắc."],
  dung: 3,
  viSao: "Hai bước: ngày 31/3 thu hẹp việc ném bom từ vĩ tuyến 20 trở ra, ngày 1/11/1968 ngừng hoàn toàn trên miền Bắc.",
  sai: {
    0: "Bước sau đúng, bước đầu sai hướng: trở ra phía Bắc, không phải trở vào.",
    1: "Mỹ chia theo vĩ tuyến, không chia theo đô thị và tuyến giao thông.",
    2: "Bước đầu đúng, bước sau sai: ngừng hoàn toàn, không chỉ ở đô thị."
  },
  ghiChu: "Ở bước đầu, sách viết là ném bom hạn chế, đáp án viết là ngừng ném bom. Chữ hơi khác nhau, nhưng đây là lựa chọn duy nhất khớp cả hai bước.",
  nguon: [{ t: "sach", p: [139], m: "2.II.2.3", q: "ném bom hạn chế từ vĩ tuyến 20 trở ra phía Bắc (ngày 31/3) và sau đó ngừng hoàn toàn việc ném bom miền Bắc từ ngày 1/11/1968" }]
},
{
  id: "q150", bai: 14, canh: "b14c5", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 24 }], nhanDapAn: "dapAnAI",
  cau: "Đầu năm 1970, khu vực chiến lược nào ở Xiêng Khoảng bị Mỹ và lực lượng Vàng Pao lấn chiếm?",
  lc: ["Cánh đồng Chum", "Đồng bằng Khu V", "Đường 9 – Nam Lào", "Đông Bắc Campuchia"],
  dung: 0,
  viSao: "Cánh đồng Chum ở Xiêng Khoảng, thuộc Lào. Liên quân Lào - Việt Nam đã phản công, đánh bại cuộc lấn chiếm.",
  sai: {
    1: "Đồng bằng Khu V ở miền Nam Việt Nam.",
    2: "Đường 9 - Nam Lào gắn với cuộc hành quân “Lam Sơn 719” năm 1971. Cũng ở Lào nên dễ lẫn.",
    3: "Đông Bắc Campuchia là hướng khác, gắn với năm 1970 và cuộc hành quân “Toàn thắng 1/1971”."
  },
  nguon: [{ t: "sach", p: [141], m: "2.II.2.4", q: "lấn chiếm khu vực chiến lược Cánh đồng Chum (Xiêng Khoảng)" }, { t: "sach", p: [142], m: "2.II.2.4" }, { t: "sach", p: [136], m: "2.II.2.3" }]
},
{
  id: "q151", bai: 14, canh: "b14c5", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 25 }], nhanDapAn: "dapAnAI",
  cau: "Năm 1971, quân dân Việt Nam phối hợp với quân dân Lào đánh bại cuộc hành quân nào ở Đường 9 – Nam Lào?",
  lc: ["Cuộc phản công mùa khô 1966–1967", "Cuộc phản công mùa khô 1965–1966", "Lam Sơn 719", "Toàn thắng 1/1971"],
  dung: 2,
  viSao: "Đường 9 - Nam Lào đi với “Lam Sơn 719”.",
  sai: {
    0: "Mùa khô 1966-1967 là cuộc phản công của Mỹ trong Chiến tranh cục bộ, từ Tây Nguyên đến Sài Gòn.",
    1: "Mùa khô 1965-1966 cũng thuộc Chiến tranh cục bộ, ở Tây Nguyên, Khu V và Đông Nam Bộ.",
    3: "“Toàn thắng 1/1971” cùng năm, nhưng đánh vào Đông - Bắc Campuchia."
  },
  nguon: [{ t: "sach", p: [142], m: "2.II.2.4", q: "đánh bại cuộc hành quân quy mô lớn “Lam Sơn 719” đánh vào Đường 9 - Nam Lào" }, { t: "sach", p: [136, 137], m: "2.II.2.3" }]
},
{
  id: "q152", bai: 14, canh: "b14c5", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 26 }], nhanDapAn: "dapAnAI",
  cau: "Hướng chủ yếu mở đầu cuộc tiến công chiến lược Xuân – Hè 1972 là địa bàn nào?",
  lc: ["Đồng bằng Khu V", "Tây Nguyên", "Trị – Thiên", "Miền Đông Nam Bộ"],
  dung: 2,
  viSao: "Cuộc tiến công mở đầu ở Trị - Thiên, đánh vào tuyến phòng ngự của địch ở Đường 9, rồi mới sang các hướng khác.",
  sai: {
    0: "Đồng bằng Khu V là hướng đi sau cùng, cùng với Đồng bằng sông Cửu Long.",
    1: "Tây Nguyên là hướng tiếp theo. Tây Nguyên mở đầu là năm 1975, không phải 1972.",
    3: "Miền Đông Nam Bộ cũng là hướng tiếp theo."
  },
  nguon: [{ t: "sach", p: [142], m: "2.II.2.4", q: "mở cuộc tiến công chiến lược bắt đầu từ hướng chủ yếu là Trị - Thiên" }, { t: "sach", p: [144], m: "2.II.2.4" }]
},
{
  id: "q153", bai: 14, canh: "b14c6", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 27 }], nhanDapAn: "dapAnAI",
  cau: "Cảng nào ở Quảng Trị bị quân đội Sài Gòn chiếm ngay đêm 27/1/1973?",
  lc: ["Cửa Việt", "Đà Nẵng", "Hải Phòng", "Sài Gòn"],
  dung: 0,
  viSao: "Cửa Việt bị chiếm ngay đêm ký Hiệp định Paris, cho thấy đối phương phá hoại Hiệp định từ đầu.",
  sai: {
    1: "Đà Nẵng không ở Quảng Trị.",
    2: "Hải Phòng ở miền Bắc, là nơi bị ném bom B.52 cuối năm 1972.",
    3: "Sài Gòn do chính quyền Sài Gòn giữ sẵn, không phải nơi bị lấn chiếm."
  },
  nguon: [{ t: "sach", p: [143], m: "2.II.2.4", q: "cảng Cửa Việt (Quảng Trị) bị chiếm ngay đêm 27/1/1973" }, { t: "sach", p: [140], m: "2.II.2.4" }]
},
{
  id: "q154", bai: 14, canh: "b14c6", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 28 }], nhanDapAn: "dapAnAI",
  cau: "Từ tháng 10/1973, Trung ương Đảng chỉ đạo thành lập đơn vị nào nhằm tiêu diệt quân chủ lực của đối phương?",
  lc: ["Các đơn vị dân công hỏa tuyến", "Các đội du kích địa phương", "Các đội tự vệ quần chúng", "Các quân đoàn chủ lực"],
  dung: 3,
  viSao: "Muốn tiêu diệt quân chủ lực của đối phương thì phải có đơn vị chủ lực lớn, tức là các quân đoàn.",
  sai: {
    0: "Dân công phục vụ chiến đấu, không phải để tiêu diệt quân chủ lực.",
    1: "Du kích đánh tại chỗ, quy mô nhỏ.",
    2: "Tự vệ bảo vệ quần chúng và cơ sở, không đủ sức đánh quân chủ lực."
  },
  nguon: [{ t: "sach", p: [143], m: "2.II.2.4", q: "chỉ đạo thành lập các quân đoàn chủ lực nhằm tiêu diệt quân chủ lực của địch" }]
},
{
  id: "q155", bai: 14, canh: "b14c7", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 1, cau: 29 }], nhanDapAn: "dapAnAI",
  cau: "Sau thắng lợi ở Tây Nguyên, Bộ Chính trị đã điều chỉnh quyết tâm chiến lược giải phóng miền Nam như thế nào?",
  lc: ["Giữ kế hoạch hai năm, lấy thắng lợi ở Tây Nguyên làm cơ sở chuẩn bị tổng công kích trong năm 1976.", "Tập trung giải phóng các tỉnh ven biển miền Trung, sau đó mới quyết định thời điểm tiến công Sài Gòn.", "Quyết định giải phóng miền Nam ngay trong năm 1975, sau đó xác định phải hoàn thành trước mùa mưa.", "Giải phóng miền Trung trước mùa mưa, dành mùa khô tiếp theo để hoàn thành giải phóng miền Nam."],
  dung: 2,
  viSao: "Hai mốc liền nhau: ngày 18/3 quyết định giải phóng trong năm 1975, ngày 25/3 bổ sung là trước mùa mưa.",
  sai: {
    0: "Đây là kế hoạch hai năm ban đầu, trước thắng lợi ở Tây Nguyên.",
    1: "Quyết định giải phóng miền Nam có từ ngày 18/3, trước khi giải phóng Huế và Đà Nẵng.",
    3: "Mốc trước mùa mưa là cho cả miền Nam, không chỉ miền Trung."
  },
  nguon: [{ t: "sach", p: [144], m: "2.II.2.4", q: "Bộ Chính trị họp ngày 18/3/1975 ra quyết định giải phóng miền Nam trong năm 1975" }, { t: "sach", p: [144], m: "2.II.2.4", q: "Ngày 25/3/1975, Bộ Chính trị bổ sung quyết tâm chiến lược giải phóng miền Nam trước mùa mưa." }, { t: "sach", p: [143], m: "2.II.2.4" }]
},
{
  id: "q156", bai: 12, canh: "b12c1", nhan: ["decuong"], goc: [{ t: "decuong", cau: 44 }], nhanDapAn: "dapAnAI",
  cau: "Vì sao sau Hiệp định Genève, Đảng xác định hai chiến lược cách mạng khác nhau ở hai miền?",
  lc: ["Hai miền có nhiệm vụ trực tiếp khác nhau nhưng cùng hướng tới thống nhất đất nước.", "Hai miền có mục tiêu riêng, không cùng thực hiện nhiệm vụ thống nhất đất nước.", "Miền Nam chỉ cần đấu tranh thi hành Hiệp định Genève, chưa tiếp tục cách mạng dân tộc dân chủ.", "Miền Bắc đã hoàn thành xây dựng chủ nghĩa xã hội, miền Nam tiếp tục cách mạng dân tộc dân chủ."],
  dung: 0,
  viSao: "Miền Bắc đã giải phóng, miền Nam thì chưa, nên nhiệm vụ trực tiếp khác nhau. Đích chung vẫn là thống nhất đất nước.",
  sai: {
    1: "Hai miền có mục tiêu cụ thể riêng, nhưng cùng hướng vào mục tiêu chung. Vế sau sai.",
    2: "Miền Nam vẫn tiếp tục cách mạng dân tộc dân chủ nhân dân.",
    3: "Miền Bắc mới bắt đầu đi lên chủ nghĩa xã hội, chưa hoàn thành."
  },
  nguon: [{ t: "sach", p: [129], m: "2.II.1.2", q: "có mục tiêu cụ thể riêng, song trước mắt đều hướng vào mục tiêu chung là giải phóng miền Nam, hòa bình, thống nhất đất nước" }, { t: "sach", p: [124], m: "2.II.1.1" }, { t: "sach", p: [127, 128], m: "2.II.1.1" }]
},
{
  id: "q157", bai: 13, canh: "b13c2", nhan: ["decuong"], goc: [{ t: "decuong", cau: 49 }], nhanDapAn: "dapAnAI",
  cau: "Vì sao Đại hội III (1960) xác định cách mạng miền Nam có vai trò quyết định trực tiếp đối với giải phóng miền Nam?",
  lc: ["Miền Nam quyết định nhất sự phát triển toàn bộ cách mạng Việt Nam.", "Miền Nam trực tiếp đấu tranh giải phóng, góp phần thực hiện thống nhất đất nước.", "Miền Nam giữ vai trò hậu phương chiến lược, bảo đảm xây dựng miền Bắc.", "Miền Nam có thể giành thắng lợi độc lập với sự hậu thuẫn của miền Bắc."],
  dung: 1,
  viSao: "Miền Nam là nơi trực tiếp đánh đổ ách thống trị của đế quốc Mỹ và tay sai.",
  sai: {
    0: "Quyết định nhất là vai trò của miền Bắc. Đây là cặp dễ nhầm nhất của Đại hội III.",
    2: "Hậu phương là miền Bắc, không phải miền Nam.",
    3: "Hai miền gắn bó với nhau, không phải miền Nam thắng một cách độc lập."
  },
  nguon: [{ t: "sach", p: [129], m: "2.II.1.2", q: "giữ vai trò quyết định trực tiếp đối với sự nghiệp giải phóng miền Nam khỏi ách thống trị của đế quốc Mỹ và bè lũ tay sai" }]
},
{
  id: "q158", bai: 13, canh: "b13c4", nhan: ["decuong"], goc: [{ t: "decuong", cau: 50 }], nhanDapAn: "dapAnAI",
  cau: "Một sinh viên mô tả chiến lược “Chiến tranh đặc biệt” của Mỹ (1961 - 1965). Mô tả nào đúng?",
  lc: ["Lấy quân viễn chinh Mỹ làm lực lượng chủ lực, kết hợp hành quân tìm diệt.", "Dựa chủ yếu vào quân đội Sài Gòn, cố vấn và vũ khí Mỹ; coi “ấp chiến lược” là quốc sách.", "Rút quân Mỹ, giao quân đội Sài Gòn đảm nhiệm chiến tranh dưới sự hỗ trợ không quân Mỹ.", "Đưa quân đồng minh trực tiếp giữ vai trò chủ yếu, thay quân đội Sài Gòn trên chiến trường."],
  dung: 1,
  viSao: "Công thức là cố vấn, vũ khí Mỹ và quân chủ lực Việt Nam Cộng hòa, cùng quốc sách ấp chiến lược.",
  sai: {
    0: "Đây là Chiến tranh cục bộ (1965-1968).",
    2: "Đây là Việt Nam hóa chiến tranh (1969-1973), khi quân Mỹ rút dần.",
    3: "Quân đồng minh vào cùng quân Mỹ trong Chiến tranh cục bộ, và không thay quân đội Sài Gòn."
  },
  nguon: [{ t: "sach", p: [131], m: "2.II.1.2", q: "thực hiện công thức “cố vấn, vũ khí Mỹ và quân chủ lực Việt Nam Cộng hòa”" }, { t: "sach", p: [133], m: "2.II.2.1" }, { t: "sach", p: [141], m: "2.II.2.4" }]
},
{
  id: "q159", bai: 13, canh: "b13c1", nhan: ["decuong"], goc: [{ t: "decuong", cau: 51 }], nhanDapAn: "dapAnAI",
  cau: "Đại hội nào xác định đồng thời hai chiến lược cách mạng ở hai miền Nam - Bắc?",
  lc: ["Đại hội II của Đảng năm 1951.", "Đại hội IV của Đảng năm 1976.", "Đại hội III của Đảng năm 1960.", "Đại hội I của Đảng năm 1935."],
  dung: 2,
  viSao: "Đại hội III (9/1960) quyết định thực hiện đồng thời hai chiến lược cách mạng ở hai miền.",
  sai: {
    0: "Năm 1951 cả nước còn chống Pháp, chưa chia hai miền.",
    1: "Đại hội IV họp sau khi đất nước đã thống nhất.",
    3: "Đại hội I họp năm 1935, Đảng còn hoạt động bí mật."
  },
  nguon: [{ t: "sach", p: [129], m: "2.II.1.2", q: "thực hiện đồng thời hai chiến lược cách mạng khác nhau ở hai miền" }, { t: "sach", p: [128], m: "2.II.1.2" }, { t: "sach", p: [46, 47], m: undefined }]
},
{
  id: "q160", bai: 13, canh: "b13c1", nhan: ["decuong"], goc: [{ t: "decuong", cau: 56 }], nhanDapAn: "dapAnAI",
  cau: "Chiến lược cách mạng được xác định cho miền Bắc tại Đại hội III năm 1960 là gì?",
  lc: ["Tiến hành cách mạng xã hội chủ nghĩa.", "Tiến hành cách mạng dân tộc dân chủ.", "Tiến hành cách mạng giải phóng dân tộc..", "Tiến hành cách mạng ruộng đất"],
  dung: 0,
  viSao: "Miền Bắc đã giải phóng nên tiến hành cách mạng xã hội chủ nghĩa.",
  sai: {
    1: "Cách mạng dân tộc dân chủ là của miền Nam.",
    2: "Miền Bắc đã được giải phóng từ sau Hiệp định Genève.",
    3: "Cải cách ruộng đất ở miền Bắc đã cơ bản xong từ tháng 7/1956."
  },
  nguon: [{ t: "sach", p: [129], m: "2.II.1.2", q: "đẩy mạnh cách mạng xã hội chủ nghĩa ở miền Bắc" }, { t: "sach", p: [124], m: "2.II.1.1" }]
},
{
  id: "q161", bai: 13, canh: "b13c1", nhan: ["decuong"], goc: [{ t: "decuong", cau: 59 }], nhanDapAn: "dapAnAI",
  cau: "Chiến lược cách mạng được xác định cho miền Nam tại Đại hội III năm 1960 là gì?",
  lc: ["Tiến hành cách mạng xã hội chủ nghĩa.", "Tiến hành cải tạo công thương nghiệp.", "Tiến hành cách mạng ruộng đất riêng biệt.", "Tiến hành cách mạng dân tộc dân chủ nhân dân."],
  dung: 3,
  viSao: "Miền Nam còn dưới ách thống trị của Mỹ và tay sai, nên tiếp tục cách mạng dân tộc dân chủ nhân dân.",
  sai: {
    0: "Cách mạng xã hội chủ nghĩa là của miền Bắc. Đây là chỗ hay bị đảo.",
    1: "Cải tạo công thương nghiệp tư bản tư doanh là việc ở miền Bắc, từ năm 1959.",
    2: "Ruộng đất nằm trong cách mạng dân tộc dân chủ, không phải một chiến lược riêng."
  },
  nguon: [{ t: "sach", p: [129], m: "2.II.1.2", q: "tiến hành cách mạng dân tộc dân chủ nhân dân ở miền Nam" }, { t: "sach", p: [125], m: "2.II.1.1" }]
},
{
  id: "q162", bai: 14, canh: "b14c8", nhan: ["decuong"], goc: [{ t: "decuong", cau: 40 }], nhanDapAn: "dapAnAI",
  cau: "Bài học lãnh đạo chung của Đảng qua hai cuộc kháng chiến chống thực dân Pháp và chống đế quốc Mỹ là gì?",
  lc: ["Đề ra đường lối phù hợp, phát huy sức mạnh toàn dân, tổ chức thực hiện linh hoạt và nắm bắt thời cơ.", "Tập trung xây dựng quân chủ lực, lấy thắng lợi quân sự làm điều kiện duy nhất cho thắng lợi chung.", "Lấy viện trợ quốc tế làm nhân tố quyết định, kết hợp đấu tranh quân sự và ngoại giao.", "Giữ nguyên mọi kế hoạch đã đề ra, tránh điều chỉnh trước thay đổi của tình hình thực tiễn."],
  dung: 0,
  viSao: "Hai lần tổng kết của sách đều nêu đường lối đúng đắn, sức mạnh toàn dân và cách tổ chức phù hợp từng giai đoạn.",
  sai: {
    1: "Quân sự không phải điều kiện duy nhất. Sách nói tới phương pháp cách mạng tổng hợp.",
    2: "Ủng hộ quốc tế quan trọng, nhưng phương châm là dựa vào sức mình là chính.",
    3: "Ngược lại, kế hoạch được điều chỉnh theo thời cơ, như mùa Xuân 1975."
  },
  nguon: [{ t: "sach", p: [122], m: "2.I.4", q: "đề ra đường lối đúng đắn, sáng tạo, phù hợp với thực tiễn lịch sử của cuộc kháng chiến ngay từ những ngày đầu" }, { t: "sach", p: [145], m: "2.II.3", q: "huy động sức mạnh toàn dân đánh Mỹ, cả nước đánh Mỹ" }, { t: "sach", p: [134], m: "2.II.2.2" }, { t: "sach", p: [144], m: "2.II.2.4" }]
},
{
  id: "q163", bai: 14, canh: "b14c4", nhan: ["decuong"], goc: [{ t: "decuong", cau: 46 }], nhanDapAn: "dapAnAI",
  cau: "Một sinh viên đánh giá Tết Mậu Thân 1968 chỉ qua kết quả quân sự. Cách bổ sung nào khoa học?",
  lc: ["Xem xét cả kết quả, hạn chế quân sự và tác động chính trị, chiến lược đối với Mỹ.", "Lấy việc Mỹ chấp nhận đàm phán làm bằng chứng mọi mục tiêu quân sự đã đạt.", "Chỉ đánh giá ảnh hưởng đối với dư luận quốc tế, bỏ qua diễn biến tại chiến trường.", "Lấy diện tích địa bàn kiểm soát sau tiến công làm thước đo duy nhất về ý nghĩa."],
  dung: 0,
  viSao: "Cần nhìn đủ ba mặt: kết quả, hạn chế và tác động chiến lược buộc Mỹ phải đàm phán.",
  sai: {
    1: "Mỹ chấp nhận đàm phán là thắng lợi lớn, nhưng không có nghĩa mọi mục tiêu quân sự đều đạt. Ta bị tổn thất lớn.",
    2: "Bỏ qua chiến trường thì cũng phiến diện như bạn sinh viên, chỉ đổi sang mặt khác.",
    3: "Một thước đo duy nhất không nói được tác động làm phá sản Chiến tranh cục bộ."
  },
  nguon: [{ t: "sach", p: [138], m: "2.II.2.3", q: "là một đòn tiến công chiến lược đánh vào tận hang ổ kẻ thù" }, { t: "sach", p: [139], m: "2.II.2.3", q: "chúng ta đã phạm sai lầm chủ quan trong việc đánh giá tình hình" }]
},
{
  id: "q164", bai: 14, canh: "b14c7", nhan: ["decuong"], goc: [{ t: "decuong", cau: 47 }], nhanDapAn: "dapAnAI",
  cau: "Chiến dịch mở đầu cuộc Tổng tiến công chiến lược mùa Xuân 1975 là chiến dịch nào?",
  lc: ["Chiến dịch Tây Nguyên.", "Chiến dịch Huế - Đà Nẵng.", "Chiến dịch Hồ Chí Minh.", "Chiến dịch Đường 9 - Nam Lào."],
  dung: 0,
  viSao: "Mở đầu là Chiến dịch Tây Nguyên, đánh vào thị xã Buôn Ma Thuột ngày 10/3/1975.",
  sai: {
    1: "Huế - Đà Nẵng là chiến dịch thứ hai, từ ngày 21/3.",
    2: "Chiến dịch Hồ Chí Minh là chiến dịch cuối cùng, từ ngày 26/4.",
    3: "Đường 9 - Nam Lào là năm 1971."
  },
  nguon: [{ t: "sach", p: [144], m: "2.II.2.4", q: "Cuộc Tổng tiến công và nổi dậy mùa Xuân 1975 bắt đầu bằng Chiến dịch Tây Nguyên, mở tiến công vào thị xã Buôn Ma Thuột ngày 10/3/1975" }, { t: "sach", p: [142], m: "2.II.2.4" }]
},
{
  id: "q165", bai: 14, canh: "b14c6", nhan: ["decuong"], goc: [{ t: "decuong", cau: 52 }], nhanDapAn: "dapAnAI",
  cau: "Hiệp định Paris về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam được ký vào thời gian nào?",
  lc: ["Ngày 21 tháng 7 năm 1954", "Ngày 30 tháng 4 năm 1975", "Ngày 27 tháng 1 năm 1973", "Ngày 18 tháng 12 năm 1972"],
  dung: 2,
  viSao: "Hiệp định Paris ký ngày 27/1/1973, sau thất bại của Mỹ trong 12 ngày đêm cuối năm 1972.",
  sai: {
    0: "21/7/1954 là Hiệp định Genève.",
    1: "30/4/1975 là ngày giải phóng Sài Gòn.",
    3: "Tháng 12/1972 là lúc Mỹ rải bom B.52 xuống Hà Nội, Hải Phòng, trước khi ký."
  },
  ghiChu: "Slide 14 (tr. 21) ghi ngày 21/1/1973. Web theo sách.",
  nguon: [{ t: "sach", p: [142], m: "2.II.2.4", q: "Ngày 27/1/1973, Mỹ phải ký kết “Hiệp định về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam”." }, { t: "sach", p: [140, 144], m: "2.II.2.4" }, { t: "sach", p: [121], m: "2.I.3.3" }]
},
{
  id: "q166", bai: 14, canh: "b14c8", nhan: ["decuong"], goc: [{ t: "decuong", cau: 60 }], nhanDapAn: "dapAnAI",
  cau: "Để làm rõ vai trò hậu phương lớn của miền Bắc trong thắng lợi năm 1975, nhóm sinh viên nên phân tích gì?",
  lc: ["Chỉ phân tích các trận chống chiến tranh phá hoại ở miền Bắc.", "Chỉ phân tích thành tựu xây dựng kinh tế và công nghiệp miền Bắc.", "Kết hợp xây dựng miền Bắc, chiến đấu bảo vệ hậu phương và chi viện sức người, sức của cho miền Nam.", "Chỉ phân tích hoạt động vận chuyển hậu cần từ miền Bắc vào chiến trường."],
  dung: 2,
  viSao: "Vai trò hậu phương gồm đủ ba việc: xây dựng, chiến đấu bảo vệ, và chi viện cho miền Nam.",
  sai: {
    0: "Mới nói được việc chiến đấu bảo vệ miền Bắc.",
    1: "Mới nói được việc xây dựng kinh tế.",
    3: "Mới nói được một phần của việc chi viện."
  },
  nguon: [{ t: "sach", p: [140], m: "2.II.2.4", q: "hậu phương miền Bắc xã hội chủ nghĩa đã bảo đảm 80% bộ đội chủ lực, 70% vũ khí và lương thực, 65% thực phẩm cho chiến trường miền Nam" }]
},
{
  id: "q167", bai: 12, canh: "b12c2", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [152], cau: 33 }], nhanDapAn: "dapAnAI",
  cau: "Tháng 9/1954, Bộ Chính trị đề ra nhiệm vụ chủ yếu trước mắt của miền Bắc là gì?",
  lc: ["Đấu tranh đòi thực dân Pháp và đế quốc Mỹ thi hành Hiệp định Genève", "Kháng chiến chống đế quốc Mỹ xâm lược và tay sai", "Hàn gắn vết thương chiến tranh, phục hồi kinh tế quốc dân, ổn định xã hội, ổn định đời sống nhân dân", "Tăng cường và mở rộng hoạt động quan hệ quốc tế"],
  dung: 2,
  viSao: "Vừa hết chiến tranh, việc trước mắt là hàn gắn vết thương và phục hồi kinh tế.",
  sai: {
    0: "Đấu tranh đòi thi hành Hiệp định là nhiệm vụ ở miền Nam lúc này.",
    1: "Kháng chiến chống Mỹ trên phạm vi cả nước được phát động năm 1965.",
    3: "Có trong danh sách nhiệm vụ của miền Bắc, nhưng không phải nội dung chủ yếu."
  },
  nguon: [{ t: "sach", p: [124], m: "2.II.1.1", q: "nhiệm vụ chủ yếu trước mắt của miền Bắc là hàn gắn vết thương chiến tranh, phục hồi kinh tế quốc dân" }, { t: "sach", p: [126], m: "2.II.1.1" }, { t: "sach", p: [133], m: "2.II.2.2" }]
},
{
  id: "q168", bai: 12, canh: "b12c4", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [152], cau: 34 }], nhanDapAn: "dapAnAI",
  cau: "Hội nghị nào của Đảng đã mở đường cho phong trào “Đồng khởi” ở miền Nam năm 1960?",
  lc: ["Hội nghị Trung ương 15 - Khóa II của Đảng (1/1959)", "Hội nghị Trung ương 14 - Khóa II của Đảng (11/1958)", "Hội nghị Trung ương 12 - Khóa II của Đảng (3/1957)", "Hội nghị Trung ương 13 - Khóa II của Đảng (12/1957)"],
  dung: 0,
  viSao: "Nghị quyết 15 cho phép dùng bạo lực cách mạng, tạo đà cho khởi nghĩa từng phần, đỉnh cao là Đồng khởi.",
  sai: {
    1: "Hội nghị 14 (11/1958) đề ra kế hoạch ba năm ở miền Bắc.",
    2: "Hội nghị 12 của khóa II không được sách gắn với cách mạng miền Nam. Chú ý: Hội nghị 12 của khóa III (12/1965) mới bàn về chống Mỹ.",
    3: "Hội nghị 13 (12/1957) đánh giá việc khôi phục kinh tế miền Bắc."
  },
  nguon: [{ t: "sach", p: [128], m: "2.II.1.1", q: "Nghị quyết 15 đã vạch rõ phương hướng tiến lên cho cách mạng miền Nam, tạo đà cho cuộc khởi nghĩa từng phần nổ ra ngày càng rộng lớn." }, { t: "sach", p: [125, 127], m: "2.II.1.1" }, { t: "sach", p: [133], m: "2.II.2.2" }]
},
{
  id: "q169", bai: 12, canh: "b12c4", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [154], cau: 43 }], nhanDapAn: "dapAnAI",
  cau: "Tháng 6/1956, Bộ Chính trị Đảng Lao động Việt Nam đưa ra tính chất của cách mạng miền Nam là gì?",
  lc: ["Dân tộc và chủ nghĩa xã hội", "Dân tộc và cách mạng", "Dân tộc và dân chủ", "Dân tộc và thời đại"],
  dung: 2,
  viSao: "Tháng 6/1956, Bộ Chính trị khẳng định tính chất của cuộc vận động ở miền Nam là dân tộc và dân chủ.",
  sai: {
    0: "Chủ nghĩa xã hội là hướng đi của miền Bắc lúc này.",
    1: "Cách mạng là tên gọi chung, không phải một tính chất.",
    3: "Thời đại không phải là chữ Bộ Chính trị dùng ở đây."
  },
  nguon: [{ t: "sach", p: [126], m: "2.II.1.1", q: "tính chất cuộc vận động cách mạng ở miền Nam là dân tộc và dân chủ" }, { t: "sach", p: [124], m: "2.II.1.1" }]
},
{
  id: "q170", bai: 13, canh: "b13c1", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [154, 155], cau: 46 }], nhanDapAn: "dapAnAI",
  cau: "Đại hội đại biểu toàn quốc lần thứ III (1960) đã bầu ai là Bí thư thứ nhất?",
  lc: ["Hồ Chí Minh", "Lê Duẩn", "Trường Chinh", "Nguyễn Văn Linh"],
  dung: 1,
  viSao: "Tại Đại hội III, Lê Duẩn là Bí thư Thứ nhất, Hồ Chí Minh là Chủ tịch Đảng.",
  sai: {
    0: "Hồ Chí Minh được bầu làm Chủ tịch Đảng. Sách cũng có câu hỏi riêng về chức này.",
    2: "Trường Chinh là Tổng Bí thư được bầu lại ở Đại hội II (1951).",
    3: "Nguyễn Văn Linh làm Bí thư Trung ương Cục miền Nam."
  },
  nguon: [{ t: "sach", p: [129], m: "2.II.1.2", q: "là Chủ tịch Đảng và bầu đồng chí Lê Duẩn là Bí thư Thứ nhất" }, { t: "sach", p: [117], m: "2.I.3.1" }, { t: "sach", p: [132], m: "2.II.1.2" }]
},
{
  id: "q171", bai: 13, canh: "b13c1", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [155], cau: 47 }], nhanDapAn: "dapAnAI",
  cau: "Đại hội đại biểu toàn quốc lần thứ III (1960) đã đưa mục tiêu chiến lược chung của cả nước là gì?",
  lc: ["Hoàn thành cách mạng xã hội chủ nghĩa ở miền Bắc", "Hoàn thành cách mạng dân tộc dân chủ nhân dân ở miền Nam", "Hoàn thành cải cách ruộng đất", "Giải phóng miền Nam, hòa bình, thống nhất đất nước"],
  dung: 3,
  viSao: "Câu hỏi về mục tiêu chung của cả nước, nên phải là điều cả hai miền cùng hướng tới.",
  sai: {
    0: "Đây là nhiệm vụ riêng của miền Bắc.",
    1: "Đây là nhiệm vụ riêng của miền Nam.",
    2: "Cải cách ruộng đất ở miền Bắc đã cơ bản hoàn thành từ tháng 7/1956."
  },
  nguon: [{ t: "sach", p: [129], m: "2.II.1.2", q: "trước mắt đều hướng vào mục tiêu chung là giải phóng miền Nam, hòa bình, thống nhất đất nước" }, { t: "sach", p: [124], m: "2.II.1.1" }]
},
{
  id: "q172", bai: 14, canh: "b14c5", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [153], cau: 39 }], nhanDapAn: "dapAnAI",
  cau: "Chủ trương của Đảng trong việc đối phó với chiến lược “Việt Nam hóa chiến tranh” (1969-1973) là?",
  lc: ["Lấy miền núi làm hướng tiến công chính, tập trung ngăn chặn và đẩy lùi chương trình “bình định” của địch", "Lấy nông thôn làm hướng tiến công chính, tập trung ngăn chặn và đẩy lùi chương trình “bình định” của địch", "Tác chiến chính quy trên quy mô lớn, đẩy mạnh đấu tranh chính trị", "Tác chiến chính quy trên quy mô lớn, tập trung ngăn chặn và đẩy lùi chiến thuật “trực thăng vận” của địch"],
  dung: 1,
  viSao: "Địch đẩy mạnh “bình định” nông thôn, nên ta lấy chính nông thôn làm hướng tiến công chính.",
  sai: {
    0: "Vế sau đúng, vế đầu sai: nông thôn, không phải miền núi.",
    2: "Tác chiến chính quy có được đẩy mạnh, nhưng phải đi cùng chiến tranh nhân dân địa phương. Đây không phải hướng chính.",
    3: "Chiến thuật “trực thăng vận” nằm trong Chiến tranh đặc biệt, từ năm 1961."
  },
  nguon: [{ t: "sach", p: [141], m: "2.II.2.4", q: "lấy nông thôn làm hướng tiến công chính, tập trung ngăn chặn và đẩy lùi chương trình “bình định” của địch" }, { t: "sach", p: [131], m: "2.II.1.2" }]
},
{
  id: "q173", bai: 14, canh: "b14c6", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [153], cau: 40 }], nhanDapAn: "dapAnAI",
  cau: "Tháng 7/1973, Ban Chấp hành Trung ương Đảng (khóa III) đã họp Hội nghị lần thứ 21 nêu rõ con đường cách mạng của nhân dân miền Nam là gì?",
  lc: ["Con đường bạo lực cách mạng", "Con đường đấu tranh chính trị", "Con đường đấu tranh bằng ngoại giao", "Con đường dân chủ, hòa bình"],
  dung: 0,
  viSao: "Hiệp định Paris bị phá hoại ngay từ đầu, nên Hội nghị Trung ương 21 khẳng định con đường bạo lực cách mạng.",
  sai: {
    1: "Đấu tranh chính trị vẫn có, nhưng một mình nó không đủ khi đối phương liên tục lấn chiếm.",
    2: "Ngoại giao đã có kết quả là Hiệp định Paris, nhưng đối phương không thi hành.",
    3: "Hòa bình là mục tiêu, không phải con đường Hội nghị nêu ra."
  },
  nguon: [{ t: "sach", p: [143], m: "2.II.2.4", q: "nêu rõ con đường cách mạng của nhân dân miền Nam là con đường bạo lực cách mạng" }]
},
{
  id: "q174", bai: 14, canh: "b14c3", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [155], cau: 48 }], nhanDapAn: "dapAnAI",
  cau: "Chọn phương án đúng về phương châm “bốn bám” trong cuộc kháng chiến chống Mỹ:",
  lc: ["Đảng bám dân; dân bám đất; du kích và bộ đội bám địch; cấp trên bám cấp dưới", "Đảng bám bộ đội; dân và du kích bám đất; bộ đội bám địch; cấp trên bám cấp dưới", "Cấp trên bám cấp dưới; Đảng và bộ đội bám dân; dân bám địch", "Cấp trên bám cấp dưới; Đảng bám dân; dân và bộ đội bám địch"],
  dung: 0,
  viSao: "Ghép đúng từng cặp: Đảng với dân, dân với đất, bộ đội du kích với địch, cấp trên với cấp dưới.",
  sai: {
    1: "Sai cặp đầu: Đảng bám dân, không phải bám bộ đội.",
    2: "Bộ đội bám địch, không phải bám dân. Dân bám đất, không phải bám địch.",
    3: "Gần đúng, nhưng dân bám đất, không bám địch."
  },
  nguon: [{ t: "sach", p: [137], m: "2.II.2.3", q: "Cấp trên bám cấp dưới; Đảng bám dân; dân bám đất; bộ đội du kích bám địch, đánh địch" }]
},
{
  id: "q175", bai: 1, canh: "b1c1", nhan: ["lop", "decuong"], goc: [{ t: "lop", lan: "I", cau: 2 }, { t: "decuong", cau: 17 }], nhanDapAn: "dapAnAI",
  cau: "Sự kiện lịch sử Đảng có vị trí nào trong lịch sử dân tộc Việt Nam?",
  lc: ["Sự kiện lịch sử Đảng là một bộ phận của lịch sử dân tộc Việt Nam", "Sự kiện lịch sử dân tộc là một bộ phận của lịch sử Đảng Cộng sản Việt Nam", "Sự kiện lịch sử Đảng tồn tại độc lập với các sự kiện lịch sử dân tộc Việt Nam", "Sự kiện lịch sử Đảng bao quát toàn bộ các sự kiện lịch sử dân tộc Việt Nam"],
  dung: 0,
  viSao: "Lịch sử dân tộc rộng hơn, gồm mọi lĩnh vực. Sự kiện lịch sử Đảng chỉ là một bộ phận trong đó.",
  sai: {
    1: "Đảo ngược quan hệ. Lịch sử dân tộc có từ rất lâu trước khi có Đảng.",
    2: "Không tách rời. Sự kiện lịch sử Đảng nằm trong lịch sử dân tộc.",
    3: "Nói bao quát toàn bộ là sai. Đảng ra đời năm 1930, nhiều sự kiện dân tộc diễn ra trước đó."
  },
  ghiChu: "Ảnh trên lớp ghi lựa chọn D trùng với C. Web dùng lựa chọn D của đề cương câu 17.",
  nguon: [{ t: "sach", p: [13], m: "0.I", q: "sự kiện lịch sử Đảng chỉ là một bộ phận trong sự kiện lịch sử dân tộc" }]
},
{
  id: "q176", bai: 1, canh: "b1c1", nhan: ["lop"], goc: [{ t: "lop", lan: "I", cau: 3 }], nhanDapAn: "dapAnAI",
  cau: "Điểm chung giữa sự kiện lịch sử Đảng và sự kiện lịch sử dân tộc là gì?",
  lc: ["Đều được tái hiện chủ yếu dựa trên hệ thống văn kiện của các tổ chức chính trị qua từng thời kỳ.", "Đều được tái hiện chủ yếu dựa trên hồi ký và lời kể của những người trực tiếp tham gia.", "Đều được tái hiện dựa trên cơ sở tư liệu lịch sử chính xác, trung thực và khách quan.", "Đều được tái hiện chủ yếu dựa trên những nhận định và đánh giá của các giai đoạn lịch sử về sau."],
  dung: 2,
  viSao: "Điểm chung là cách tái hiện: đều dựa trên tư liệu lịch sử chính xác, trung thực và khách quan.",
  sai: {
    0: "Văn kiện là một loại tư liệu, nhưng sách không nói chỉ dựa chủ yếu vào văn kiện.",
    1: "Hồi ký và lời kể chỉ là một nguồn, cần đối chiếu.",
    3: "Nhận định của đời sau không phải cơ sở để tái hiện sự kiện."
  },
  nguon: [{ t: "sach", p: [13], m: "0.I", q: "đều được tái hiện dựa trên cơ sở tư liệu lịch sử chính xác, trung thực và khách quan" }]
},
{
  id: "q177", bai: 1, canh: "b1c2", nhan: ["lop"], goc: [{ t: "lop", lan: "I", cau: 4 }], nhanDapAn: "dapAnAI",
  cau: "Đảng Cộng sản Việt Nam lãnh đạo Nhà nước và xã hội bằng những nội dung cơ bản nào?",
  lc: ["Cương lĩnh, đường lối, hệ thống pháp luật và các quyết định quản lý hành chính.", "Cương lĩnh, đường lối, chủ trương và những chính sách lớn của Đảng.", "Cương lĩnh, nghị quyết, các văn bản pháp luật và hoạt động quản lý nhà nước.", "Đường lối, chủ trương, các quyết định hành chính và biện pháp điều hành kinh tế."],
  dung: 1,
  viSao: "Đảng lãnh đạo bằng Cương lĩnh, đường lối, chủ trương, chính sách lớn. Pháp luật và điều hành là việc của Nhà nước.",
  sai: {
    0: "Pháp luật và quyết định quản lý hành chính là công cụ của Nhà nước.",
    2: "Văn bản pháp luật và hoạt động quản lý là của Nhà nước, không phải cách Đảng lãnh đạo.",
    3: "Quyết định hành chính và biện pháp điều hành kinh tế thuộc về Nhà nước."
  },
  nguon: [{ t: "sach", p: [13], m: "0.I", q: "Đảng lãnh đạo Nhà nước và xã hội bằng Cương lĩnh, đường lối, chủ trương, chính sách lớn." }]
},
{
  id: "q178", bai: 1, canh: "b1c2", nhan: ["lop", "decuong"], goc: [{ t: "lop", lan: "I", cau: 5 }, { t: "decuong", cau: 8 }], nhanDapAn: "dapAnAI",
  cau: "Tính đến Cương lĩnh bổ sung, phát triển năm 2011, Đảng Cộng sản Việt Nam đã ban hành bao nhiêu cương lĩnh hoặc văn bản có tính cương lĩnh?",
  lc: ["Bốn lần", "Năm lần", "Sáu lần", "Bảy lần"],
  dung: 1,
  viSao: "Năm lần: 2/1930, 10/1930, 2/1951, 6/1991 và bản bổ sung, phát triển năm 2011.",
  sai: {
    0: "Đếm thiếu. Hay bỏ sót Luận cương 10/1930, vì năm 1930 có tới hai văn kiện.",
    2: "Đếm thừa một lần. Sách ghi năm.",
    3: "Đếm thừa hai lần. Nghị quyết và chiến lược không tính là cương lĩnh."
  },
  nguon: [{ t: "sach", p: [13], m: "0.I", q: "năm lần ban hành cương lĩnh hoặc những văn bản có tính cương lĩnh" }, { t: "sach", p: [14], m: "0.I" }]
},
{
  id: "q179", bai: 1, canh: "b1c4", nhan: ["lop"], goc: [{ t: "lop", lan: "I", cau: 6 }], nhanDapAn: "dapAnAI",
  cau: "Khoa học Lịch sử Đảng Cộng sản Việt Nam có bao nhiêu nhiệm vụ cơ bản?",
  lc: ["Hai nhiệm vụ", "Ba nhiệm vụ", "Bốn nhiệm vụ", "Năm nhiệm vụ"],
  dung: 2,
  viSao: "Bốn nhiệm vụ: trình bày cương lĩnh, đường lối; tái hiện tiến trình; tổng kết lịch sử; làm rõ vai trò của hệ thống tổ chức đảng.",
  sai: {
    0: "Thiếu hai nhiệm vụ.",
    1: "Ba là số chức năng: nhận thức; giáo dục; dự báo và phê phán. Đây là chỗ dễ lẫn nhất.",
    3: "Sách chỉ nêu bốn nhiệm vụ."
  },
  nguon: [{ t: "sach", p: [18], m: "0.II", q: "Làm rõ vai trò, sức chiến đấu của hệ thống tổ chức đảng từ Trung ương đến cơ sở" }, { t: "sach", p: [16, 17], m: "0.II" }]
},
{
  id: "q180", bai: 1, canh: "b1c5", nhan: ["lop"], goc: [{ t: "lop", lan: "I", cau: 7 }], nhanDapAn: "dapAnAI",
  cau: "Phương pháp nào chủ yếu tái hiện tiến trình phát triển cụ thể của các sự kiện lịch sử Đảng?",
  lc: ["Phương pháp lịch sử.", "Phương pháp logic.", "Phương pháp so sánh.", "Phương pháp tổng kết thực tiễn."],
  dung: 0,
  viSao: "Phương pháp lịch sử dựng lại sự việc theo trình tự, đủ thời gian, tên đất, tên người.",
  sai: {
    1: "Phương pháp logic bỏ yếu tố ngẫu nhiên để tìm bản chất và quy luật, không kể lại diễn biến.",
    2: "Phương pháp so sánh tìm điểm giống, khác giữa các giai đoạn, sự kiện.",
    3: "Tổng kết thực tiễn làm rõ kinh nghiệm, bài học."
  },
  nguon: [{ t: "sach", p: [20], m: "0.III", q: "xem xét, trình bày các sự vật, hiện tượng một cách liên tục, nhiều mặt, có trước có sau" }, { t: "sach", p: [21, 22], m: "0.III" }]
},
{
  id: "q181", bai: 1, canh: "b1c2", nhan: ["lop"], goc: [{ t: "lop", lan: "I", cau: 8 }], nhanDapAn: "dapAnAI",
  cau: "Đường lối của Đảng là hệ thống quan điểm chính trị về những nội dung nào?",
  lc: ["Mục tiêu, phương hướng, nhiệm vụ và giải pháp của cách mạng Việt Nam.", "Mục tiêu, chủ trương quản lý, phương thức điều hành và chính sách phát triển đất nước.", "Mục tiêu, kết quả thực hiện, kinh nghiệm lãnh đạo và bài học lịch sử", "Mục tiêu, nguyên tắc tổ chức, phương thức lãnh đạo và công tác xây dựng Đảng."],
  dung: 0,
  viSao: "Nhớ đủ bốn chữ: mục tiêu, phương hướng, nhiệm vụ và giải pháp.",
  sai: {
    1: "Phương thức điều hành là việc quản lý của Nhà nước.",
    2: "Kết quả, kinh nghiệm và bài học có sau khi thực hiện, không phải nội dung của đường lối.",
    3: "Tổ chức và phương thức lãnh đạo thuộc công tác xây dựng Đảng."
  },
  nguon: [{ t: "sach", p: [14], m: "0.I", q: "là hệ thống quan điểm chính trị về mục tiêu, phương hướng, nhiệm vụ và giải pháp của cách mạng Việt Nam" }]
},
{
  id: "q182", bai: 1, canh: "b1c2", nhan: ["lop"], goc: [{ t: "lop", lan: "I", cau: 9 }], nhanDapAn: "dapAnAI",
  cau: "Đường lối chung, xuyên suốt của cách mạng Việt Nam do Đảng Cộng sản Việt Nam xác định là gì?",
  lc: ["Độc lập dân tộc gắn liền với phát triển kinh tế.", "Độc lập dân tộc gắn liền với chủ nghĩa xã hội.", "Giải phóng dân tộc gắn liền với cách mạng ruộng đất.", "Đấu tranh giai cấp gắn liền với xây dựng chính quyền."],
  dung: 1,
  viSao: "Độc lập dân tộc gắn liền với chủ nghĩa xã hội là đường lối chung, xuyên suốt cả một thời kỳ lịch sử lâu dài.",
  sai: {
    0: "Phát triển kinh tế là nhiệm vụ quan trọng, nhưng không phải vế thứ hai của đường lối chung.",
    2: "Hai nhiệm vụ này thuộc giai đoạn cách mạng dân tộc dân chủ nhân dân, không xuyên suốt.",
    3: "Đây không phải cách sách nêu đường lối chung."
  },
  nguon: [{ t: "sach", p: [14], m: "0.I", q: "đường lối độc lập dân tộc gắn liền với chủ nghĩa xã hội" }]
},
{
  id: "q183", bai: 1, canh: "b1c3", nhan: ["lop", "decuong"], goc: [{ t: "lop", lan: "I", cau: 10 }, { t: "decuong", cau: 3 }], nhanDapAn: "dapAnAI",
  cau: "Nội dung cơ bản của công tác xây dựng Đảng về tổ chức là gì?",
  lc: ["Củng cố nền tảng tư tưởng, nâng cao nhận thức và bản lĩnh chính trị của đảng viên", "Hoàn thiện cương lĩnh, đường lối và chủ trương phù hợp với thực tiễn cách mạng", "Giáo dục phẩm chất đạo đức, rèn luyện lối sống và trách nhiệm của đảng viên", "Củng cố hệ thống tổ chức, kiện toàn bộ máy và xây dựng đội ngũ cán bộ, đảng viên"],
  dung: 3,
  viSao: "Thấy hệ thống, bộ máy và đội ngũ cán bộ thì đó là xây dựng Đảng về tổ chức.",
  sai: {
    0: "Củng cố nền tảng tư tưởng và nhận thức là xây dựng Đảng về tư tưởng.",
    1: "Cương lĩnh, đường lối là xây dựng Đảng về chính trị.",
    2: "Phẩm chất và lối sống là xây dựng Đảng về đạo đức."
  },
  nguon: [{ t: "sach", p: [15], m: "0.I", q: "Xây dựng Đảng về tổ chức là củng cố, phát triển hệ thống tổ chức, bộ máy của Đảng" }]
},
{
  id: "q184", bai: 1, canh: "b1c5", nhan: ["lop", "decuong"], goc: [{ t: "lop", lan: "I", cau: 11 }, { t: "decuong", cau: 9 }], nhanDapAn: "dapAnAI",
  cau: "Về kỹ năng, môn học Lịch sử Đảng trang bị cho sinh viên nội dung nào?",
  lc: ["Phương pháp thu thập tư liệu, phân loại văn kiện và hệ thống hóa các sự kiện lịch sử", "Phương pháp nghiên cứu, học tập lịch sử Đảng một cách khoa học và biện chứng", "Phương pháp ghi nhớ sự kiện, xác định niên đại và tái hiện các phong trào cách mạng", "Phương pháp tổng hợp thành tựu, đánh giá kết quả và trình bày các giai đoạn lịch sử"],
  dung: 1,
  viSao: "Mục tiêu về kỹ năng là phương pháp nghiên cứu, học tập khoa học và biện chứng.",
  sai: {
    0: "Thu thập, phân loại tư liệu chỉ là thao tác, chưa phải mục tiêu kỹ năng sách nêu.",
    2: "Ghi nhớ sự kiện không phải là kỹ năng môn học nhắm tới.",
    3: "Tổng hợp thành tựu chỉ là một phần việc khi học."
  },
  nguon: [{ t: "sach", p: [12], m: "0.IV", q: "Trang bị cho sinh viên những phương pháp nghiên cứu, học tập khoa học và biện chứng." }]
},
{
  id: "q185", bai: 1, canh: "b1c5", nhan: ["lop"], goc: [{ t: "lop", lan: "I", cau: 12 }], nhanDapAn: "dapAnAI",
  cau: "Nền tảng phương pháp luận trong nghiên cứu Lịch sử Đảng Cộng sản Việt Nam là gì?",
  lc: ["Phương pháp thực chứng, chú trọng khảo cứu tư liệu và xác minh các sự kiện lịch sử.", "Phương pháp lịch sử, chú trọng tái hiện diễn biến và trình tự các sự kiện lịch sử.", "Phương pháp logic, chú trọng phân tích bản chất và khái quát quy luật phát triển.", "Chủ nghĩa duy vật biện chứng và chủ nghĩa duy vật lịch sử của chủ nghĩa Mác - Lênin."],
  dung: 3,
  viSao: "Phương pháp luận là nền tảng chung: chủ nghĩa duy vật biện chứng và chủ nghĩa duy vật lịch sử.",
  sai: {
    0: "Sách không nêu phương pháp thực chứng làm nền tảng.",
    1: "Phương pháp lịch sử là phương pháp cụ thể, không phải nền tảng phương pháp luận.",
    2: "Phương pháp logic cũng là phương pháp cụ thể, dựa trên nền tảng đó."
  },
  nguon: [{ t: "sach", p: [19], m: "0.III", q: "phải nắm vững chủ nghĩa duy vật biện chứng và chủ nghĩa duy vật lịch sử" }]
},
{
  id: "q186", bai: 1, canh: "b1c1", nhan: ["lop", "decuong"], goc: [{ t: "lop", lan: "I", cau: 13 }, { t: "decuong", cau: 28 }], nhanDapAn: "dapAnAI",
  cau: "Vì sao nghiên cứu lịch sử Đảng cần làm rõ cả thành tựu và hạn chế trong quá trình lãnh đạo?",
  lc: ["Để coi mọi hạn chế là hệ quả trực tiếp của nội dung cương lĩnh, đường lối", "Để phản ánh khách quan quá trình lãnh đạo và rút ra những bài học, kinh nghiệm", "Để quy thành tựu cho hoàn cảnh khách quan, còn hạn chế cho công tác tổ chức", "Để đồng nhất mọi biến đổi của đất nước với kết quả trực tiếp từ một chủ trương"],
  dung: 1,
  viSao: "Nhìn cả hai mặt thì mới khách quan, và mới rút ra được bài học để đề ra đường lối phù hợp.",
  sai: {
    0: "Hạn chế có thể đến từ khâu thực hiện hoặc hoàn cảnh, không phải mọi thứ đều do đường lối.",
    2: "Quy hết thành tựu cho hoàn cảnh là đánh giá lệch.",
    3: "Đất nước biến đổi do nhiều nguyên nhân, không thể gán hết cho một chủ trương."
  },
  nguon: [{ t: "sach", p: [15], m: "0.I", q: "từ đó rút ra những bài học, kinh nghiệm để đề ra các đường lối, chủ trương, chính sách phù hợp" }]
},
{
  id: "q187", bai: 1, canh: "b1c4", nhan: ["lop"], goc: [{ t: "lop", lan: "I", cau: 14 }], nhanDapAn: "dapAnAI",
  cau: "Vì sao khoa học Lịch sử Đảng có thể góp phần dự báo xu hướng phát triển?",
  lc: ["Vì việc thống kê đủ các sự kiện quá khứ có thể xác định chính xác mọi diễn biến tương lai.", "Vì nhận thức quá khứ, tổng kết kinh nghiệm giúp phân tích và dự báo xu hướng phát triển.", "Vì các giai đoạn lịch sử thường lặp lại nguyên vẹn về điều kiện và kết quả.", "Vì dự báo lịch sử chủ yếu dựa vào những đánh giá chưa được kiểm chứng về tương lai."],
  dung: 1,
  viSao: "Hiểu đúng quá khứ, rút ra kinh nghiệm thì có cơ sở để phân tích và dự báo xu hướng.",
  sai: {
    0: "Nói xác định chính xác mọi diễn biến là quá mức. Dự báo chỉ nói về xu hướng.",
    2: "Lịch sử không lặp lại nguyên vẹn.",
    3: "Dự báo phải dựa trên nhận thức đúng và khách quan, không dựa trên điều chưa kiểm chứng."
  },
  nguon: [{ t: "sach", p: [17], m: "0.II", q: "rút ra được những bài học, kinh nghiệm cho hiện tại và đưa ra những dự báo tương lai của sự phát triển" }]
},
{
  id: "q188", bai: 1, canh: "b1c4", nhan: ["lop", "decuong"], goc: [{ t: "lop", lan: "I", cau: 15 }, { t: "decuong", cau: 10 }], nhanDapAn: "dapAnAI",
  cau: "Vì sao khoa học Lịch sử Đảng Cộng sản Việt Nam không chỉ dừng lại ở việc tái hiện các sự kiện và tiến trình lịch sử?",
  lc: ["Vì cần hệ thống hóa các sự kiện tiêu biểu để xác định những bước phát triển của Đảng", "Vì cần đối chiếu các nguồn tư liệu nhằm phục dựng chính xác quá trình lịch sử", "Vì cần tổng kết thực tiễn lịch sử để rút ra kinh nghiệm, bài học, quy luật và những vấn đề lý luận", "Vì cần phân tích hoạt động của các tổ chức đảng để làm rõ quá trình thực hiện nhiệm vụ chính trị"],
  dung: 2,
  viSao: "Ngoài mô tả, môn học còn phải tổng kết để làm rõ kinh nghiệm, bài học, quy luật và vấn đề lý luận.",
  sai: {
    0: "Hệ thống hóa sự kiện vẫn là tái hiện, chưa phải tổng kết.",
    1: "Đối chiếu tư liệu là để tái hiện cho đúng, cũng chưa vượt qua mức tái hiện.",
    3: "Làm rõ hoạt động của tổ chức đảng là một nhiệm vụ khác, không trả lời cho câu hỏi này."
  },
  nguon: [{ t: "sach", p: [18], m: "0.II", q: "làm rõ kinh nghiệm, bài học, quy luật và những vấn đề lý luận của cách mạng Việt Nam" }]
},
{
  id: "q189", bai: 1, canh: "b1c1", nhan: ["lop"], goc: [{ t: "lop", lan: "I", cau: 16 }], nhanDapAn: "dapAnAI",
  cau: "Một nhóm sinh viên chỉ dựa vào nghị quyết để đánh giá kết quả lãnh đạo của Đảng. Cần bổ sung nội dung nào?",
  lc: ["Quá trình chỉ đạo, tổ chức thực hiện và kết quả thực tiễn của chủ trương.", "Mức độ hoàn chỉnh của mục tiêu và giải pháp trong từng nghị quyết.", "Các nghị quyết ban hành sau để chứng minh chủ trương trước đã được thực hiện tốt.", "Những chuyển biến chung của đất nước, coi đó là kết quả trực tiếp của chủ trương."],
  dung: 0,
  viSao: "Nghị quyết mới là chủ trương. Muốn đánh giá kết quả thì phải xem việc chỉ đạo, tổ chức thực hiện và thực tế ra sao.",
  sai: {
    1: "Vẫn chỉ đọc nghị quyết, chưa chạm tới thực tế.",
    2: "Nghị quyết sau không chứng minh được nghị quyết trước đã làm tốt.",
    3: "Chuyển biến chung có nhiều nguyên nhân, không thể coi hết là kết quả của một chủ trương."
  },
  ghiChu: "Đề cương câu 27 hỏi cùng ý, chỉ bớt hai chữ sinh viên.",
  nguon: [{ t: "sach", p: [14, 15], m: "0.I" }, { t: "slide2", p: [8] }]
},
{
  id: "q190", bai: 1, canh: "b1c2", nhan: ["lop"], goc: [{ t: "lop", lan: "I", cau: 17 }], nhanDapAn: "dapAnAI",
  cau: "Phân loại ba đường lối: (1) Độc lập dân tộc gắn với chủ nghĩa xã hội; (2) Đổi mới; (3) Đối ngoại. Cách xếp nào đúng?",
  lc: ["(1) Từng giai đoạn; (2) Chung, xuyên suốt; (3) Từng lĩnh vực.", "(1) Chung, xuyên suốt; (2) Từng giai đoạn; (3) Từng lĩnh vực.", "(1) Chung, xuyên suốt; (2) Từng lĩnh vực; (3) Từng giai đoạn.", "Từng lĩnh vực; (2) Từng giai đoạn; (3) Chung, xuyên suốt."],
  dung: 1,
  viSao: "Độc lập dân tộc gắn với chủ nghĩa xã hội là đường lối chung. Đổi mới là của một giai đoạn. Đối ngoại là của một lĩnh vực.",
  sai: {
    0: "Đảo (1) và (2). Đổi mới bắt đầu từ năm 1986, không xuyên suốt từ đầu.",
    2: "Đảo (2) và (3). Đối ngoại là lĩnh vực, đổi mới là giai đoạn.",
    3: "Đảo (1) và (3)."
  },
  ghiChu: "Ảnh trên lớp ghi lựa chọn D thiếu số (1) ở đầu, web giữ nguyên lời gốc.",
  nguon: [{ t: "sach", p: [14], m: "0.I", q: "đường lối chung, xuyên suốt cả một thời kỳ lịch sử lâu dài" }]
},
{
  id: "q191", bai: 1, canh: "b1c5", nhan: ["lop"], goc: [{ t: "lop", lan: "I", cau: 18 }], nhanDapAn: "dapAnAI",
  cau: "Một sinh viên dùng tiêu chuẩn ngày nay để phê phán một chủ trương của Đảng trong quá khứ. Cách đánh giá nào phù hợp?",
  lc: ["Đặt chủ trương trong bối cảnh cũ nhưng dùng yêu cầu hiện nay làm thước đo chính.", "So sánh với đường lối thời kỳ sau để kết luận đúng sai tại thời điểm ban hành.", "Xem xét hoàn cảnh, cơ sở lý luận, yêu cầu thực tiễn và kết quả thực hiện lúc đó.", "Đánh giá chủ trương chủ yếu từ kết quả cuối cùng của toàn bộ tiến trình cách mạng."],
  dung: 2,
  viSao: "Đánh giá một chủ trương thì đặt nó vào đúng hoàn cảnh, cơ sở và yêu cầu của lúc đó, rồi xem kết quả.",
  sai: {
    0: "Nửa sau làm câu này sai: vẫn lấy yêu cầu hôm nay làm thước đo.",
    1: "So với đường lối đời sau thì không biết được lúc ban hành là đúng hay sai.",
    3: "Kết quả cuối cùng của cả tiến trình quá rộng, không phản ánh riêng một chủ trương."
  },
  ghiChu: "Sách không có câu trả lời nguyên văn. AI suy ra từ phần phương pháp luận và yêu cầu khách quan.",
  nguon: [{ t: "sach", p: [19, 20], m: "0.III" }, { t: "sach", p: [23], m: "0.IV" }]
},
{
  id: "q192", bai: 1, canh: "b1c5", nhan: ["lop"], goc: [{ t: "lop", lan: "I", cau: 19 }], nhanDapAn: "dapAnAI",
  cau: "Hai hồi ký ghi khác nhau về thời điểm một sự kiện lịch sử Đảng. Sinh viên cần xử lý như thế nào?",
  lc: ["Tin hồi ký của người giữ cương vị cao hơn vì có điều kiện nắm rõ sự kiện.", "Tin hồi ký viết gần thời điểm sự kiện hơn vì ký ức luôn chính xác hơn.", "Đối chiếu hồi ký với văn kiện và nguồn độc lập, tìm nguyên nhân khác biệt.", "Tin thông tin được nhiều công trình sử dụng vì số lượng bảo đảm tính chính xác."],
  dung: 2,
  viSao: "Gặp nguồn khác nhau thì đối chiếu với văn kiện và nguồn độc lập, rồi tìm nguyên nhân khác biệt.",
  sai: {
    0: "Chức vụ không bảo đảm trí nhớ đúng.",
    1: "Viết gần thời điểm thì đáng chú ý hơn, nhưng nói luôn chính xác hơn là sai.",
    3: "Nhiều người dùng lại một thông tin sai thì nó vẫn sai."
  },
  ghiChu: "Sách không có tình huống này. AI suy ra từ phương pháp so sánh và yêu cầu tư liệu chính xác, khách quan.",
  nguon: [{ t: "sach", p: [22], m: "0.III" }, { t: "sach", p: [13], m: "0.I" }]
},
{
  id: "q193", bai: 1, canh: "b1c4", nhan: ["decuong"], goc: [{ t: "decuong", cau: 1 }], nhanDapAn: "dapAnAI",
  cau: "Chức năng giáo dục của khoa học Lịch sử Đảng được thể hiện chủ yếu ở nội dung nào?",
  lc: ["Phục dựng các dấu mốc, diễn biến và hoàn cảnh của sự kiện lịch sử.", "Bồi dưỡng lòng yêu nước, ý thức tự lực, tự cường và lý tưởng cách mạng.", "Dự báo xu hướng phát triển từ kinh nghiệm lãnh đạo qua các thời kỳ.", "Phân tích bản chất và quy luật vận động của các quá trình lịch sử."],
  dung: 1,
  viSao: "Giáo dục là bồi dưỡng lòng yêu nước, ý thức tự lực, tự cường và lý tưởng cách mạng.",
  sai: {
    0: "Phục dựng dấu mốc thuộc chức năng nhận thức.",
    2: "Dự báo xu hướng thuộc chức năng dự báo và phê phán.",
    3: "Phân tích bản chất, quy luật là việc của nhận thức và của phương pháp logic."
  },
  nguon: [{ t: "sach", p: [16, 17], m: "0.II" }, { t: "slide2", p: [12] }]
},
{
  id: "q194", bai: 1, canh: "b1c3", nhan: ["decuong"], goc: [{ t: "decuong", cau: 4 }], nhanDapAn: "dapAnAI",
  cau: "Đâu là sự phân biệt đúng giữa xây dựng Đảng về tư tưởng và về tổ chức?",
  lc: ["Tư tưởng xây dựng cương lĩnh; tổ chức bảo vệ nền tảng lý luận.", "Tư tưởng kiện toàn bộ máy; tổ chức tạo thống nhất nhận thức.", "Tư tưởng bảo vệ nền tảng lý luận; tổ chức kiện toàn bộ máy và cán bộ.", "Tư tưởng điều hành nhà nước; tổ chức hoạch định đường lối chính trị."],
  dung: 2,
  viSao: "Tư tưởng lo phần nền tảng và nhận thức. Tổ chức lo phần bộ máy và cán bộ.",
  sai: {
    0: "Xây dựng cương lĩnh là về chính trị. Bảo vệ nền tảng lý luận là về tư tưởng.",
    1: "Hai vế bị đảo cho nhau.",
    3: "Điều hành là việc của Nhà nước. Hoạch định đường lối là về chính trị."
  },
  nguon: [{ t: "sach", p: [15], m: "0.I", q: "xây dựng Đảng về tư tưởng là xác định, truyền bá, vận dụng, bổ sung, phát triển, bảo vệ nền tảng tư tưởng của Đảng" }]
},
{
  id: "q195", bai: 1, canh: "b1c4", nhan: ["decuong"], goc: [{ t: "decuong", cau: 6 }], nhanDapAn: "dapAnAI",
  cau: "Trong tổng kết lịch sử Đảng, kinh nghiệm lịch sử khác bài học lịch sử ở điểm nào?",
  lc: ["Kinh nghiệm có tính khái quát rộng hơn, còn bài học chỉ gắn với một sự kiện.", "Kinh nghiệm gắn với sự kiện, giai đoạn; bài học có tính khái quát cao hơn.", "Kinh nghiệm dùng để mô tả sự kiện, còn bài học chỉ dùng để xác minh tư liệu.", "Kinh nghiệm dự báo tương lai, còn bài học chỉ phục vụ nghiên cứu quá khứ."],
  dung: 1,
  viSao: "Kinh nghiệm gắn với một sự kiện hoặc một giai đoạn. Bài học khái quát cao hơn, gắn với cả thời kỳ lâu dài.",
  sai: {
    0: "Đảo ngược hai khái niệm.",
    2: "Sách không phân biệt theo cách mô tả hay xác minh tư liệu.",
    3: "Cả hai đều rút ra từ quá khứ để dùng cho hiện tại."
  },
  nguon: [{ t: "sach", p: [18], m: "0.II", q: "Kinh nghiệm lịch sử thì gắn liền với những sự kiện hoặc một giai đoạn lịch sử nhất định" }]
},
{
  id: "q196", bai: 1, canh: "b1c1", nhan: ["decuong"], goc: [{ t: "decuong", cau: 15 }], nhanDapAn: "dapAnAI",
  cau: "Đối tượng nghiên cứu của khoa học Lịch sử Đảng Cộng sản Việt Nam là gì?",
  lc: ["Quá trình hình thành, phát triển và hoạt động của các tổ chức chính trị ở Việt Nam qua các thời kỳ lịch sử.", "Quá trình hình thành, phát triển và đấu tranh của phong trào yêu nước Việt Nam qua các thời kỳ lịch sử.", "Quá trình hình thành, phát triển và hoạt động của giai cấp công nhân Việt Nam qua các thời kỳ lịch sử.", "Sự ra đời, phát triển và các hoạt động lãnh đạo của Đảng Cộng sản Việt Nam qua các thời kỳ lịch sử."],
  dung: 3,
  viSao: "Đối tượng là sự ra đời, phát triển và các hoạt động lãnh đạo của Đảng.",
  sai: {
    0: "Quá rộng: nói mọi tổ chức chính trị.",
    1: "Phong trào yêu nước là một nguồn gốc ra đời của Đảng, không phải đối tượng của môn học.",
    2: "Giai cấp công nhân là cơ sở giai cấp của Đảng, không phải đối tượng nghiên cứu."
  },
  ghiChu: "Câu này cũng có trong trắc nghiệm trên lớp Lần I, nhưng ảnh không thấy các lựa chọn.",
  nguon: [{ t: "sach", p: [12], m: "0.I", q: "Đối tượng nghiên cứu của khoa học Lịch sử Đảng là sự ra đời, phát triển và các hoạt động lãnh đạo của Đảng Cộng sản Việt Nam" }]
},
{
  id: "q197", bai: 1, canh: "b1c3", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [25], cau: 6 }], nhanDapAn: "dapAnAI",
  cau: "Xây dựng Đảng về đạo đức là làm gì?",
  lc: ["Đảm bảo tính đúng đắn của đường lối, củng cố chính trị nội bộ và nâng cao bản lĩnh chính trị của Đảng", "Đảm bảo Đảng lấy chủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh làm nền tảng tư tưởng, kim chỉ nam cho hành động", "Củng cố, phát triển hệ thống tổ chức và đội ngũ cán bộ, đảng viên của Đảng", "Giáo dục, rèn luyện đội ngũ đảng viên, đặc biệt là những đảng viên làm cán bộ phải có những phẩm chất đạo đức cách mạng của người cộng sản"],
  dung: 3,
  viSao: "Đạo đức gắn với phẩm chất của từng đảng viên, nhất là người làm cán bộ.",
  sai: {
    0: "Đây là xây dựng Đảng về chính trị.",
    1: "Đây là xây dựng Đảng về tư tưởng.",
    2: "Đây là xây dựng Đảng về tổ chức."
  },
  nguon: [{ t: "sach", p: [15, 16], m: "0.I" }]
},
{
  id: "q198", bai: 1, canh: "b1c4", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [26], cau: 8 }], nhanDapAn: "dapAnAI",
  cau: "Lịch sử Đảng Cộng sản Việt Nam có chức năng gì?",
  lc: ["Chức năng nhận thức, giáo dục", "Chức năng nhận thức, giáo dục, dự báo và phê phán", "Chức năng nhận thức, giáo dục và dự báo", "Chức năng nhận thức, giáo dục, phê phán và đấu tranh"],
  dung: 1,
  viSao: "Ba chức năng, trong đó dự báo đi liền với phê phán.",
  sai: {
    0: "Thiếu chức năng dự báo và phê phán.",
    2: "Thiếu chữ phê phán. Sách viết gộp: dự báo và phê phán.",
    3: "Sách không nêu chức năng đấu tranh, và bỏ mất chữ dự báo."
  },
  nguon: [{ t: "sach", p: [17], m: "0.II", q: "Chức năng dự báo và phê phán" }, { t: "sach", p: [16], m: "0.II" }]
},
{
  id: "q199", bai: 1, canh: "b1c5", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [27], cau: 16 }], nhanDapAn: "dapAnAI",
  cau: "Phương pháp logic là gì?",
  lc: ["Xem xét các sự vật, hiện tượng qua các giai đoạn cụ thể của nó (ra đời, phát triển và tiêu vong) với mọi tính chất cụ thể của chúng", "Nghiên cứu các hiện tượng lịch sử trong hình thức tổng quát, nhằm vạch ra bản chất quy luật, khuynh hướng chung trong sự vận động của chúng", "So sánh giữa các giai đoạn, thời kỳ lịch sử; so sánh các sự kiện, hiện tượng lịch sử với nhau", "Làm rõ kinh nghiệm, bài học, quy luật phát triển và những vấn đề về nhận thức lý luận của cách mạng Việt Nam do Đảng lãnh đạo"],
  dung: 1,
  viSao: "Logic nghiên cứu ở dạng tổng quát, bỏ cái ngẫu nhiên để thấy bản chất và quy luật.",
  sai: {
    0: "Xem từng giai đoạn cụ thể là phương pháp lịch sử.",
    2: "So sánh giữa các giai đoạn là phương pháp so sánh.",
    3: "Làm rõ kinh nghiệm, bài học là tổng kết thực tiễn lịch sử."
  },
  nguon: [{ t: "sach", p: [21], m: "0.III", q: "loại bỏ các yếu tố ngẫu nhiên, không cơ bản để làm bộc lộ bản chất" }]
},
{
  id: "q200", bai: 15, canh: "b15c2", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 1 }], nhanDapAn: "dapAnLop",
  cau: "Thành phần Hội đồng bầu cử toàn quốc trong cuộc Tổng tuyển cử sau ngày thống nhất thể hiện sự phối hợp giữa hai miền theo nguyên tắc nào?",
  lc: ["Mỗi miền cử số đại biểu ngang nhau vào Hội đồng.", "Số đại biểu mỗi miền phụ thuộc vào số đơn vị bầu cử.", "Số đại biểu mỗi miền được tính theo số cử tri đăng ký.", "Mỗi miền cử số đại biểu tương ứng với số ghế Quốc hội được bầu."],
  dung: 0,
  viSao: "Hội đồng có 22 người, mỗi miền cử 11 người.",
  sai: {
    1: "Hội đồng lấy số ngang nhau, không tính theo đơn vị bầu cử.",
    2: "Không chia theo số cử tri đăng ký.",
    3: "Hội đồng bầu cử lo việc tổ chức bầu cử, không chia theo số ghế Quốc hội."
  },
  nguon: [{ t: "sach", p: [159], m: "3.I.1.1", q: "Mỗi miền cử 11 đại biểu, trong đó có 1 Chủ tịch và 1 Phó Chủ tịch" }]
},
{
  id: "q201", bai: 15, canh: "b15c3", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 2 }], nhanDapAn: "dapAnLop",
  cau: "Quyết định nào tại kỳ họp thứ nhất của Quốc hội khóa VI thể hiện trực tiếp việc thiết lập bộ máy lãnh đạo nhà nước chung cho cả nước?",
  lc: ["Thành lập Hội đồng bầu cử toàn quốc với số đại biểu ngang nhau của hai miền.", "Bầu Chủ tịch nước, Chủ tịch Quốc hội và Thủ tướng Chính phủ của nước Việt Nam thống nhất.", "Quyết định quốc hiệu, quốc kỳ, quốc huy và quốc ca của nước Việt Nam thống nhất.", "Thành lập Ủy ban dự thảo Hiến pháp mới cho nước Việt Nam thống nhất."],
  dung: 1,
  viSao: "Bầu các chức vụ đứng đầu Nhà nước, Quốc hội và Chính phủ là lập ra bộ máy lãnh đạo chung.",
  sai: {
    0: "Hội đồng bầu cử toàn quốc lập trước đó, để tổ chức Tổng tuyển cử.",
    2: "Đúng là việc của kỳ họp này, nhưng đó là biểu tượng quốc gia, không phải bộ máy lãnh đạo.",
    3: "Cũng là việc của kỳ họp này, nhưng Ủy ban dự thảo chỉ lo Hiến pháp mới."
  },
  nguon: [{ t: "sach", p: [161], m: "3.I.1.1", q: "Quốc hội đã bầu Tôn Đức Thắng làm Chủ tịch nước, Trường Chinh làm Chủ tịch Quốc hội" }, { t: "sach", p: [159], m: "3.I.1.1" }]
},
{
  id: "q202", bai: 15, canh: "b15c4", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 3 }], nhanDapAn: "dapAnLop",
  cau: "Trong đường lối công nghiệp hóa của Đại hội IV, phát triển lực lượng sản xuất phải gắn với quá trình nào?",
  lc: ["Hoàn thiện quan hệ sản xuất trước khi xây dựng cơ sở vật chất.", "Duy trì quan hệ sản xuất hiện có đến khi hình thành nền công nghiệp lớn.", "Xác lập và hoàn thiện quan hệ sản xuất mới.", "Điều chỉnh quan hệ sản xuất sau khi hoàn thành cơ giới hóa nông nghiệp."],
  dung: 2,
  viSao: "Phát triển lực lượng sản xuất đi cùng xác lập và hoàn thiện quan hệ sản xuất mới.",
  sai: {
    0: "Sách viết kết hợp hai việc, không phải xong việc này mới tới việc kia.",
    1: "Đại hội chủ trương xác lập cái mới, không giữ nguyên cái cũ.",
    3: "Cũng là làm lần lượt, trái với ý kết hợp."
  },
  nguon: [{ t: "sach", p: [163], m: "3.I.1.2", q: "kết hợp phát triển lực lượng sản xuất với xác lập và hoàn thiện quan hệ sản xuất mới" }]
},
{
  id: "q203", bai: 15, canh: "b15c6", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 4 }], nhanDapAn: "dapAnLop",
  cau: "Trong điều chỉnh chính sách thương mại từ năm 1979, cơ chế nào được thí điểm thay cho cách “mua cung, bán cấp”?",
  lc: ["Mua cao, bán thấp và bù lỗ cho thương nghiệp.", "Mua cao, bán cao và bù giá vào lương.", "Mua thấp, bán thấp và phân phối theo định suất.", "Mua thấp, bán cao và bù giá cho người sản xuất."],
  dung: 1,
  viSao: "Thí điểm mua cao, bán cao, và bù giá vào lương cho người lao động.",
  sai: {
    0: "Mua cao mà bán thấp thì Nhà nước càng lỗ. Đây không phải cơ chế được thí điểm.",
    2: "Đó chính là cách “mua cung, bán cấp” cần thay thế.",
    3: "Cơ chế thí điểm không để giá bán cao hơn giá mua theo kiểu này, và bù giá vào lương chứ không bù cho người sản xuất."
  },
  nguon: [{ t: "sach", p: [165], m: "3.I.1.2", q: "thực hiện thí điểm cơ chế: “mua cao, bán cao” thay cho “mua cung, bán cấp”; bù giá vào lương" }]
},
{
  id: "q204", bai: 15, canh: "b15c6", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 5 }], nhanDapAn: "dapAnLop",
  cau: "Trong công nghiệp đầu những năm 1980, Quyết định 25-CP và Quyết định 26-CP tác động đến hai cấp độ nào của hoạt động sản xuất?",
  lc: ["Quyền sở hữu xí nghiệp và chế độ phân phối lợi nhuận cho ngân sách.", "Quyền định giá của xí nghiệp và chế độ thu mua sản phẩm của Nhà nước.", "Quyền cấp vốn của ngân hàng và chế độ giao chỉ tiêu cho xí nghiệp.", "Quyền tự chủ của xí nghiệp và hình thức trả lương cho người lao động."],
  dung: 3,
  viSao: "25-CP trao quyền tự chủ cho xí nghiệp. 26-CP mở rộng trả lương khoán, lương sản phẩm.",
  sai: {
    0: "Xí nghiệp vẫn là quốc doanh. Hai quyết định không đổi quyền sở hữu.",
    1: "Không phải nội dung của hai quyết định này.",
    2: "Không nói về quyền cấp vốn của ngân hàng."
  },
  nguon: [{ t: "sach", p: [166], m: "3.I.1.2", q: "về quyền chủ động sản xuất kinh doanh và quyền tự chủ về tài chính của các xí nghiệp quốc doanh" }]
},
{
  id: "q205", bai: 15, canh: "b15c8", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 6 }], nhanDapAn: "dapAnLop",
  cau: "Trong cải cách giá – lương – tiền, điều kiện nào đi kèm chủ trương chuyển sang trả lương bằng tiền?",
  lc: ["Có hàng hóa bảo đảm cho tiền lương.", "Có tem phiếu bảo đảm cho phần lương tăng thêm.", "Có ngân sách bù lỗ cho hàng bán theo giá cung cấp.", "Có định suất hiện vật thống nhất cho từng bậc lương."],
  dung: 0,
  viSao: "Trả tiền mà không có hàng thì tiền mất giá trị, nên phải có hàng hóa bảo đảm.",
  sai: {
    1: "Tem phiếu là thứ của bao cấp, đang cần xóa bỏ.",
    2: "Bù lỗ cho giá cung cấp cũng là bao cấp.",
    3: "Định suất hiện vật là chế độ cũ, chủ trương mới là xóa bỏ nó."
  },
  nguon: [{ t: "sach", p: [169], m: "3.I.2.2", q: "Thực hiện trả lương bằng tiền có hàng hóa bảo đảm, xóa bỏ chế độ cung cấp hiện vật theo giá thấp" }]
},
{
  id: "q206", bai: 15, canh: "b15c8", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 7 }], nhanDapAn: "dapAnLop",
  cau: "Khi chủ trương thực hiện cơ chế một giá, Hội nghị Trung ương 8 khóa V yêu cầu mức giá phải bù đắp chi phí sản xuất thực tế hợp lý. Ngoài yêu cầu đó, mức giá còn phải bảo đảm điều gì?",
  lc: ["Người sản xuất có lợi nhuận theo kế hoạch, Nhà nước bù phần chênh lệch giữa giá mua và giá bán.", "Người sản xuất có lợi nhuận thỏa đáng, Nhà nước từng bước có tích lũy.", "Người sản xuất được hoàn lại vốn đầu tư, Nhà nước duy trì giá bán thấp cho người tiêu dùng.", "Người sản xuất được bù phần chi phí tăng thêm, Nhà nước giữ ổn định giá bán theo định mức."],
  dung: 1,
  viSao: "Giá phải để người sản xuất có lãi thỏa đáng, và Nhà nước từng bước có tích lũy.",
  sai: {
    0: "Nhà nước bù chênh lệch là cách cũ cần xóa bỏ.",
    2: "Giữ giá bán thấp cũng là bao cấp.",
    3: "Không nói tới giữ giá theo định mức."
  },
  nguon: [{ t: "sach", p: [169], m: "3.I.2.2", q: "người sản xuất có lợi nhuận thỏa đáng, Nhà nước từng bước có tích lũy" }]
},
{
  id: "q207", bai: 15, canh: "b15c1", nhan: ["decuong"], goc: [{ t: "decuong", cau: 88 }], nhanDapAn: "dapAnAI",
  cau: "Hội nghị Trung ương 24 (9/1975) xác định nhiệm vụ cấp bách nào để phát huy sức mạnh cả nước sau chiến thắng năm 1975?",
  lc: ["Hoàn thành thống nhất nước nhà về mặt Nhà nước.", "Thống nhất trước tiên toàn bộ cơ chế quản lý kinh tế.", "Hoàn thành trước việc cải tạo xã hội chủ nghĩa ở miền Nam.", "Xây dựng xong cơ sở vật chất của chủ nghĩa xã hội."],
  dung: 0,
  viSao: "Đất nước đã giải phóng nhưng còn hai nhà nước, nên việc cấp bách là thống nhất về mặt Nhà nước.",
  sai: {
    1: "Thống nhất quản lý kinh tế đến sau, trên cơ sở đã thống nhất Nhà nước.",
    2: "Không đặt cải tạo miền Nam xong rồi mới thống nhất.",
    3: "Không chờ xây xong cơ sở vật chất mới thống nhất."
  },
  nguon: [{ t: "sach", p: [158], m: "3.I.1.1", q: "phải thực hiện thống nhất nước nhà về mặt Nhà nước" }]
},
{
  id: "q208", bai: 15, canh: "b15c1", nhan: ["decuong"], goc: [{ t: "decuong", cau: 79 }], nhanDapAn: "dapAnAI",
  cau: "Một sinh viên xây dựng sơ đồ về tiến trình thống nhất đất nước (1975 - 1976). Cách sắp xếp nào sau đây phản ánh đúng trình tự lịch sử?",
  lc: ["Giải phóng miền Nam (1975) → Hiệp thương chính trị (1976) → Tổng tuyển cử Quốc hội chung (1976).", "Giải phóng miền Nam (1975) → Tổng tuyển cử Quốc hội chung (1975) → Kiện toàn Nhà nước (1976).", "Giải phóng miền Nam (1975) → Hiệp thương chính trị (1975) → Tổng tuyển cử Quốc hội chung (1976).", "Giải phóng miền Nam (1975) → Tổng tuyển cử Quốc hội chung (1976) → Hiệp thương chính trị (1976)."],
  dung: 2,
  viSao: "Giải phóng miền Nam (30/4/1975), Hiệp thương chính trị (11/1975), rồi Tổng tuyển cử (25/4/1976).",
  sai: {
    0: "Sai năm của Hiệp thương chính trị. Hội nghị họp tháng 11/1975.",
    1: "Tổng tuyển cử là năm 1976, không phải 1975.",
    3: "Đảo thứ tự. Phải hiệp thương trước thì mới có bầu cử chung."
  },
  nguon: [{ t: "sach", p: [158, 159], m: "3.I.1.1" }, { t: "slide15", p: [6] }]
},
{
  id: "q209", bai: 15, canh: "b15c2", nhan: ["decuong"], goc: [{ t: "decuong", cau: 68 }], nhanDapAn: "dapAnAI",
  cau: "Chỉ thị 228-CT/TW (3/1/1976) quy định nguyên tắc Tổng tuyển cử bầu Quốc hội chung như thế nào?",
  lc: ["Phổ thông, bình đẳng, trực tiếp và biểu quyết công khai.", "Phổ thông, bình đẳng, gián tiếp và bỏ phiếu kín.", "Phổ thông, bình đẳng, trực tiếp và bỏ phiếu kín.", "Phổ thông, bình đẳng, gián tiếp và biểu quyết công khai."],
  dung: 2,
  viSao: "Đủ bốn nguyên tắc: phổ thông, bình đẳng, trực tiếp và bỏ phiếu kín.",
  sai: {
    0: "Sai ở phần biểu quyết công khai. Đúng là bỏ phiếu kín.",
    1: "Sai ở chữ gián tiếp. Cử tri bầu thẳng đại biểu.",
    3: "Sai cả hai: gián tiếp và công khai."
  },
  nguon: [{ t: "sach", p: [159], m: "3.I.1.1", q: "phổ thông, bình đẳng, trực tiếp và bỏ phiếu kín" }]
},
{
  id: "q210", bai: 15, canh: "b15c3", nhan: ["decuong"], goc: [{ t: "decuong", cau: 89 }], nhanDapAn: "dapAnAI",
  cau: "Vì sao việc hoàn thành thống nhất đất nước về mặt Nhà nước năm 1976 tạo điều kiện thuận lợi cho công cuộc xây dựng chủ nghĩa xã hội?",
  lc: ["Vì tạo cơ sở thống nhất bộ máy nhà nước sau khi đã hoàn thành việc thống nhất cơ chế quản lý kinh tế giữa hai miền.", "Vì tạo điều kiện duy trì bộ máy quản lý riêng ở mỗi miền, đồng thời phối hợp thực hiện các nhiệm vụ phát triển chung.", "Vì tạo tiền đề thống nhất các quan hệ sản xuất giữa hai miền trước khi thành lập hệ thống cơ quan quyền lực nhà nước chung.", "Vì hình thành bộ máy nhà nước thống nhất, tạo cơ sở tổ chức và phát huy sức mạnh của cả nước trong xây dựng chủ nghĩa xã hội."],
  dung: 3,
  viSao: "Có một bộ máy nhà nước chung thì mới tổ chức được sức mạnh của cả nước.",
  sai: {
    0: "Sai thứ tự. Thống nhất Nhà nước là cơ sở để thống nhất các lĩnh vực khác, trong đó có kinh tế.",
    1: "Không giữ bộ máy riêng ở mỗi miền.",
    2: "Cơ quan quyền lực chung được lập trước, không đợi thống nhất quan hệ sản xuất."
  },
  nguon: [{ t: "sach", p: [161, 162], m: "3.I.1.1", q: "phát huy mọi điều kiện thuận lợi do việc thống nhất nước nhà về mặt Nhà nước đem lại" }]
},
{
  id: "q211", bai: 15, canh: "b15c4", nhan: ["decuong"], goc: [{ t: "decuong", cau: 80 }], nhanDapAn: "dapAnAI",
  cau: "Đại hội IV (12/1976) quyết định tên gọi chính thức nào của Đảng?",
  lc: ["Đảng Cộng sản Đông Dương.", "Đảng Lao động Việt Nam.", "Đảng Công nhân Việt Nam.", "Đảng Cộng sản Việt Nam."],
  dung: 3,
  viSao: "Đảng Lao động Việt Nam đổi tên thành Đảng Cộng sản Việt Nam.",
  sai: {
    0: "Tên dùng từ Hội nghị tháng 10/1930.",
    1: "Tên dùng từ Đại hội II (2/1951) đến trước Đại hội IV.",
    2: "Đảng không có tên này trong sách."
  },
  ghiChu: "Đừng lẫn với tên nước: Cộng hòa Xã hội chủ nghĩa Việt Nam, do Quốc hội đặt ngày 2/7/1976.",
  nguon: [{ t: "sach", p: [162], m: "3.I.1.2", q: "quyết định đổi tên Đảng Lao động Việt Nam thành Đảng Cộng sản Việt Nam" }]
},
{
  id: "q212", bai: 15, canh: "b15c5", nhan: ["decuong"], goc: [{ t: "decuong", cau: 76 }], nhanDapAn: "dapAnAI",
  cau: "Ngày 7/1/1979, lực lượng cách mạng Campuchia với sự hỗ trợ của quân tình nguyện Việt Nam giành thắng lợi nào?",
  lc: ["Giải phóng tuyến biên giới phía Đông Campuchia.", "Thiết lập chính quyền mới trên toàn lãnh thổ Campuchia.", "Giải phóng thủ đô Phnôm Pênh.", "Hoàn thành việc rút quân tình nguyện Việt Nam."],
  dung: 2,
  viSao: "Ngày 7/1/1979 giải phóng Phnôm Pênh, xóa bỏ tập đoàn diệt chủng Pôn Pốt.",
  sai: {
    0: "Thắng lợi ngày đó là ở thủ đô, không phải chỉ ở tuyến biên giới.",
    1: "Sách không ghi như vậy cho ngày 7/1/1979.",
    3: "Ngày đó quân tình nguyện vừa phối hợp giải phóng, chưa phải lúc rút quân."
  },
  nguon: [{ t: "sach", p: [167], m: "3.I.1.2", q: "đến ngày 7/1/1979 giải phóng Phnôm Pênh, xóa bỏ tập đoàn diệt chủng Pôn Pốt" }]
},
{
  id: "q213", bai: 15, canh: "b15c6", nhan: ["decuong"], goc: [{ t: "decuong", cau: 61 }], nhanDapAn: "dapAnAI",
  cau: "Hội nghị Trung ương 6 khóa IV (8/1979) đánh dấu bước đột phá đầu tiên về đổi mới kinh tế với chủ trương nào?",
  lc: ["Tháo bỏ rào cản quản lý, tạo điều kiện cho sản xuất “bung ra”.", "Đồng loạt cải cách giá - lương - tiền trên phạm vi cả nước.", "Thực hiện khoán sản phẩm đến hộ theo Nghị quyết 10.", "Xác lập mô hình kinh tế thị trường định hướng xã hội chủ nghĩa."],
  dung: 0,
  viSao: "Hội nghị chủ trương phá bỏ rào cản, để cho sản xuất bung ra.",
  sai: {
    1: "Giá - lương - tiền là của Hội nghị Trung ương 8 khóa V (6/1985), đột phá thứ hai.",
    2: "Khoán đến hộ theo Nghị quyết 10 là năm 1988, sau Đại hội VI.",
    3: "Mô hình kinh tế thị trường định hướng xã hội chủ nghĩa được xác định ở Đại hội IX (2001)."
  },
  nguon: [{ t: "sach", p: [165], m: "3.I.1.2", q: "phá bỏ những rào cản để cho “sản xuất bung ra”" }, { t: "sach", p: [172], m: "3.II.1.1" }, { t: "sach", p: [181], m: "3.II.2.2" }]
},
{
  id: "q214", bai: 15, canh: "b15c6", nhan: ["decuong"], goc: [{ t: "decuong", cau: 83 }], nhanDapAn: "dapAnAI",
  cau: "Vì sao cơ chế Khoán 100 (1981) góp phần tạo động lực cho sản xuất nông nghiệp?",
  lc: ["Khoán sản phẩm cuối cùng đến nhóm và người lao động, gắn trách nhiệm với kết quả sản xuất.", "Khoán từng công đoạn cho tổ lao động, lấy ngày công làm căn cứ chủ yếu để phân phối.", "Giao hộ xã viên tự chủ sản xuất, chuyển hợp tác xã sang thực hiện các hoạt động dịch vụ.", "Mở rộng quyền điều hành của hợp tác xã, phân phối sản phẩm theo định mức lao động chung."],
  dung: 0,
  viSao: "Người làm được gắn với sản phẩm cuối cùng, làm tốt thì hưởng nhiều hơn.",
  sai: {
    1: "Khoán từng công đoạn, tính theo ngày công là cách cũ.",
    2: "Giao hộ tự chủ là bước đi của Khoán 10 (1988).",
    3: "Phân phối theo định mức chung thì không tạo động lực cho từng người."
  },
  nguon: [{ t: "sach", p: [165], m: "3.I.1.2", q: "khoán sản phẩm cuối cùng đến nhóm lao động và người lao động" }, { t: "sach", p: [172], m: "3.II.1.1" }]
},
{
  id: "q215", bai: 15, canh: "b15c7", nhan: ["decuong"], goc: [{ t: "decuong", cau: 64 }], nhanDapAn: "dapAnAI",
  cau: "So với Đại hội IV, Đại hội V (1982) điều chỉnh bước đi công nghiệp hóa theo hướng nào?",
  lc: ["Coi nông nghiệp là mặt trận hàng đầu, chú trọng hàng tiêu dùng và công nghiệp nặng thích hợp.", "Đẩy mạnh công nghiệp nặng trước, giảm vai trò của sản xuất nông nghiệp.", "Chuyển hẳn sang công nghiệp nhẹ, hoãn đầu tư công nghiệp nặng dài hạn.", "Ưu tiên tương đương nông nghiệp, công nghiệp nhẹ và công nghiệp nặng."],
  dung: 0,
  viSao: "Đại hội V coi nông nghiệp là mặt trận hàng đầu, rồi tới hàng tiêu dùng, và một số ngành công nghiệp nặng.",
  sai: {
    1: "Gần với Đại hội IV hơn: ưu tiên công nghiệp nặng.",
    2: "Không bỏ công nghiệp nặng, vẫn xây dựng một số ngành quan trọng.",
    3: "Không chia đều. Nông nghiệp được đặt lên hàng đầu."
  },
  nguon: [{ t: "sach", p: [168], m: "3.I.2.1", q: "coi nông nghiệp là mặt trận hàng đầu" }, { t: "sach", p: [163], m: "3.I.1.2" }]
},
{
  id: "q216", bai: 15, canh: "b15c8", nhan: ["decuong"], goc: [{ t: "decuong", cau: 82 }], nhanDapAn: "dapAnAI",
  cau: "Hội nghị Trung ương 8 khóa V (6/1985) là bước đột phá thứ mấy trong tìm tòi đổi mới kinh tế của Đảng?",
  lc: ["Thứ nhất.", "Thứ hai.", "Thứ ba.", "Thứ tư."],
  dung: 1,
  viSao: "Đột phá thứ nhất là năm 1979, thứ hai là tháng 6/1985, thứ ba là tháng 8/1986.",
  sai: {
    0: "Thứ nhất là Hội nghị Trung ương 6 khóa IV (8/1979).",
    2: "Thứ ba là Kết luận của Bộ Chính trị khóa V (8/1986).",
    3: "Chỉ có ba bước đột phá trước Đại hội VI."
  },
  nguon: [{ t: "sach", p: [165, 169], m: "3.I.2.2" }, { t: "sach", p: [168], m: "3.I.2.2" }]
},
{
  id: "q217", bai: 15, canh: "b15c8", nhan: ["decuong"], goc: [{ t: "decuong", cau: 62 }], nhanDapAn: "dapAnAI",
  cau: "Hội nghị Trung ương 8 khóa V (1985) coi giá - lương - tiền là khâu đột phá nhằm thay đổi cơ chế quản lý theo hướng nào?",
  lc: ["Xây dựng hệ thống giá thấp, lương hiện vật để ổn định cung cấp.", "Đổi sang quản lý sản xuất bằng giao chỉ tiêu pháp lệnh chặt chẽ.", "Khắc phục bao cấp, từng bước chuyển sang hạch toán kinh doanh.", "Tập trung thêm ngân sách để bù lỗ cho các cơ sở quốc doanh."],
  dung: 2,
  viSao: "Mục tiêu là xóa bao cấp, chuyển sang hạch toán kinh doanh.",
  sai: {
    0: "Giá thấp và lương hiện vật chính là bao cấp.",
    1: "Chỉ tiêu pháp lệnh là cách quản lý cũ.",
    3: "Bù lỗ cũng là cách cũ cần xóa bỏ."
  },
  nguon: [{ t: "sach", p: [169], m: "3.I.2.2", q: "lấy giá - lương - tiền làm khâu đột phá để chuyển sang cơ chế hạch toán, kinh doanh xã hội chủ nghĩa" }]
},
{
  id: "q218", bai: 15, canh: "b15c4", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [204], cau: 13 }], nhanDapAn: "dapAnAI",
  cau: "Đại hội lần thứ IV của Đảng (12/1976) đã xác định đường lối công nghiệp hóa xã hội chủ nghĩa ở Việt Nam là:",
  lc: ["Ưu tiên phát triển công nghiệp nặng một cách hợp lý đồng thời phát triển nông nghiệp và công nghiệp nhẹ", "Ưu tiên phát triển công nghiệp nặng một cách hợp lý trên cơ sở phát triển nông nghiệp và công nghiệp nhẹ", "Tập trung sức phát triển nông nghiệp, ra sức phát triển hàng tiêu dùng và tiếp tục xây dựng một số ngành công nghiệp nặng quan trọng", "Tất cả các đáp án đều sai"],
  dung: 1,
  viSao: "Nhớ cụm “một cách hợp lý trên cơ sở”: công nghiệp nặng được ưu tiên, nông nghiệp và công nghiệp nhẹ là cơ sở.",
  sai: {
    0: "Gần đúng, nhưng thay “trên cơ sở” bằng “đồng thời”.",
    2: "Đây là hướng đi của Đại hội V (1982).",
    3: "Có một đáp án đúng."
  },
  nguon: [{ t: "sach", p: [163], m: "3.I.1.2", q: "ưu tiên phát triển công nghiệp nặng một cách hợp lý trên cơ sở phát triển nông nghiệp và công nghiệp nhẹ" }, { t: "sach", p: [168], m: "3.I.2.1" }]
},
{
  id: "q219", bai: 15, canh: "b15c5", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [208], cau: 33 }], nhanDapAn: "dapAnAI",
  cau: "Trong giai đoạn 1975-1980, quân và dân Việt Nam đã phải chống lại sự xâm lược của những lực lượng nào?",
  lc: ["Tập đoàn Pôn Pốt", "Quân đội Trung Quốc", "Tập đoàn Pôn Pốt và quân đội Trung Quốc", "Quân đội Mỹ"],
  dung: 2,
  viSao: "Biên giới Tây Nam chống tập đoàn Pôn Pốt, biên giới phía Bắc chống quân đội Trung Quốc.",
  sai: {
    0: "Đúng nhưng mới là một đầu biên giới.",
    1: "Đúng nhưng mới là một đầu biên giới.",
    3: "Quân Mỹ đã rút khỏi Việt Nam trước năm 1975."
  },
  nguon: [{ t: "sach", p: [166, 167], m: "3.I.1.2" }]
},
{
  id: "q220", bai: 16, canh: "b16c2", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 8 }], nhanDapAn: "dapAnLop",
  cau: "Khi bàn về xây dựng Đảng, Đại hội VI xác định lĩnh vực nào cần được đổi mới trước hết trong tư duy của Đảng?",
  lc: ["Tư duy về công tác cán bộ.", "Tư duy về tổ chức bộ máy.", "Tư duy kinh tế.", "Tư duy về công tác tư tưởng."],
  dung: 2,
  viSao: "Đổi mới tư duy, trước hết là tư duy kinh tế.",
  sai: {
    0: "Công tác cán bộ cũng được đổi mới, nhưng không đứng trước hết.",
    1: "Sách không nêu tổ chức bộ máy là lĩnh vực đổi mới tư duy trước hết.",
    3: "Công tác tư tưởng được nhắc sau tư duy kinh tế."
  },
  nguon: [{ t: "sach", p: [171], m: "3.II.1.1", q: "Đảng cần phải đổi mới tư duy, trước hết là tư duy kinh tế, đổi mới công tác tư tưởng" }]
},
{
  id: "q221", bai: 16, canh: "b16c3", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 9 }], nhanDapAn: "dapAnLop",
  cau: "Trong những năm đầu thực hiện đường lối đổi mới, Nhà nước chủ trương xác định giá thu mua nông sản của nông dân bằng cách nào?",
  lc: ["Thu mua theo giá cung cấp.", "Thu mua theo giá thỏa thuận.", "Thu mua theo định suất giao nộp.", "Thu mua theo giá bán lẻ hàng tiêu dùng."],
  dung: 1,
  viSao: "Thu mua theo giá thỏa thuận giữa hai bên, thay cho giá áp đặt.",
  sai: {
    0: "Giá cung cấp là giá của thời bao cấp.",
    2: "Giao nộp theo định suất là cách cũ.",
    3: "Giá bán lẻ hàng tiêu dùng không liên quan tới giá nông sản thu mua."
  },
  nguon: [{ t: "sach", p: [172], m: "3.II.1.1", q: "thực hiện chính sách thu mua nông sản của nông dân theo giá thỏa thuận" }]
},
{
  id: "q222", bai: 16, canh: "b16c6", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 10 }], nhanDapAn: "dapAnLop",
  cau: "Khi đọc Chiến lược ổn định và phát triển kinh tế - xã hội đến năm 2000, cách diễn đạt nào ghi đúng chỉ tiêu tăng gấp đôi và mốc dùng để so sánh?",
  lc: ["Thu nhập bình quân đầu người năm 2000 so với năm 1990.", "Tổng sản phẩm trong nước năm 2000 so với năm 1995.", "Giá trị sản xuất công nghiệp năm 2000 so với năm 1995.", "Tổng sản phẩm trong nước năm 2000 so với năm 1990."],
  dung: 3,
  viSao: "Nhớ đủ hai phần: tổng sản phẩm trong nước, và so với năm 1990.",
  sai: {
    0: "Đúng mốc nhưng sai chỉ tiêu. Không phải thu nhập bình quân đầu người.",
    1: "Đúng chỉ tiêu nhưng sai mốc so sánh.",
    2: "Sai cả chỉ tiêu lẫn mốc."
  },
  nguon: [{ t: "sach", p: [174], m: "3.II.1.2", q: "tăng tổng sản phẩm trong nước đến năm 2000 gấp đôi so với năm 1990" }]
},
{
  id: "q223", bai: 16, canh: "b16c7", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 11 }], nhanDapAn: "dapAnLop",
  cau: "Nghị quyết về đại đoàn kết dân tộc trong nhiệm kỳ Đại hội VII lấy yếu tố nào làm điểm tương đồng để tập hợp các lực lượng?",
  lc: ["Hoàn cảnh kinh tế chung của các tầng lớp dân cư.", "Quá trình tham gia cách mạng giống nhau của các cá nhân.", "Cùng một cách đánh giá về quá khứ của các cộng đồng.", "Mục tiêu chung vì lợi ích của dân tộc."],
  dung: 3,
  viSao: "Lấy mục tiêu chung làm điểm tương đồng, vì lợi ích chung của dân tộc.",
  sai: {
    0: "Hoàn cảnh kinh tế mỗi người mỗi khác, không thể làm điểm chung.",
    1: "Nghị quyết kêu gọi xóa bỏ định kiến về quá khứ, không đòi quá khứ giống nhau.",
    2: "Không buộc mọi người đánh giá quá khứ như nhau, mà hướng về tương lai."
  },
  nguon: [{ t: "sach", p: [176], m: "3.II.1.2", q: "nhấn mạnh đại đoàn kết lấy mục tiêu chung làm điểm tương đồng, vì lợi ích chung của dân tộc" }]
},
{
  id: "q224", bai: 16, canh: "b16c1", nhan: ["decuong"], goc: [{ t: "decuong", cau: 63 }], nhanDapAn: "dapAnAI",
  cau: "Bài học đầu tiên được Đại hội VI (1986) rút ra là gì?",
  lc: ["Quán triệt tư tưởng “lấy dân làm gốc” trong toàn bộ hoạt động.", "Xuất phát từ thực tế, tôn trọng và hành động theo quy luật khách quan.", "Kết hợp sức mạnh dân tộc với sức mạnh thời đại trong mọi tình huống.", "Xây dựng Đảng ngang tầm yêu cầu lãnh đạo cách mạng trong giai đoạn mới."],
  dung: 0,
  viSao: "Bài học thứ nhất: quán triệt tư tưởng lấy dân làm gốc.",
  sai: {
    1: "Đây là bài học thứ hai.",
    2: "Đây là bài học thứ ba.",
    3: "Đây là bài học thứ tư."
  },
  nguon: [{ t: "sach", p: [170], m: "3.II.1.1", q: "trong toàn bộ hoạt động của mình, Đảng phải quán triệt tư tưởng “lấy dân làm gốc”" }]
},
{
  id: "q225", bai: 16, canh: "b16c2", nhan: ["decuong"], goc: [{ t: "decuong", cau: 67 }], nhanDapAn: "dapAnAI",
  cau: "Nhận định nào phản ánh đầy đủ nhất tính toàn diện của đường lối đổi mới do Đại hội VI (1986) đề ra?",
  lc: ["Đổi mới đồng bộ các khâu sản xuất, phân phối, lưu thông và cơ chế quản lý kinh tế.", "Đổi mới cơ chế quản lý kinh tế gắn với điều chỉnh chính sách xã hội và mở rộng quan hệ đối ngoại.", "Đổi mới trên các lĩnh vực kinh tế, chính trị, văn hóa, xã hội, quốc phòng, đối ngoại và xây dựng Đảng.", "Đổi mới tổ chức, phương thức lãnh đạo của Đảng gắn với cải cách hoạt động quản lý của Nhà nước."],
  dung: 2,
  viSao: "Toàn diện nghĩa là trên nhiều lĩnh vực, không chỉ riêng kinh tế.",
  sai: {
    0: "Mới chỉ nói về kinh tế.",
    1: "Có thêm xã hội và đối ngoại, nhưng vẫn thiếu quốc phòng và xây dựng Đảng.",
    3: "Mới chỉ nói về Đảng và Nhà nước."
  },
  nguon: [{ t: "sach", p: [170, 171], m: "3.II.1.1", q: "Đại hội VI của Đảng là Đại hội khởi xướng đường lối đổi mới toàn diện" }]
},
{
  id: "q226", bai: 16, canh: "b16c2", nhan: ["decuong"], goc: [{ t: "decuong", cau: 84 }], nhanDapAn: "dapAnAI",
  cau: "Đại hội VI (1986) chủ trương đổi mới cơ chế quản lý kinh tế theo hướng nào?",
  lc: ["Giữ cơ chế tập trung nhưng mở rộng cấp phát cho cơ sở sản xuất.", "Giảm vai trò kế hoạch hóa, vận hành nền kinh tế theo thị trường tự do.", "Điều chỉnh kế hoạch nhưng giữ cơ chế phân phối bao cấp là chủ đạo.", "Xóa bỏ tập trung quan liêu, bao cấp; kết hợp kế hoạch với thị trường."],
  dung: 3,
  viSao: "Xóa cơ chế tập trung quan liêu, bao cấp, và kết hợp kế hoạch với thị trường.",
  sai: {
    0: "Giữ cơ chế cũ và mở rộng cấp phát thì không phải đổi mới.",
    1: "Không bỏ kế hoạch, không thả theo thị trường tự do.",
    2: "Phân phối bao cấp là thứ phải xóa bỏ."
  },
  nguon: [{ t: "sach", p: [170], m: "3.II.1.1", q: "xóa bỏ cơ chế tập trung quan liêu, hành chính, bao cấp chuyển sang hạch toán, kinh doanh, kết hợp kế hoạch với thị trường" }]
},
{
  id: "q227", bai: 16, canh: "b16c8", nhan: ["decuong"], goc: [{ t: "decuong", cau: 71 }], nhanDapAn: "dapAnAI",
  cau: "Vì sao Hội nghị đại biểu toàn quốc giữa nhiệm kỳ khóa VII (1/1994) nhấn mạnh mối quan hệ giữa bốn nguy cơ đối với đất nước?",
  lc: ["Vì các nguy cơ chủ yếu hình thành từ những biến động của tình hình quốc tế và khu vực.", "Vì nguy cơ tụt hậu về kinh tế là nguyên nhân trực tiếp dẫn đến sự xuất hiện của các nguy cơ khác.", "Vì mỗi nguy cơ phát sinh trong một lĩnh vực khác nhau, đòi hỏi giải quyết theo từng giai đoạn.", "Vì các nguy cơ có quan hệ mật thiết, tác động lẫn nhau và có thể làm gia tăng những thách thức đối với đất nước."],
  dung: 3,
  viSao: "Bốn nguy cơ liên quan mật thiết, nguy cơ này có thể kéo theo nguy cơ khác.",
  sai: {
    0: "Tụt hậu hay tham nhũng là chuyện trong nước, không chỉ do quốc tế.",
    1: "Sách nêu tụt hậu đầu tiên, nhưng không nói nó sinh ra các nguy cơ khác.",
    2: "Không tách riêng từng nguy cơ theo giai đoạn."
  },
  nguon: [{ t: "sach", p: [177], m: "3.II.1.3", q: "Các nguy cơ đó có liên quan mật thiết với nhau, tác động lẫn nhau." }]
},
{
  id: "q228", bai: 16, canh: "b16c2", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [204], cau: 14 }], nhanDapAn: "dapAnAI",
  cau: "Ba chương trình kinh tế lớn được Đại hội lần thứ VI (1986) đề ra gồm:",
  lc: ["Hàng lương thực - thực phẩm, hàng tiêu dùng và hàng nhập khẩu", "Hàng lương thực - thực phẩm, hàng sản xuất và hàng nhập khẩu", "Hàng lương thực - thực phẩm, hàng tiêu dùng và hàng xuất khẩu", "Hàng lương thực - thực phẩm, hàng sản xuất và hàng xuất khẩu"],
  dung: 2,
  viSao: "Đủ ăn, đủ dùng, có hàng bán ra ngoài: lương thực - thực phẩm, hàng tiêu dùng, hàng xuất khẩu.",
  sai: {
    0: "Sai ở hàng nhập khẩu. Đúng là hàng xuất khẩu.",
    1: "Sai hai chỗ: hàng sản xuất và hàng nhập khẩu.",
    3: "Sai ở hàng sản xuất. Đúng là hàng tiêu dùng."
  },
  nguon: [{ t: "sach", p: [170], m: "3.II.1.1", q: "đặc biệt chú trọng ba chương trình kinh tế lớn là lương thực thực phẩm, hàng tiêu dùng và hàng xuất khẩu" }]
},
{
  id: "q229", bai: 16, canh: "b16c5", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [204, 205], cau: 17 }], nhanDapAn: "dapAnAI",
  cau: "Đại hội lần thứ VII (năm 1991), Đảng xác định mô hình xã hội “xã hội chủ nghĩa” ở Việt Nam gồm mấy đặc trưng?",
  lc: ["2 đặc trưng", "3 đặc trưng", "5 đặc trưng", "6 đặc trưng"],
  dung: 3,
  viSao: "Cương lĩnh năm 1991 nêu 6 đặc trưng. Năm 2011 bổ sung thêm 2.",
  sai: {
    0: "Hai là số đặc trưng được bổ sung năm 2011.",
    1: "Không có con số này.",
    2: "Năm là số bài học lớn trong Cương lĩnh năm 1991."
  },
  nguon: [{ t: "sach", p: [173], m: "3.II.1.2", q: "là một xã hội có 6 đặc trưng cơ bản" }, { t: "sach", p: [188], m: "3.II.2.4" }]
},
{
  id: "q230", bai: 16, canh: "b16c5", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [202], cau: 6 }], nhanDapAn: "dapAnAI",
  cau: "Lần đầu tiên Đảng ta đưa ra quan niệm “Nền văn hóa Việt Nam có đặc trưng tiên tiến, đậm đà bản sắc dân tộc” ở Đại hội nào?",
  lc: ["Đại hội đại biểu toàn quốc lần thứ VI (12/1986)", "Đại hội đại biểu toàn quốc lần thứ VII (6/1991)", "Đại hội đại biểu toàn quốc lần thứ VIII (6/1996)", "Đại hội đại biểu toàn quốc lần thứ IX (4/2001)"],
  dung: 1,
  viSao: "Cụm này nằm trong sáu đặc trưng của Cương lĩnh năm 1991, thông qua tại Đại hội VII.",
  sai: {
    0: "Đại hội VI khởi xướng đổi mới, chưa nêu sáu đặc trưng.",
    2: "Dễ nhầm, vì nghị quyết riêng về văn hóa ra năm 1998, trong nhiệm kỳ Đại hội VIII.",
    3: "Đại hội IX tiếp tục, không phải lần đầu."
  },
  nguon: [{ t: "sach", p: [173], m: "3.II.1.2", q: "Có nền văn hóa tiên tiến, đậm đà bản sắc dân tộc." }, { t: "sach", p: [180], m: "3.II.2.1" }]
},
{
  id: "q231", bai: 16, canh: "b16c6", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [201], cau: 4 }], nhanDapAn: "dapAnAI",
  cau: "Chủ đề Đại hội lần thứ VII (1991) là:",
  lc: ["“Đại hội của trí tuệ - đổi mới - dân chủ - kỷ cương - đoàn kết”", "“Đại hội của đổi mới - dân chủ - kỷ cương - đoàn kết”", "“Đại hội của trí tuệ - đổi mới - dân chủ - công bằng - đoàn kết”", "“Đại hội của trí tuệ - đổi mới - hiện đại - công bằng - đoàn kết”"],
  dung: 0,
  viSao: "Đủ cụm: trí tuệ - đổi mới - dân chủ - kỷ cương - đoàn kết.",
  sai: {
    1: "Thiếu chữ trí tuệ ở đầu.",
    2: "Sai ở chữ công bằng. Đúng là kỷ cương.",
    3: "Sai hai chữ: hiện đại và công bằng."
  },
  nguon: [{ t: "sach", p: [175], m: "3.II.1.2", q: "Đại hội trí tuệ - đổi mới, dân chủ - kỷ cương - đoàn kết" }]
},
{
  id: "q232", bai: 16, canh: "b16c3", nhan: ["ai"], goc: [], nhanDapAn: "dapAnAI",
  cau: "Nghị quyết 10 của Bộ Chính trị (4/1988) về nông nghiệp khoán sản phẩm cuối cùng đến đâu?",
  lc: ["Đến nhóm lao động và người lao động trong hợp tác xã", "Đến các xí nghiệp quốc doanh ở nông thôn", "Đến nhóm hộ và hộ xã viên", "Đến đội sản xuất của từng hợp tác xã nông nghiệp"],
  dung: 2,
  viSao: "Khoán 10 khoán tới nhóm hộ và hộ xã viên. Chỉ thị 100 trước đó khoán tới nhóm và người lao động.",
  sai: {
    0: "Đây là đối tượng của Chỉ thị 100 (1/1981).",
    1: "Xí nghiệp quốc doanh gắn với Quyết định 25-CP, thuộc công nghiệp.",
    3: "Đội sản xuất không phải là đối tượng nhận khoán cuối cùng của Khoán 10."
  },
  nguon: [{ t: "sach", p: [172], m: "3.II.1.1", q: "về khoán sản phẩm cuối cùng đến nhóm hộ và hộ xã viên (gọi tắt là Khoán 10)" }, { t: "sach", p: [165, 166], m: "3.I.1.2" }]
},
{
  id: "q233", bai: 16, canh: "b16c3", nhan: ["ai"], goc: [], nhanDapAn: "dapAnAI",
  cau: "Năm 1989, tình hình lương thực của nước ta thay đổi ra sao so với năm 1988?",
  lc: ["Vẫn phải nhập hơn 45 vạn tấn gạo như năm trước", "Đủ nhu cầu, có dự trữ, xuất khẩu 1,2 triệu tấn gạo", "Đủ nhu cầu nhưng chưa có dự trữ, phải nhập một phần", "Ổn định nhờ khôi phục chế độ phân phối theo tem phiếu"],
  dung: 1,
  viSao: "Từ chỗ phải nhập hơn 45 vạn tấn gạo năm 1988, năm 1989 ta đủ dùng, có dự trữ và xuất khẩu.",
  sai: {
    0: "Năm 1988 còn phải nhập hơn 45 vạn tấn.",
    2: "Lương thực đủ dùng và có dự trữ, không còn phải nhập như năm trước.",
    3: "Tem phiếu bị xóa bỏ từ cuối năm 1988, không phải được khôi phục."
  },
  nguon: [{ t: "sach", p: [172], m: "3.II.1.1", q: "đến năm 1989 đã đáp ứng được nhu cầu, có dự trữ và xuất khẩu 1,2 triệu tấn gạo" }]
},
{
  id: "q234", bai: 16, canh: "b16c7", nhan: ["ai"], goc: [], nhanDapAn: "dapAnAI",
  cau: "Việt Nam bình thường hóa quan hệ với Trung Quốc và với Hoa Kỳ lần lượt vào thời gian nào?",
  lc: ["11/1991 và 7/1995", "7/1995 và 11/1991", "12/1986 và 11/2006", "4/1975 và 11/1991"],
  dung: 0,
  viSao: "Bình thường hóa với Trung Quốc tháng 11/1991, với Hoa Kỳ tháng 7/1995.",
  sai: {
    1: "Đảo hai mốc cho nhau.",
    2: "Năm 1986 là Đại hội VI. Năm 2006 là năm vào WTO.",
    3: "Năm 1975 chưa có việc này. Mốc với Hoa Kỳ cũng không phải năm 1991."
  },
  nguon: [{ t: "sach", p: [176], m: "3.II.1.2", q: "Từ tháng 11/1991, Việt Nam và Trung Quốc bình thường hóa quan hệ" }, { t: "sach", p: [175, 177], m: "3.II.1.2" }]
},
{
  id: "q235", bai: 17, canh: "b17c2", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 12 }], nhanDapAn: "dapAnLop",
  cau: "Đại hội VIII rút ra bài học gì về trình tự đổi mới kinh tế và đổi mới chính trị?",
  lc: ["Tiến hành cùng tốc độ, coi đổi mới kinh tế và chính trị là hai trọng tâm ngang nhau.", "Kết hợp ngay từ đầu, lấy đổi mới kinh tế làm trọng tâm và từng bước đổi mới chính trị.", "Hoàn thành đổi mới kinh tế rồi mới đặt ra nhiệm vụ đổi mới chính trị.", "Đổi mới chính trị đi trước một bước để mở đường cho đổi mới kinh tế."],
  dung: 1,
  viSao: "Làm cùng nhau ngay từ đầu, nhưng kinh tế là trọng tâm, chính trị đổi mới từng bước.",
  sai: {
    0: "Không ngang nhau. Kinh tế là trọng tâm.",
    2: "Không đợi xong kinh tế mới đổi mới chính trị.",
    3: "Đảo vai trò. Chính trị đi từng bước, không đi trước."
  },
  nguon: [{ t: "sach", p: [178], m: "3.II.2.1", q: "lấy đổi mới kinh tế làm trọng tâm, đồng thời từng bước đổi mới chính trị" }]
},
{
  id: "q236", bai: 17, canh: "b17c3", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 13 }], nhanDapAn: "dapAnLop",
  cau: "Một đề án phát triển công nghiệp trong nhiệm kỳ Đại hội VIII đề nghị dồn nguồn lực cho hàng xuất khẩu, thu hẹp sản xuất phục vụ nội địa. Cần điều chỉnh đề án theo hướng nào?",
  lc: ["Hướng mạnh về xuất khẩu đồng thời coi trọng sản xuất và thị trường trong nước.", "Ưu tiên đáp ứng đủ nhu cầu nội địa rồi mới tổ chức sản xuất hàng xuất khẩu.", "Chia đều nguồn lực cho hai thị trường và giữ cố định tỷ lệ đầu tư này.", "Lấy nhu cầu xuất khẩu làm căn cứ xác định quy mô của cả hai thị trường."],
  dung: 0,
  viSao: "Hướng mạnh về xuất khẩu, nhưng không coi nhẹ sản xuất và thị trường trong nước.",
  sai: {
    1: "Đại hội chủ trương hướng mạnh về xuất khẩu, không đợi đủ nội địa mới làm.",
    2: "Không có chủ trương chia đều và giữ cố định.",
    3: "Vẫn đặt thị trường trong nước vào thế phụ thuộc."
  },
  nguon: [{ t: "sach", p: [179], m: "3.II.2.1", q: "Hướng mạnh về xuất khẩu, nhưng không được coi nhẹ sản xuất trong nước và thị trường trong nước." }]
},
{
  id: "q237", bai: 17, canh: "b17c3", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 14 }], nhanDapAn: "dapAnLop",
  cau: "Trong nhiệm kỳ Đại hội VIII, chiến lược cán bộ được đặt trong mối quan hệ nào khi bàn về xây dựng Nhà nước?",
  lc: ["Đổi mới cơ chế tài chính và giao quyền tự chủ cho các đơn vị sự nghiệp.", "Sắp xếp doanh nghiệp nhà nước và chuyển đổi mô hình quản lý vốn.", "Phát huy quyền làm chủ của nhân dân và xây dựng Nhà nước trong sạch, vững mạnh.", "Cải cách chế độ tiền lương và thống nhất chính sách bảo hiểm xã hội."],
  dung: 2,
  viSao: "Hội nghị Trung ương 3 (6/1997) bàn cùng lúc: quyền làm chủ của nhân dân, Nhà nước trong sạch, và Chiến lược cán bộ.",
  sai: {
    0: "Tự chủ của đơn vị sự nghiệp là chuyện khác, không nằm trong nghị quyết này.",
    1: "Sắp xếp doanh nghiệp nhà nước thuộc lĩnh vực kinh tế.",
    3: "Tiền lương và bảo hiểm là chính sách xã hội."
  },
  nguon: [{ t: "sach", p: [179], m: "3.II.2.1", q: "đã thông qua Nghị quyết về phát huy quyền làm chủ của nhân dân" }]
},
{
  id: "q238", bai: 17, canh: "b17c4", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 15 }], nhanDapAn: "dapAnLop",
  cau: "Đại hội IX xác định liên minh nào là cơ sở của khối đại đoàn kết toàn dân trong phát triển đất nước?",
  lc: ["Liên minh giữa công nhân với nông dân và doanh nhân.", "Liên minh giữa nông dân với trí thức và doanh nhân.", "Liên minh giữa công nhân với nông dân và trí thức.", "Liên minh giữa công nhân với trí thức và doanh nhân."],
  dung: 2,
  viSao: "Nhớ bộ ba: công nhân, nông dân, trí thức.",
  sai: {
    0: "Thiếu trí thức, thừa doanh nhân.",
    1: "Thiếu công nhân.",
    3: "Thiếu nông dân."
  },
  nguon: [{ t: "sach", p: [181], m: "3.II.2.2", q: "đại đoàn kết toàn dân trên cơ sở liên minh giữa công nhân với nông dân và trí thức do Đảng lãnh đạo" }]
},
{
  id: "q239", bai: 17, canh: "b17c4", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 16 }], nhanDapAn: "dapAnLop",
  cau: "Khi bàn về động lực phát triển, Đại hội IX gắn việc phát huy nguồn lực của toàn xã hội với cách xử lý lợi ích nào?",
  lc: ["Lấy lợi ích tập thể làm căn cứ ấn định phần lợi ích cá nhân.", "Ưu tiên lợi ích xã hội rồi mới phân bổ phần còn lại cho tập thể.", "Kết hợp hài hòa lợi ích cá nhân, tập thể và xã hội.", "Để mỗi thành phần kinh tế tự xác lập thứ bậc các lợi ích chung."],
  dung: 2,
  viSao: "Ba lợi ích cá nhân, tập thể và xã hội phải được kết hợp hài hòa.",
  sai: {
    0: "Không lấy lợi ích này ấn định lợi ích kia.",
    1: "Không xếp thứ tự trước sau như vậy.",
    3: "Không thả cho mỗi bên tự đặt thứ bậc."
  },
  nguon: [{ t: "sach", p: [181], m: "3.II.2.2", q: "kết hợp hài hòa các lợi ích cá nhân, tập thể và xã hội" }]
},
{
  id: "q240", bai: 17, canh: "b17c5", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 17 }], nhanDapAn: "dapAnLop",
  cau: "Một địa phương đã sửa quy định hỗ trợ hợp tác xã nhưng người dân còn e ngại tham gia. Theo chủ trương phát triển kinh tế tập thể trong nhiệm kỳ Đại hội IX, địa phương cần chú ý thêm điều kiện nào?",
  lc: ["Giao chỉ tiêu số hộ tham gia cho từng hợp tác xã.", "Chuyển quyền điều hành hợp tác xã sang cơ quan quản lý nhà nước.", "Gắn quyền tiếp cận thị trường của hộ với điều kiện gia nhập hợp tác xã.", "Tạo môi trường tâm lý xã hội thuận lợi cho kinh tế tập thể."],
  dung: 3,
  viSao: "Trung ương nêu hai điều kiện: môi trường thể chế, và tâm lý xã hội. Địa phương mới lo phần quy định.",
  sai: {
    0: "Ép chỉ tiêu thì không gỡ được tâm lý e ngại.",
    1: "Sách không chủ trương Nhà nước điều hành thay hợp tác xã.",
    2: "Buộc vào hợp tác xã mới được tiếp cận thị trường là ép buộc."
  },
  nguon: [{ t: "sach", p: [182], m: "3.II.2.2", q: "chủ trương xác lập môi trường thể chế và tâm lý xã hội thuận lợi cho kinh tế tập thể phát triển" }]
},
{
  id: "q241", bai: 17, canh: "b17c5", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 18 }], nhanDapAn: "dapAnLop",
  cau: "Trong Chiến lược bảo vệ Tổ quốc được ban hành trong nhiệm kỳ Đại hội IX, môi trường hòa bình được đặt trong quan hệ nào với phát triển đất nước?",
  lc: ["Xem môi trường hòa bình là kết quả đạt được sau khi hoàn thành hiện đại hóa.", "Giữ vững môi trường hòa bình để phát triển đất nước theo định hướng xã hội chủ nghĩa.", "Dành nhiệm vụ giữ môi trường hòa bình cho lĩnh vực đối ngoại kinh tế.", "Chuyển trọng tâm từ bảo vệ lợi ích quốc gia sang duy trì ổn định khu vực."],
  dung: 1,
  viSao: "Giữ vững môi trường hòa bình là để phát triển đất nước theo định hướng xã hội chủ nghĩa.",
  sai: {
    0: "Hòa bình là điều kiện để phát triển, không phải kết quả đến sau.",
    2: "Đó là nhiệm vụ chung của bảo vệ Tổ quốc, không riêng đối ngoại kinh tế.",
    3: "Chiến lược vẫn đặt bảo vệ lợi ích quốc gia, dân tộc."
  },
  nguon: [{ t: "sach", p: [183], m: "3.II.2.2", q: "giữ vững an ninh chính trị và môi trường hòa bình, phát triển đất nước theo định hướng xã hội chủ nghĩa" }]
},
{
  id: "q242", bai: 17, canh: "b17c6", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 19 }], nhanDapAn: "dapAnLop",
  cau: "Một diễn đàn lấy ý kiến nhân dân có nhiều đề xuất khác nhau về cách giải quyết cùng một vấn đề. Theo quan điểm đại đoàn kết của Đại hội X, tiêu chí nào định hướng việc tôn trọng các ý kiến khác nhau?",
  lc: ["Các ý kiến không trái với lợi ích của dân tộc.", "Các ý kiến phù hợp với phương án được đa số chọn ban đầu.", "Các ý kiến xuất phát từ những nhóm có lợi ích kinh tế tương đồng.", "Các ý kiến thống nhất về cách đánh giá quá khứ của người tham gia."],
  dung: 0,
  viSao: "Khác nhau vẫn được tôn trọng, miễn là không trái với lợi ích của dân tộc.",
  sai: {
    1: "Không lấy ý kiến đa số ban đầu làm thước đo.",
    2: "Không phân biệt theo nhóm lợi ích kinh tế.",
    3: "Đại hội chủ trương xóa bỏ định kiến về quá khứ, không buộc phải nghĩ giống nhau."
  },
  nguon: [{ t: "sach", p: [184], m: "3.II.2.3", q: "tôn trọng những ý kiến khác nhau không trái với lợi ích của dân tộc" }]
},
{
  id: "q243", bai: 17, canh: "b17c7", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 20 }], nhanDapAn: "dapAnLop",
  cau: "Điểm đáng chú ý trong cách đặt vấn đề về phát triển nông thôn của Hội nghị Trung ương 7 khóa X là gì?",
  lc: ["Hoàn thành phát triển nông nghiệp rồi mới giải quyết đời sống nông dân.", "Giải quyết đồng thời ba vấn đề nông nghiệp, nông dân và nông thôn.", "Lấy phát triển hạ tầng thay cho các chính sách về sản xuất và nông dân.", "Tách chính sách đối với nông dân khỏi chương trình phát triển nông thôn."],
  dung: 1,
  viSao: "Điểm mới là giải quyết cùng lúc cả ba: nông nghiệp, nông dân, nông thôn.",
  sai: {
    0: "Làm lần lượt, trái với ý đồng thời.",
    2: "Hạ tầng không thay được chính sách cho nông dân.",
    3: "Tách ra là ngược với nghị quyết."
  },
  nguon: [{ t: "sach", p: [185], m: "3.II.2.3", q: "giải quyết đồng thời ba vấn đề nông nghiệp, nông dân, nông thôn" }]
},
{
  id: "q244", bai: 17, canh: "b17c6", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 21 }], nhanDapAn: "dapAnLop",
  cau: "Khi mô tả nền kinh tế của xã hội xã hội chủ nghĩa mà Việt Nam xây dựng, Đại hội X xác định tiêu chí nào để xem xét sự phù hợp của quan hệ sản xuất?",
  lc: ["Tốc độ tăng trưởng của nền kinh tế.", "Mức độ hội nhập của nền kinh tế với thị trường thế giới.", "Trình độ phát triển của lực lượng sản xuất.", "Tỷ trọng của khu vực kinh tế nhà nước trong nền kinh tế."],
  dung: 2,
  viSao: "Quan hệ sản xuất phải phù hợp với trình độ phát triển của lực lượng sản xuất.",
  sai: {
    0: "Tăng trưởng là kết quả, không phải tiêu chí xét sự phù hợp này.",
    1: "Hội nhập là chuyện khác.",
    3: "Không đo bằng tỷ trọng kinh tế nhà nước."
  },
  nguon: [{ t: "sach", p: [184], m: "3.II.2.3", q: "quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất" }]
},
{
  id: "q245", bai: 17, canh: "b17c3", nhan: ["decuong"], goc: [{ t: "decuong", cau: 90 }], nhanDapAn: "dapAnAI",
  cau: "Hội nghị Trung ương 2 khóa VIII (12/1996) xác định giáo dục – đào tạo và khoa học - công nghệ là gì?",
  lc: ["Các lĩnh vực ưu tiên sau nhiệm vụ ổn định kinh tế.", "Các chính sách phụ trợ cho phát triển công nghiệp.", "Những nhiệm vụ chuyên môn của ngành giáo dục.", "Quốc sách hàng đầu, nhân tố quyết định tăng trưởng và phát triển."],
  dung: 3,
  viSao: "Giáo dục - đào tạo cùng khoa học và công nghệ được coi là quốc sách hàng đầu.",
  sai: {
    0: "Là hàng đầu, không phải làm sau.",
    1: "Không phải chính sách phụ trợ.",
    2: "Là việc của quốc gia, không riêng ngành giáo dục."
  },
  nguon: [{ t: "sach", p: [180], m: "3.II.2.1", q: "là quốc sách hàng đầu, là nhân tố quyết định tăng trưởng kinh tế và phát triển xã hội" }]
},
{
  id: "q246", bai: 17, canh: "b17c3", nhan: ["decuong"], goc: [{ t: "decuong", cau: 69 }], nhanDapAn: "dapAnAI",
  cau: "Trong thời kỳ đổi mới, một địa phương muốn chuyển nông nghiệp từ sản xuất tự cung tự cấp sang sản xuất hàng hóa. Giải pháp nào phù hợp với chủ trương của Đảng?",
  lc: ["Mở rộng diện tích canh tác, ưu tiên sản lượng theo kế hoạch sản xuất đã giao.", "Tăng đầu tư máy móc, duy trì cơ cấu cây trồng theo tập quán sản xuất truyền thống.", "Phát triển vùng chuyên canh, xác định quy mô sản xuất chủ yếu theo năng lực hiện có.", "Chuyển đổi cơ cấu sản xuất theo nhu cầu thị trường, đẩy mạnh ứng dụng khoa học - kỹ thuật."],
  dung: 3,
  viSao: "Sản xuất hàng hóa thì phải theo nhu cầu thị trường, và ứng dụng khoa học - kỹ thuật.",
  sai: {
    0: "Chạy theo sản lượng và kế hoạch giao là cách cũ.",
    1: "Có máy móc nhưng giữ cơ cấu cũ thì chưa phải sản xuất hàng hóa.",
    2: "Xét theo năng lực sẵn có, chưa tính tới nhu cầu thị trường."
  },
  nguon: [{ t: "sach", p: [175], m: "3.II.1.2", q: "gắn liền sản xuất với thị trường, đẩy mạnh việc ứng dụng tiến bộ khoa học - kỹ thuật" }]
},
{
  id: "q247", bai: 17, canh: "b17c4", nhan: ["decuong"], goc: [{ t: "decuong", cau: 66 }], nhanDapAn: "dapAnAI",
  cau: "Điểm phát triển trong tư duy về cơ chế vận hành kinh tế tại Đại hội IX (2001) là gì?",
  lc: ["Gắn thị trường với cơ chế cấp phát và phân phối theo định mức.", "Vận hành theo cơ chế thị trường, có quản lý nhà nước và định hướng xã hội chủ nghĩa.", "Để thị trường quyết định mọi hoạt động mà không có quản lý nhà nước.", "Tiếp tục phân phối chủ yếu bằng mệnh lệnh trong nền kinh tế nhiều thành phần."],
  dung: 1,
  viSao: "Đủ ba phần: cơ chế thị trường, có Nhà nước quản lý, theo định hướng xã hội chủ nghĩa.",
  sai: {
    0: "Cấp phát, định mức là cơ chế bao cấp.",
    2: "Thiếu vai trò quản lý của Nhà nước.",
    3: "Mệnh lệnh cũng là cách cũ."
  },
  nguon: [{ t: "sach", p: [181], m: "3.II.2.2", q: "vận động theo cơ chế thị trường có sự quản lý của Nhà nước theo định hướng xã hội chủ nghĩa" }]
},
{
  id: "q248", bai: 17, canh: "b17c4", nhan: ["decuong"], goc: [{ t: "decuong", cau: 72 }], nhanDapAn: "dapAnAI",
  cau: "Vì sao Đại hội IX (2001) xác định thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam phải trải qua nhiều chặng đường?",
  lc: ["Vì mỗi chặng đường cần ưu tiên một thành phần kinh tế để từng bước hình thành cơ cấu sở hữu thống nhất.", "Vì công nghiệp hóa cần được hoàn thành trước khi chuyển sang xây dựng quan hệ sản xuất xã hội chủ nghĩa.", "Vì các hình thức kinh tế quá độ cần được chuyển đổi theo một lộ trình thống nhất giữa các địa phương.", "Vì bỏ qua chế độ tư bản chủ nghĩa là quá trình khó khăn, phức tạp, đòi hỏi bước đi và hình thức tổ chức phù hợp."],
  dung: 3,
  viSao: "Bỏ qua chế độ tư bản chủ nghĩa là việc rất khó khăn, phức tạp, nên phải đi qua nhiều chặng.",
  sai: {
    0: "Không có chủ trương mỗi chặng ưu tiên một thành phần kinh tế.",
    1: "Công nghiệp hóa đi cùng với xây dựng quan hệ sản xuất, không tách trước sau.",
    2: "Sách không nói tới lộ trình thống nhất giữa các địa phương."
  },
  nguon: [{ t: "sach", p: [181], m: "3.II.2.2", q: "phải trải qua một thời kỳ quá độ lâu dài với nhiều chặng đường" }]
},
{
  id: "q249", bai: 17, canh: "b17c6", nhan: ["decuong"], goc: [{ t: "decuong", cau: 81 }], nhanDapAn: "dapAnAI",
  cau: "Một sinh viên nhận định: “Đại hội X (2006) không có điểm mới trong chủ trương của Đảng đối với đảng viên làm kinh tế tư nhân”. Dẫn chứng nào bác bỏ nhận định này?",
  lc: ["Đại hội X xác định kinh tế tư nhân là bộ phận quan trọng của nền kinh tế quốc dân.", "Đại hội X cho phép đảng viên làm kinh tế tư nhân, kể cả tư bản tư nhân, nhưng phải tuân thủ các quy định của Đảng và pháp luật.", "Đại hội X chủ trương khuyến khích kinh tế tư nhân phát triển cùng với kinh tế tập thể.", "Đại hội X xác định phát triển kinh tế nhiều thành phần là nhiệm vụ lâu dài trong thời kỳ quá độ."],
  dung: 1,
  viSao: "Điểm mới nằm ở chỗ cho phép đảng viên làm kinh tế tư nhân, kèm điều kiện.",
  sai: {
    0: "Nói về vai trò của kinh tế tư nhân, không nói về đảng viên. Ý này có từ năm 2002.",
    2: "Không trả lời đúng chuyện đảng viên.",
    3: "Đúng là chủ trương chung, nhưng không phải điểm mới về đảng viên."
  },
  nguon: [{ t: "sach", p: [184], m: "3.II.2.3", q: "đã cho phép đảng viên làm kinh tế tư nhân, kể cả tư bản tư nhân, nhưng yêu cầu phải tuân thủ Điều lệ Đảng" }, { t: "sach", p: [182], m: "3.II.2.2" }]
},
{
  id: "q250", bai: 17, canh: "b17c6", nhan: ["decuong"], goc: [{ t: "decuong", cau: 74 }], nhanDapAn: "dapAnAI",
  cau: "Đại hội X (2006) xác định nhiệm vụ nổi bật nào của công cuộc đổi mới?",
  lc: ["Khởi xướng đường lối đổi mới toàn diện đất nước.", "Mở đầu thời kỳ đẩy mạnh công nghiệp hóa, hiện đại hóa.", "Lần đầu xác định mô hình kinh tế thị trường định hướng XHCN.", "Phát huy sức mạnh toàn dân tộc, đẩy mạnh toàn diện công cuộc đổi mới."],
  dung: 3,
  viSao: "Chủ đề Đại hội X có hai cụm này: phát huy sức mạnh toàn dân tộc, đẩy mạnh toàn diện công cuộc đổi mới.",
  sai: {
    0: "Khởi xướng đổi mới là Đại hội VI (1986).",
    1: "Chuyển sang thời kỳ đẩy mạnh công nghiệp hóa, hiện đại hóa là Đại hội VIII (1996).",
    2: "Xác định mô hình này là Đại hội IX (2001)."
  },
  nguon: [{ t: "sach", p: [183], m: "3.II.2.3", q: "phát huy sức mạnh toàn dân tộc, đẩy mạnh toàn diện công cuộc đổi mới" }, { t: "sach", p: [170], m: "3.II.1.1" }, { t: "sach", p: [178], m: "3.II.2.1" }, { t: "sach", p: [181], m: "3.II.2.2" }]
},
{
  id: "q251", bai: 17, canh: "b17c7", nhan: ["decuong"], goc: [{ t: "decuong", cau: 78 }], nhanDapAn: "dapAnAI",
  cau: "Tháng 11/2006, Tổ chức Thương mại Thế giới (WTO) có quyết định nào đối với Việt Nam?",
  lc: ["Chấp thuận Việt Nam tham gia đàm phán gia nhập WTO.", "Công bố Việt Nam hoàn thành mọi nghĩa vụ hội nhập WTO.", "Thông qua việc kết nạp Việt Nam làm thành viên thứ 150.", "Chính thức áp dụng quy chế thành viên WTO từ tháng 11/2006."],
  dung: 2,
  viSao: "Tháng 11/2006, Việt Nam được kết nạp, là thành viên thứ 150.",
  sai: {
    0: "Đàm phán đã kéo dài hơn 10 năm trước đó.",
    1: "Kết nạp là bước bắt đầu thực hiện cam kết, không phải đã xong mọi nghĩa vụ.",
    3: "Sách chỉ ghi được kết nạp tháng 11/2006, không ghi việc áp dụng quy chế."
  },
  nguon: [{ t: "sach", p: [186], m: "3.II.2.3", q: "Việt Nam chính thức được kết nạp là thành viên thứ 150 của Tổ chức Thương mại Thế giới (WTO)" }]
},
{
  id: "q252", bai: 17, canh: "b17c7", nhan: ["decuong"], goc: [{ t: "decuong", cau: 86 }], nhanDapAn: "dapAnAI",
  cau: "Một báo cáo cho rằng việc Việt Nam gia nhập WTO chủ yếu mang lại cơ hội mở rộng thị trường xuất khẩu. Cần bổ sung nội dung nào để đánh giá đầy đủ hơn?",
  lc: ["Mở rộng thị trường, thu hút đầu tư và lấy tăng trưởng thương mại làm thước đo chủ yếu của hội nhập.", "Mở rộng thị trường, nâng cao năng lực sản xuất và tập trung phát triển các ngành hàng xuất khẩu.", "Mở rộng thị trường, tăng cường hỗ trợ doanh nghiệp và ưu tiên các chính sách khuyến khích xuất khẩu.", "Tận dụng cơ hội hội nhập, đồng thời thực hiện các cam kết quốc tế và tiếp tục hoàn thiện thể chế kinh tế."],
  dung: 3,
  viSao: "Đánh giá đủ thì phải thấy cả cơ hội lẫn trách nhiệm: thực hiện cam kết và hoàn thiện thể chế.",
  sai: {
    0: "Vẫn chỉ nhìn vào thị trường và thương mại.",
    1: "Chỉ nói thêm về xuất khẩu.",
    2: "Cũng xoay quanh xuất khẩu, thiếu phần cam kết và thể chế."
  },
  ghiChu: "Sách không trả lời nguyên văn. AI suy ra từ chủ trương của Hội nghị Trung ương 4 (2/2007).",
  nguon: [{ t: "sach", p: [186], m: "3.II.2.3", q: "một số chủ trương, chính sách lớn phát triển kinh tế sau khi Việt Nam trở thành thành viên của WTO" }]
},
{
  id: "q253", bai: 17, canh: "b17c7", nhan: ["decuong"], goc: [{ t: "decuong", cau: 75 }], nhanDapAn: "dapAnAI",
  cau: "Năm 2008 Việt Nam đạt dấu mốc nào về trình độ phát triển kinh tế?",
  lc: ["Kết thúc thời kỳ khủng hoảng kinh tế - xã hội kéo dài.", "Ra khỏi tình trạng kém phát triển, thuộc nhóm thu nhập trung bình.", "Trở thành nước công nghiệp hiện đại, thu nhập trung bình cao.", "Đạt trình độ nước phát triển, thuộc nhóm thu nhập cao."],
  dung: 1,
  viSao: "Năm 2008, nước ta ra khỏi tình trạng kém phát triển, vào nhóm thu nhập trung bình.",
  sai: {
    0: "Chấm dứt khủng hoảng là năm 1996.",
    2: "Đây là mục tiêu tới năm 2030.",
    3: "Đây là mục tiêu tới năm 2045."
  },
  nguon: [{ t: "sach", p: [197], m: "3.II.3.1", q: "Năm 2008, đất nước đã ra khỏi tình trạng kém phát triển, bước vào nhóm nước đang phát triển có thu nhập trung bình." }, { t: "sach", p: [193, 194], m: "3.II.2.6" }]
},
{
  id: "q254", bai: 17, canh: "b17c2", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [201], cau: 1 }], nhanDapAn: "dapAnAI",
  cau: "Trong các nguồn lực để “công nghiệp hóa, hiện đại hóa” ở nước ta đến năm 2020, Đại hội lần thứ VIII của Đảng (6/1996) đã xác định nguồn lực nào là yếu tố cơ bản cho sự phát triển nhanh và bền vững?",
  lc: ["Con người", "Tài nguyên đất đai", "Khoa học và công nghệ", "Tất cả các đáp án trên"],
  dung: 0,
  viSao: "Nguồn lực con người là yếu tố cơ bản cho sự phát triển nhanh và bền vững.",
  sai: {
    1: "Tài nguyên không được nêu là yếu tố cơ bản.",
    2: "Khoa học và công nghệ được gọi là động lực, không phải yếu tố cơ bản.",
    3: "Sách chỉ chọn một: con người."
  },
  nguon: [{ t: "sach", p: [178, 179], m: "3.II.2.1" }]
},
{
  id: "q255", bai: 17, canh: "b17c1", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [201], cau: 3 }], nhanDapAn: "dapAnAI",
  cau: "Báo cáo chính trị của Ban Chấp hành Trung ương tại Đại hội lần thứ VIII (1996) đã bổ sung đặc trưng tổng quát về mục tiêu xây dựng chủ nghĩa xã hội ở Việt Nam là:",
  lc: ["Dân giàu, nước mạnh, xã hội công bằng, văn minh", "Làm theo năng lực, hưởng theo nhu cầu", "Một xã hội bình yên không bao giờ thay đổi", "Nới rộng khoảng cách giàu nghèo"],
  dung: 0,
  viSao: "Mục tiêu tổng quát được bổ sung tại Đại hội VIII: dân giàu, nước mạnh, xã hội công bằng, văn minh.",
  sai: {
    1: "Không phải nội dung Đại hội VIII nêu.",
    2: "Không có trong văn kiện mà sách dẫn.",
    3: "Trái hẳn với mục tiêu công bằng."
  },
  ghiChu: "Đại hội X (2006) viết thêm chữ dân chủ vào cụm này.",
  nguon: [{ t: "sach", p: [178], m: "3.II.2.1", q: "Dân giàu, nước mạnh, xã hội công bằng, văn minh." }]
},
{
  id: "q256", bai: 17, canh: "b17c4", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [203], cau: 10 }], nhanDapAn: "dapAnAI",
  cau: "Đại hội nào của Đảng ta chính thức xác định mô hình kinh tế tổng quát của Việt Nam là mô hình “kinh tế thị trường định hướng xã hội chủ nghĩa”?",
  lc: ["Đại hội lần thứ VII của Đảng (6/1991)", "Đại hội lần thứ VII của Đảng (6/1996)", "Đại hội lần thứ IX của Đảng (4/2001)", "Đại hội lần thứ X của Đảng (4/2006)"],
  dung: 2,
  viSao: "Đại hội IX (4/2001) coi đây là mô hình kinh tế tổng quát của thời kỳ quá độ.",
  sai: {
    0: "Đại hội VII nêu cơ chế thị trường có sự quản lý của Nhà nước, chưa gọi tên mô hình này.",
    1: "Sách in nhầm số đại hội. Tháng 6/1996 là Đại hội VIII, chuyển sang đẩy mạnh công nghiệp hóa.",
    3: "Đại hội X nổi bật ở chỗ cho phép đảng viên làm kinh tế tư nhân."
  },
  ghiChu: "Lựa chọn B trong sách ghi Đại hội VII kèm tháng 6/1996, có vẻ in nhầm. Web giữ nguyên lời gốc, không ảnh hưởng đáp án.",
  nguon: [{ t: "sach", p: [181], m: "3.II.2.2", q: "coi đây là mô hình kinh tế tổng quát của nước ta trong thời kỳ quá độ đi lên chủ nghĩa xã hội" }, { t: "sach", p: [174], m: "3.II.1.2" }, { t: "sach", p: [178], m: "3.II.2.1" }, { t: "sach", p: [184], m: "3.II.2.3" }]
},
{
  id: "q257", bai: 17, canh: "b17c7", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [209], cau: 39 }], nhanDapAn: "dapAnAI",
  cau: "Lần đầu tiên Đảng ban hành Chiến lược biển Việt Nam đến năm 2020 là trong Hội nghị Trung ương nào?",
  lc: ["Hội nghị Trung ương 4 (tháng 2/2007)", "Hội nghị Trung ương 6 (tháng 3/1989)", "Hội nghị Trung ương 8 (tháng 3/1990)", "Hội nghị Trung ương 6 (tháng 2/2008)"],
  dung: 0,
  viSao: "Chiến lược biển đến năm 2020 ra tại Hội nghị Trung ương 4 khóa X, tháng 2/2007.",
  sai: {
    1: "Hội nghị tháng 3/1989 gắn với khái niệm hệ thống chính trị.",
    2: "Hội nghị tháng 3/1990 gắn với Nghị quyết 8A và 8B.",
    3: "Không phải hội nghị ban hành chiến lược biển."
  },
  ghiChu: "Đừng lẫn với Chiến lược biển đến năm 2030, ra tháng 10/2018.",
  nguon: [{ t: "sach", p: [185], m: "3.II.2.3", q: "Đảng ban hành Chiến lược biển Việt Nam đến năm 2020" }, { t: "sach", p: [172, 173], m: "3.II.1.1" }]
},
{
  id: "q258", bai: 17, canh: "b17c3", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [210], cau: 42 }], nhanDapAn: "dapAnAI",
  cau: "Nghị quyết Trung ương 5 khóa VIII (7-1998) đã xác định xây dựng văn hóa Việt Nam có tính chất gì?",
  lc: ["Có tính dân tộc, khoa học, đại chúng", "Có tính Đảng và phục vụ mục tiêu xây dựng chủ nghĩa xã hội ở Việt Nam", "Có tính tiên tiến, đậm đà bản sắc dân tộc", "Có tính tập thể và phục vụ cho nhân dân lao động"],
  dung: 2,
  viSao: "Nền văn hóa tiên tiến, đậm đà bản sắc dân tộc.",
  sai: {
    0: "Dân tộc, khoa học, đại chúng là ba nguyên tắc của Đề cương về văn hóa Việt Nam năm 1943.",
    1: "Không phải cách nghị quyết này viết.",
    3: "Không phải cách nghị quyết này viết."
  },
  nguon: [{ t: "sach", p: [180], m: "3.II.2.1", q: "xây dựng và phát triển nền văn hóa Việt Nam tiên tiến, đậm đà bản sắc dân tộc" }]
},
{
  id: "q259", bai: 18, canh: "b18c1", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 22 }], nhanDapAn: "dapAnLop",
  cau: "Vì sao Cương lĩnh năm 2011 điều chỉnh cách diễn đạt về thắng lợi của các cuộc kháng chiến chống xâm lược?",
  lc: ["Để chuyển trọng tâm từ giải phóng dân tộc sang tổng kết các thành tựu kinh tế đối ngoại.", "Để phân kỳ các thắng lợi theo từng nhiệm kỳ đại hội và từng giai đoạn hội nhập.", "Để tách nội dung bảo vệ Tổ quốc khỏi nội dung thực hiện nghĩa vụ quốc tế.", "Để trung thực với lịch sử, cổ vũ niềm tự hào dân tộc và phù hợp với quan hệ đối ngoại mới."],
  dung: 3,
  viSao: "Cách diễn đạt mới vừa trung thực, vừa giữ niềm tự hào, vừa hợp với quan hệ đối ngoại hiện nay.",
  sai: {
    0: "Không chuyển sang nói về kinh tế đối ngoại.",
    1: "Không phải để chia theo nhiệm kỳ.",
    2: "Câu mới vẫn nhắc cả bảo vệ Tổ quốc và nghĩa vụ quốc tế."
  },
  nguon: [{ t: "sach", p: [187], m: "3.II.2.4", q: "vừa trung thực với lịch sử, vừa cổ vũ niềm tự hào dân tộc và phù hợp với quan hệ đối ngoại trong tình hình mới" }]
},
{
  id: "q260", bai: 18, canh: "b18c2", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 23 }], nhanDapAn: "dapAnLop",
  cau: "Khi phân tích chính sách đất đai thời kỳ Đại hội XI, một sinh viên viết: “Đất đai là nguồn lực phát triển đất nước, vì vậy bản thân đất đai được xác định là hàng hóa đặc biệt”. Cách chỉnh sửa nào thể hiện đúng quan điểm của Đảng?",
  lc: ["Đất đai là tài nguyên quốc gia, còn giá trị của đất đai là hàng hóa đặc biệt.", "Đất đai là nguồn lực phát triển đất nước, còn quyền sử dụng đất là hàng hóa đặc biệt.", "Đất đai là nguồn lực phát triển đất nước, còn quyền sở hữu đất đai là hàng hóa đặc biệt.", "Đất đai là tài nguyên quốc gia, còn quyền định đoạt đất đai là hàng hóa đặc biệt."],
  dung: 1,
  viSao: "Đất đai là tài nguyên, nguồn lực. Cái được coi là hàng hóa đặc biệt là quyền sử dụng đất.",
  sai: {
    0: "Sách không nói giá trị đất đai là hàng hóa đặc biệt.",
    2: "Quyền sở hữu thuộc toàn dân, không phải hàng hóa.",
    3: "Quyền định đoạt cũng không phải cách sách viết."
  },
  nguon: [{ t: "sach", p: [189], m: "3.II.2.4", q: "quyền sử dụng đất là hàng hóa đặc biệt" }]
},
{
  id: "q261", bai: 18, canh: "b18c3", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 24 }], nhanDapAn: "dapAnLop",
  cau: "Từ thực tiễn lãnh đạo, Đại hội XII gắn việc nhìn thẳng vào sự thật và đánh giá đúng sự thật với yêu cầu nào khi hoạch định chính sách?",
  lc: ["Giữ ổn định các giải pháp đến hết nhiệm kỳ để thuận lợi cho việc tổng kết.", "Dự báo diễn biến mới để kịp thời điều chỉnh chủ trương, nhiệm vụ và giải pháp.", "Lấy kết quả của giai đoạn trước làm căn cứ chủ yếu để ấn định bước đi tiếp theo.", "Chờ diễn biến mới kết thúc rồi mới xem xét lại các nhiệm vụ đã đề ra."],
  dung: 1,
  viSao: "Thấy đúng sự thật rồi thì phải dự báo, để điều chỉnh kịp thời.",
  sai: {
    0: "Giữ nguyên tới hết nhiệm kỳ là trái với yêu cầu điều chỉnh.",
    2: "Chỉ dựa vào kết quả cũ thì không thấy được diễn biến mới.",
    3: "Đợi xong mới xem lại là không kịp thời."
  },
  nguon: [{ t: "sach", p: [191], m: "3.II.2.5", q: "nắm bắt, dự báo những diễn biến mới để kịp thời xác định, điều chỉnh một số chủ trương, nhiệm vụ, giải pháp cho phù hợp" }]
},
{
  id: "q262", bai: 18, canh: "b18c4", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 25 }], nhanDapAn: "dapAnLop",
  cau: "Khi tham gia các hiệp định thương mại tự do thế hệ mới, Trung ương khóa XII yêu cầu gắn hiệu quả hội nhập kinh tế quốc tế với nhiệm vụ nào trong nước?",
  lc: ["Giữ ổn định tỷ trọng xuất khẩu của từng khu vực kinh tế.", "Giữ vững ổn định chính trị - xã hội.", "Duy trì cơ cấu ngành hiện có trong các vùng sản xuất hàng hóa.", "Duy trì tỷ lệ sở hữu nhà nước trong các doanh nghiệp xuất khẩu."],
  dung: 1,
  viSao: "Hội nhập hiệu quả đi cùng giữ vững ổn định chính trị - xã hội.",
  sai: {
    0: "Không có yêu cầu giữ tỷ trọng xuất khẩu.",
    2: "Không có yêu cầu giữ nguyên cơ cấu ngành.",
    3: "Không nói tới tỷ lệ sở hữu nhà nước."
  },
  nguon: [{ t: "sach", p: [192], m: "3.II.2.5", q: "giữ vững ổn định chính trị - xã hội trong bối cảnh nước ta tham gia các hiệp định thương mại tự do thế hệ mới" }]
},
{
  id: "q263", bai: 18, canh: "b18c4", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 26 }], nhanDapAn: "dapAnLop",
  cau: "Trung ương khóa XII đặt yêu cầu nào đối với đội ngũ cán bộ, nhất là cán bộ cấp chiến lược?",
  lc: ["Đủ thâm niên, kinh nghiệm và bằng cấp tương ứng với chức vụ.", "Đủ chuyên môn, nghiệp vụ và thời gian luân chuyển qua cơ sở.", "Đủ phẩm chất, năng lực và uy tín, ngang tầm nhiệm vụ.", "Đủ năng lực quản lý, kinh nghiệm ngành và số nhiệm kỳ công tác."],
  dung: 2,
  viSao: "Ba yêu cầu: phẩm chất, năng lực và uy tín, ngang tầm nhiệm vụ.",
  sai: {
    0: "Thâm niên và bằng cấp không phải ba yêu cầu được nêu.",
    1: "Luân chuyển là cách rèn luyện, không phải yêu cầu được nêu ở đây.",
    3: "Số nhiệm kỳ không phải tiêu chí."
  },
  nguon: [{ t: "sach", p: [192], m: "3.II.2.5", q: "nhất là cấp chiến lược, đủ phẩm chất, năng lực và uy tín, ngang tầm nhiệm vụ" }]
},
{
  id: "q264", bai: 18, canh: "b18c6", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 27 }], nhanDapAn: "dapAnLop",
  cau: "Trong nhiệm vụ bảo đảm tiến bộ và công bằng xã hội giai đoạn 2021 - 2025, Đại hội XIII gắn an ninh xã hội và an ninh con người với mục tiêu nào?",
  lc: ["Nâng cao chỉ số năng lực cạnh tranh của nền kinh tế.", "Nâng cao chỉ số hiệu quả quản trị của chính quyền địa phương.", "Nâng cao chỉ số sẵn sàng ứng dụng công nghệ của doanh nghiệp.", "Nâng cao chỉ số hạnh phúc của con người Việt Nam."],
  dung: 3,
  viSao: "An ninh xã hội, an ninh con người gắn với chỉ số hạnh phúc của con người Việt Nam.",
  sai: {
    0: "Năng lực cạnh tranh là chỉ số của nền kinh tế.",
    1: "Đây là chỉ số về chính quyền địa phương.",
    2: "Đây là chỉ số về doanh nghiệp."
  },
  nguon: [{ t: "sach", p: [194], m: "3.II.2.6", q: "bảo đảm an ninh xã hội, an ninh con người, thực hiện tiến bộ và công bằng xã hội" }]
},
{
  id: "q265", bai: 18, canh: "b18c6", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 28 }], nhanDapAn: "dapAnLop",
  cau: "Khi đánh giá kết quả thực hiện Nghị quyết 18-NQ/TW về đất đai của Trung ương khóa XIII, một địa phương chỉ thống kê số văn bản đã sửa đổi. Cần bổ sung nội dung nào để đánh giá sát mục tiêu của nghị quyết?",
  lc: ["Mức tăng nguồn thu ngân sách từ đất và tỷ trọng của khoản thu này trong tổng thu địa phương.", "Mức tăng diện tích đất được đưa vào khai thác và số dự án được giao đất trong kỳ.", "Mức tăng số giao dịch quyền sử dụng đất và tổng giá trị giao dịch trên địa bàn.", "Mức cải thiện về hiệu lực, hiệu quả quản lý và sử dụng đất sau khi chính sách được sửa đổi."],
  dung: 3,
  viSao: "Mục tiêu của nghị quyết là hiệu lực, hiệu quả quản lý và sử dụng đất, nên phải đo cái đó.",
  sai: {
    0: "Thu ngân sách từ đất không phải mục tiêu nghị quyết nêu.",
    1: "Giao nhiều đất chưa chắc là dùng hiệu quả.",
    2: "Nhiều giao dịch không có nghĩa là quản lý tốt."
  },
  nguon: [{ t: "sach", p: [196], m: "3.II.2.6", q: "nâng cao hiệu lực, hiệu quả quản lý và sử dụng đất" }]
},
{
  id: "q266", bai: 18, canh: "b18c1", nhan: ["decuong"], goc: [{ t: "decuong", cau: 77 }], nhanDapAn: "dapAnAI",
  cau: "Đại hội XI (1/2011) bổ sung, phát triển văn kiện nào từng được thông qua tại Đại hội VII?",
  lc: ["Chiến lược ổn định và phát triển kinh tế - xã hội đến năm 2000.", "Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên chủ nghĩa xã hội.", "Chiến lược phát triển kinh tế - xã hội thời kỳ 2001 - 2010.", "Báo cáo chính trị về đường lối đổi mới trong thời kỳ 1986 - 1990."],
  dung: 1,
  viSao: "Cương lĩnh thông qua tại Đại hội VII (1991) được bổ sung, phát triển tại Đại hội XI (2011).",
  sai: {
    0: "Cũng ra tại Đại hội VII, nhưng đó là chiến lược đến năm 2000.",
    2: "Chiến lược này thuộc giai đoạn sau, không phải của Đại hội VII.",
    3: "Đường lối 1986 - 1990 gắn với Đại hội VI."
  },
  nguon: [{ t: "sach", p: [187, 188], m: "3.II.2.4" }, { t: "sach", p: [173, 174], m: "3.II.1.2" }]
},
{
  id: "q267", bai: 18, canh: "b18c2", nhan: ["decuong"], goc: [{ t: "decuong", cau: 87 }], nhanDapAn: "dapAnAI",
  cau: "Một địa phương đạt tốc độ tăng trưởng kinh tế cao nhưng chênh lệch mức sống giữa các nhóm dân cư ngày càng lớn. Vận dụng bài học của Đại hội XI (2011), giải pháp nào phù hợp nhất?",
  lc: ["Ưu tiên tăng trưởng kinh tế để tạo nguồn lực, sau đó tập trung thu hẹp chênh lệch mức sống.", "Tăng cường chính sách hỗ trợ xã hội, lấy giảm chênh lệch thu nhập làm mục tiêu phát triển chủ yếu.", "Gắn tăng trưởng kinh tế với thực hiện tiến bộ, công bằng xã hội trong quá trình phát triển.", "Đẩy mạnh tạo việc làm và nâng cao thu nhập, lấy tốc độ tăng trưởng làm căn cứ đánh giá công bằng xã hội."],
  dung: 2,
  viSao: "Gắn tăng trưởng với tiến bộ và công bằng xã hội ngay trong quá trình phát triển.",
  sai: {
    0: "Giàu trước, công bằng sau là trái với bài học của Đại hội XI.",
    1: "Nghiêng hẳn về một phía, bỏ nhẹ tăng trưởng.",
    3: "Tốc độ tăng trưởng không đo được công bằng."
  },
  nguon: [{ t: "sach", p: [189], m: "3.II.2.4", q: "phải coi trọng việc kết hợp chặt chẽ giữa tăng trưởng kinh tế với thực hiện tiến bộ và công bằng xã hội" }]
},
{
  id: "q268", bai: 18, canh: "b18c3", nhan: ["decuong"], goc: [{ t: "decuong", cau: 73 }], nhanDapAn: "dapAnAI",
  cau: "Đại hội XII (2016) nhấn mạnh định hướng nào về tiếp tục đổi mới?",
  lc: ["Ưu tiên công nghiệp nặng hơn các mục tiêu phát triển khác.", "Tập trung cải cách các thành phần kinh tế.", "Đổi mới toàn diện, đồng bộ, phát triển đất nước nhanh và bền vững.", "Tập trung hội nhập thương mại trước các nhiệm vụ trong nước."],
  dung: 2,
  viSao: "Đổi mới toàn diện, đồng bộ để phát triển nhanh và bền vững.",
  sai: {
    0: "Ưu tiên công nghiệp nặng là cách nói của thời kỳ trước đổi mới.",
    1: "Chỉ riêng kinh tế thì chưa phải toàn diện.",
    3: "Hội nhập không được đặt trước các nhiệm vụ trong nước."
  },
  nguon: [{ t: "sach", p: [191], m: "3.II.2.5", q: "đẩy mạnh toàn diện, đồng bộ công cuộc đổi mới" }]
},
{
  id: "q269", bai: 18, canh: "b18c3", nhan: ["decuong"], goc: [{ t: "decuong", cau: 85 }], nhanDapAn: "dapAnAI",
  cau: "Vì sao Đảng xác định phải gắn kết chặt chẽ công tác xây dựng, chỉnh đốn Đảng với nhiệm vụ phát triển kinh tế – xã hội trong thời kỳ đổi mới?",
  lc: ["Vì xây dựng Đảng chủ yếu nhằm kiện toàn tổ chức và đội ngũ cán bộ, tạo điều kiện nâng cao hiệu lực quản lý kinh tế của Nhà nước.", "Vì nâng cao năng lực lãnh đạo và sức chiến đấu của Đảng là điều kiện quan trọng để tổ chức thực hiện hiệu quả đường lối đổi mới.", "Vì phát triển kinh tế - xã hội là nhiệm vụ trung tâm, tạo cơ sở để từng bước đổi mới tổ chức và phương thức lãnh đạo của Đảng.", "Vì công tác xây dựng Đảng cần tập trung vào đổi mới phương thức lãnh đạo, lấy kết quả phát triển kinh tế làm thước đo chủ yếu."],
  dung: 1,
  viSao: "Đảng đủ năng lực lãnh đạo và sức chiến đấu thì đường lối đổi mới mới được thực hiện hiệu quả.",
  sai: {
    0: "Chỉ nói về bộ máy và quản lý, bỏ qua năng lực lãnh đạo.",
    2: "Vế đầu đúng, nhưng không trả lời vì sao phải gắn với xây dựng Đảng.",
    3: "Không lấy kết quả kinh tế làm thước đo chủ yếu của xây dựng Đảng."
  },
  ghiChu: "Sách không trả lời nguyên văn. AI suy ra từ kinh nghiệm thứ nhất và thứ ba của Đại hội XII.",
  nguon: [{ t: "sach", p: [191], m: "3.II.2.5", q: "phải hết sức chú trọng công tác xây dựng Đảng trong sạch, vững mạnh, nâng cao năng lực lãnh đạo và sức chiến đấu của Đảng" }]
},
{
  id: "q270", bai: 18, canh: "b18c7", nhan: ["decuong"], goc: [{ t: "decuong", cau: 70 }], nhanDapAn: "dapAnAI",
  cau: "Khi tổng kết công cuộc đổi mới ở Việt Nam giai đoạn 1986–2023, một báo cáo cho rằng những hạn chế chủ yếu do tác động bất lợi từ tình hình thế giới. Cách đánh giá nào phù hợp nhất?",
  lc: ["Xem xét những khó khăn trong nước và quốc tế, trong đó nguyên nhân khách quan giữ vai trò chủ yếu.", "Phân tích những hạn chế trong tổ chức thực hiện, đồng thời coi biến động quốc tế là nguyên nhân quyết định.", "Đánh giá những bất cập về cơ chế quản lý, trong đó khó khăn kinh tế là nguyên nhân chủ yếu.", "Xem xét cả nguyên nhân khách quan và chủ quan, trong đó nguyên nhân chủ quan giữ vai trò chủ yếu."],
  dung: 3,
  viSao: "Có cả khách quan và chủ quan, nhưng chủ quan là chủ yếu.",
  sai: {
    0: "Nêu đủ hai loại nhưng chọn nhầm loại chủ yếu.",
    1: "Biến động quốc tế chỉ là một phần của nguyên nhân khách quan.",
    2: "Khó khăn kinh tế không được nêu là nguyên nhân chủ yếu."
  },
  nguon: [{ t: "sach", p: [199], m: "3.II.3.3", q: "có cả nguyên nhân khách quan và nguyên nhân chủ quan, trong đó nguyên nhân chủ quan là chủ yếu" }]
},
{
  id: "q271", bai: 18, canh: "b18c1", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [204], cau: 16 }], nhanDapAn: "dapAnAI",
  cau: "Trong Cương lĩnh năm 2011, Đảng ta đã xác định mấy đặc trưng cơ bản của chủ nghĩa xã hội ở Việt Nam?",
  lc: ["4 đặc trưng", "6 đặc trưng", "7 đặc trưng", "8 đặc trưng"],
  dung: 3,
  viSao: "Sáu đặc trưng của năm 1991, cộng thêm hai đặc trưng bổ sung, là tám.",
  sai: {
    0: "Không có con số này.",
    1: "Sáu là của Cương lĩnh năm 1991.",
    2: "Bảy là số phương hướng trong Cương lĩnh năm 1991."
  },
  nguon: [{ t: "sach", p: [188], m: "3.II.2.4", q: "Cương lĩnh năm 2011 bổ sung thêm 2 đặc trưng bao trùm, tổng quát so với Cương lĩnh năm 1991" }, { t: "sach", p: [173, 174], m: "3.II.1.2" }]
},
{
  id: "q272", bai: 18, canh: "b18c2", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [210], cau: 40 }], nhanDapAn: "dapAnAI",
  cau: "Chiến lược phát triển kinh tế - xã hội 2011-2020 xác định mấy đột phá chiến lược?",
  lc: ["1", "2", "3", "4"],
  dung: 2,
  viSao: "Chiến lược 2011 - 2020 xác định ba đột phá chiến lược.",
  sai: {
    0: "Sách ghi ba.",
    1: "Sách ghi ba.",
    3: "Sách ghi ba. Đừng lẫn với số nghị quyết hay số nguy cơ."
  },
  nguon: [{ t: "sach", p: [188], m: "3.II.2.4", q: "Chiến lược phát triển kinh tế xã hội 2011-2020 cũng xác định ba đột phá chiến lược" }]
},
{
  id: "q273", bai: 18, canh: "b18c5", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [206], cau: 24 }], nhanDapAn: "dapAnAI",
  cau: "Đại hội lần thứ XIII (2021) của Đảng đã xác định mục tiêu đến năm 2030, Việt Nam:",
  lc: ["Là nước đang phát triển, có công nghiệp hiện đại, thu nhập trung bình cao", "Trở thành nước phát triển, thu nhập cao", "Là nước phát triển, công nghiệp hiện đại, thu nhập trung bình cao", "Là nước đang phát triển, công nghiệp hiện đại, thu nhập cao"],
  dung: 0,
  viSao: "Nhớ cặp: đến năm 2030 là đang phát triển, công nghiệp hiện đại, thu nhập trung bình cao.",
  sai: {
    1: "Đây là mục tiêu của năm 2045.",
    2: "Sai ở “nước phát triển”. Tới 2030 vẫn là đang phát triển.",
    3: "Sai ở “thu nhập cao”. Tới 2030 là trung bình cao."
  },
  nguon: [{ t: "sach", p: [194], m: "3.II.2.6", q: "Là nước đang phát triển, có công nghiệp hiện đại, thu nhập trung bình cao." }]
},
{
  id: "q274", bai: 18, canh: "b18c5", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [207], cau: 28 }], nhanDapAn: "dapAnAI",
  cau: "Đại hội lần thứ XIII của Đảng (1/2021) xác định mục tiêu cụ thể phát triển đất nước đến năm 2025, kỷ niệm 50 năm giải phóng miền Nam, thống nhất đất nước là gì?",
  lc: ["Là nước đang phát triển, có công nghiệp theo hướng hiện đại, vượt qua mức thu nhập trung bình thấp", "Là nước đang phát triển, có công nghiệp hiện đại, thu nhập trung bình cao", "Trở thành nước phát triển, thu nhập cao", "Là nước đang phát triển, có công nghiệp hiện đại"],
  dung: 0,
  viSao: "Đến năm 2025: công nghiệp theo hướng hiện đại, vượt qua mức thu nhập trung bình thấp.",
  sai: {
    1: "Đây là mục tiêu của năm 2030.",
    2: "Đây là mục tiêu của năm 2045.",
    3: "Thiếu phần thu nhập, và lẫn với mục tiêu năm 2030."
  },
  nguon: [{ t: "sach", p: [193, 194], m: "3.II.2.6" }]
},
{
  id: "q275", bai: 18, canh: "b18c4", nhan: ["ai"], goc: [], nhanDapAn: "dapAnAI",
  cau: "Hội nghị Trung ương 5 khóa XII (5/2017) xác định kinh tế tư nhân giữ vai trò nào?",
  lc: ["Một động lực quan trọng nhất của nền kinh tế quốc gia", "Thành phần giữ vai trò chủ đạo của nền kinh tế", "Một động lực quan trọng của nền kinh tế", "Bộ phận cấu thành quan trọng của nền kinh tế"],
  dung: 2,
  viSao: "Năm 2017 viết là một động lực quan trọng. Chữ “nhất” tới Nghị quyết 68 (2025) mới có.",
  sai: {
    0: "Đây là cách viết của năm 2025.",
    1: "Kinh tế nhà nước mới giữ vai trò chủ đạo.",
    3: "Đây là cách viết của tháng 3/2002."
  },
  nguon: [{ t: "sach", p: [192], m: "3.II.2.5", q: "Phát triển kinh tế tư nhân trở thành một động lực quan trọng của nền kinh tế thị trường định hướng xã hội chủ nghĩa." }, { t: "sach", p: [182], m: "3.II.2.2" }, { t: "sach", p: [178], m: "3.II.2.1" }, { t: "gt2026", p: [3] }]
},
{
  id: "q276", bai: 18, canh: "b18c6", nhan: ["ai"], goc: [], nhanDapAn: "dapAnAI",
  cau: "Nghị quyết nào của Trung ương khóa XIII bàn về xây dựng và hoàn thiện Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam?",
  lc: ["Nghị quyết số 18-NQ/TW", "Nghị quyết số 19-NQ/TW", "Nghị quyết số 29-NQ/TW", "Nghị quyết số 27-NQ/TW"],
  dung: 3,
  viSao: "Nghị quyết 27 về Nhà nước pháp quyền, ra ngày 9/11/2022, sau Hội nghị Trung ương 6.",
  sai: {
    0: "Nghị quyết 18 về quản lý và sử dụng đất.",
    1: "Nghị quyết 19 về nông nghiệp, nông dân, nông thôn.",
    2: "Nghị quyết 29 về đẩy mạnh công nghiệp hóa, hiện đại hóa."
  },
  nguon: [{ t: "sach", p: [195, 196], m: "3.II.2.6" }]
},
{
  id: "q277", bai: 19, canh: "b19c2", nhan: ["lop"], goc: [{ t: "lop", lan: "V", bo: 2, cau: 29 }], nhanDapAn: "dapAnLop",
  cau: "Khi tổng kết chính sách nhà ở tại Đại hội XIV, biện pháp nào được nêu cùng với việc thực hiện đề án đầu tư xây dựng một triệu căn hộ nhà ở xã hội?",
  lc: ["Lập quỹ bảo hiểm xã hội cho người thuê nhà.", "Lập quỹ trợ giúp thường xuyên cho hộ mua nhà.", "Lập Quỹ nhà ở quốc gia.", "Lập quỹ giảm nghèo đa chiều tại các khu nhà ở."],
  dung: 2,
  viSao: "Văn kiện nêu liền nhau: đề án 1 triệu căn hộ nhà ở xã hội, và lập Quỹ nhà ở quốc gia.",
  sai: {
    0: "Không có quỹ bảo hiểm cho người thuê nhà.",
    1: "Trợ giúp xã hội thường xuyên có được nhắc, nhưng không phải quỹ cho người mua nhà.",
    3: "Giảm nghèo đa chiều là chỉ tiêu khác, không phải quỹ nhà ở."
  },
  nguon: [{ t: "gt2026", p: [6], q: "Thực hiện đề án đầu tư xây dựng 1 triệu căn hộ nhà ở xã hội; lập Quỹ nhà ở quốc gia." }]
},
{
  id: "q278", bai: 19, canh: "b19c4", nhan: ["giaotrinh"], goc: [{ t: "sach", p: [211], cau: 48 }], nhanDapAn: "dapAnAI",
  cau: "Đảng đã rút ra được mấy bài học kinh nghiệm từ quá trình Đảng lãnh đạo cả nước quá độ lên chủ nghĩa xã hội và tiến hành công cuộc đổi mới (từ năm 1986 đến nay)?",
  lc: ["3", "4", "5", "6"],
  dung: 2,
  viSao: "Cả sách 2025 và bản cập nhật 2026 đều nêu năm bài học.",
  sai: {
    0: "Ít hơn số bài học sách nêu.",
    1: "Bốn là số bài học của Đại hội VI (1986).",
    3: "Sáu là số bài học qua 10 năm đổi mới của Đại hội VIII (1996)."
  },
  ghiChu: "Số bài học giống nhau, nhưng nội dung và thứ tự của hai bản khác nhau. Web dùng bản 2026.",
  nguon: [{ t: "sach", p: [199, 200], m: "3.II.3.4" }, { t: "gt2026", p: [14, 15, 16, 17] }, { t: "sach", p: [170], m: "3.II.1.1" }, { t: "sach", p: [178], m: "3.II.2.1" }]
},
{
  id: "q279", bai: 19, canh: "b19c1", nhan: ["ai"], goc: [], nhanDapAn: "dapAnAI",
  cau: "Điểm mới của Đại hội XIV (1/2026) là gì?",
  lc: ["Khởi xướng đường lối đổi mới toàn diện đất nước", "Đặc biệt coi trọng hành động để hiện thực hóa đường lối", "Thông qua một cương lĩnh mới thay thế Cương lĩnh năm 2011", "Lần đầu xác định mô hình kinh tế thị trường định hướng xã hội chủ nghĩa"],
  dung: 1,
  viSao: "Đại hội đặc biệt coi trọng hành động, và đề ra hẳn một Chương trình hành động.",
  sai: {
    0: "Khởi xướng đổi mới là Đại hội VI (1986).",
    2: "Đại hội XIV không thông qua cương lĩnh mới, mà quyết định sẽ tổng kết 40 năm thực hiện Cương lĩnh.",
    3: "Mô hình này được xác định từ Đại hội IX (2001)."
  },
  nguon: [{ t: "gt2026", p: [13], q: "Điểm mới của Đại hội XIV của Đảng Cộng sản Việt Nam là đặc biệt coi trọng hành động" }, { t: "sach", p: [170], m: "3.II.1.1" }, { t: "sach", p: [181], m: "3.II.2.2" }]
},
{
  id: "q280", bai: 19, canh: "b19c3", nhan: ["ai"], goc: [], nhanDapAn: "dapAnAI",
  cau: "Nghị quyết nào khẳng định kinh tế tư nhân là một động lực quan trọng nhất của nền kinh tế quốc gia?",
  lc: ["Nghị quyết số 68-NQ/TW (4/5/2025)", "Nghị quyết số 57-NQ/TW (22/12/2024)", "Nghị quyết số 71-NQ/TW (22/8/2025)", "Nghị quyết số 72-NQ/TW (9/9/2025)"],
  dung: 0,
  viSao: "Năm 2025, Nghị quyết 68 nâng câu chữ lên thành “quan trọng nhất”.",
  sai: {
    1: "Nghị quyết 57 về khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số.",
    2: "Nghị quyết 71 về giáo dục và đào tạo.",
    3: "Nghị quyết 72 về chăm sóc sức khỏe nhân dân."
  },
  nguon: [{ t: "gt2026", p: [3], q: "khẳng định kinh tế tư nhân là một động lực quan trọng nhất của nền kinh tế quốc gia" }, { t: "gt2026", p: [5, 6] }]
},
{
  id: "q281", bai: 19, canh: "b19c2", nhan: ["ai"], goc: [], nhanDapAn: "dapAnAI",
  cau: "Trong giai đoạn 2021 - 2025, kinh tế Việt Nam tăng trưởng bình quân khoảng bao nhiêu?",
  lc: ["Khoảng 8,02%/năm", "Từ 10%/năm trở lên", "Khoảng 4,2%/năm", "Khoảng 6,2%/năm"],
  dung: 3,
  viSao: "Bình quân khoảng 6,2%/năm. Riêng năm 2025 đạt 8,02%.",
  sai: {
    0: "Đây là mức của riêng năm 2025.",
    1: "Đây là chỉ tiêu cho giai đoạn 2026 - 2030.",
    2: "Đây là tỷ lệ hộ nghèo đa chiều năm 2022."
  },
  nguon: [{ t: "gt2026", p: [2], q: "tăng trưởng kinh tế của Việt Nam đạt bình quân khoảng 6,2%/năm" }, { t: "gt2026", p: [3, 6, 12] }]
},
{
  id: "q282", bai: 19, canh: "b19c4", nhan: ["ai"], goc: [], nhanDapAn: "dapAnAI",
  cau: "Theo bài học “dân là gốc” của Đại hội XIV, sự phát triển còn được đo bằng điều gì, ngoài tốc độ tăng trưởng?",
  lc: ["Riêng tốc độ tăng trưởng đã đủ để đánh giá sự phát triển của đất nước", "Chất lượng sống, sự hài lòng và hạnh phúc của người dân", "Số lượng nghị quyết, chương trình hành động được ban hành trong nhiệm kỳ", "Quy mô của nền kinh tế so với các nước trong khu vực và thế giới"],
  dung: 1,
  viSao: "Phát triển đo cả bằng chất lượng sống, sự hài lòng và hạnh phúc của người dân.",
  sai: {
    0: "Văn kiện viết rõ: không chỉ đo bằng tốc độ tăng trưởng.",
    2: "Số nghị quyết ban hành không phải thước đo được nêu.",
    3: "Quy mô kinh tế là một con số quan trọng, nhưng không phải thước đo của bài học này."
  },
  nguon: [{ t: "gt2026", p: [16], q: "Phát triển không chỉ được đo bằng tốc độ tăng trưởng mà còn bằng chất lượng sống, sự hài lòng và hạnh phúc của người dân." }]
},
{
  id: "q283", bai: 19, canh: "b19c5", nhan: ["ai"], goc: [], nhanDapAn: "dapAnAI",
  cau: "Đại hội XIV đặt chỉ tiêu tăng trưởng GDP bình quân giai đoạn 2026 - 2030 là bao nhiêu?",
  lc: ["Khoảng 6,2%/năm", "Khoảng 7%/năm", "Từ 10%/năm trở lên", "Khoảng 8,02%/năm, bằng năm 2025"],
  dung: 2,
  viSao: "Chỉ tiêu là từ 10%/năm trở lên, cao hơn mức khoảng 6,2%/năm của giai đoạn trước.",
  sai: {
    0: "Đây là mức đã đạt của giai đoạn 2021 - 2025.",
    1: "Đây là mức tăng GDP bình quân của giai đoạn 2005 - 2010.",
    3: "Đây là mức tăng của riêng năm 2025."
  },
  nguon: [{ t: "gt2026", p: [12], q: "bình quân giai đoạn 2026 - 2030 từ 10%/năm trở lên" }, { t: "gt2026", p: [2, 3] }, { t: "sach", p: [185], m: "3.II.2.3" }]
},
{
  id: "q284", bai: 19, canh: "b19c5", nhan: ["ai"], goc: [], nhanDapAn: "dapAnAI",
  cau: "Tầm nhìn đến năm 2045 được Đại hội XIV tiếp tục khẳng định là gì?",
  lc: ["Trở thành nước phát triển, thu nhập cao", "Trở thành nước đang phát triển có công nghiệp hiện đại", "Vượt qua mức thu nhập trung bình thấp", "Ra khỏi tình trạng kém phát triển"],
  dung: 0,
  viSao: "Đến năm 2045: nước phát triển, thu nhập cao. Còn năm 2030 là thu nhập trung bình cao.",
  sai: {
    1: "Đây là mục tiêu của năm 2030.",
    2: "Đây là mục tiêu của năm 2025, do Đại hội XIII đặt ra.",
    3: "Nước ta đã đạt điều này từ năm 2008."
  },
  nguon: [{ t: "gt2026", p: [13], q: "hiện thực hóa tầm nhìn đến năm 2045 trở thành nước phát triển, thu nhập cao" }, { t: "sach", p: [193, 194], m: "3.II.2.6" }, { t: "sach", p: [197], m: "3.II.3.1" }]
}
];
