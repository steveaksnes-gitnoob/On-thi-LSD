// Hình chạy từng bước cho mỗi cảnh, xen câu "đoán trước rồi xem".
// vat:  { mã: { x, y: vị trí tính theo %, w: bề ngang %, t: chữ chính, s: chữ phụ, mau: cam | xanh | mo } }
// day:  các mũi tên [mã, từ vật, tới vật], thêm "hai" nếu là mũi tên hai đầu
// buoc: { chu, hien: [hiện thêm], an: [ẩn đi], doi: { mã: {thay đổi} } }
//       hoặc câu đoán { hoi, lc, dung, mo }: trả lời xong mới hiện "hien"
// Nội dung lấy từ các trang đã dẫn ở cảnh cùng mã trong bai-hoc.js.
window.LSD = window.LSD || {};

LSD.canhDong = {
b2c1: {
  vat: {
    dq: { x: 25, y: 22, w: 42, t: "Chủ nghĩa đế quốc", mau: "xanh" },
    td: { x: 25, y: 76, w: 42, t: "Thuộc địa", s: "châu Á, châu Phi, Mỹ Latinh" },
    ng: { x: 75, y: 22, w: 42, t: "1917", s: "Cách mạng Tháng Mười Nga", mau: "cam" },
    qt: { x: 75, y: 76, w: 42, t: "3/1919", s: "Quốc tế Cộng sản", mau: "cam" }
  },
  day: [["d1", "dq", "td"], ["d2", "ng", "qt"], ["d3", "qt", "td"]],
  buoc: [
    { chu: "Nửa sau thế kỷ XIX, chủ nghĩa tư bản chuyển sang giai đoạn đế quốc.", hien: ["dq"] },
    { chu: "Các nước đế quốc đi xâm lược, biến nhiều nước nhỏ thành thuộc địa.", hien: ["td", "d1"] },
    { chu: "Năm 1917, Cách mạng Tháng Mười Nga nổ ra và thành công.", hien: ["ng"] },
    { hoi: "Chuyện ở nước Nga ảnh hưởng gì tới các nước thuộc địa?", lc: ["Không liên quan, vì nước Nga ở xa", "Chỉ ra con đường giải phóng dân tộc", "Khiến các nước đế quốc tự rút quân"], dung: 1, mo: "Cuộc cách mạng này thức tỉnh, cổ vũ ý chí đấu tranh và chỉ ra con đường đi tới thắng lợi." },
    { chu: "Tháng 3/1919, Quốc tế Cộng sản ra đời, giúp đỡ phong trào giải phóng dân tộc.", hien: ["qt", "d2", "d3"] }
  ]
},
b2c2: {
  vat: {
    dn: { x: 50, y: 50, w: 46, t: "1/9/1858", s: "Đà Nẵng", mau: "cam" },
    pt: { x: 26, y: 72, w: 44, t: "6/6/1884", s: "Hiệp ước Patơnốt", mau: "cam" },
    bk: { x: 76, y: 18, w: 36, t: "Bắc Kỳ", mau: "xanh" },
    tk: { x: 76, y: 50, w: 36, t: "Trung Kỳ", mau: "xanh" },
    nk: { x: 76, y: 82, w: 36, t: "Nam Kỳ", mau: "xanh" },
    kt: { x: 26, y: 28, w: 44, t: "Kinh tế", s: "cướp đất lập đồn điền, thuế nặng" },
    vh: { x: 26, y: 72, w: 44, t: "Văn hóa", s: "ngu dân, đầu độc" }
  },
  buoc: [
    { chu: "Ngày 1/9/1858, Pháp nổ súng tấn công Đà Nẵng.", hien: ["dn"] },
    { chu: "Ngày 6/6/1884, Hiệp ước Patơnốt được ký. Nhà nước phong kiến độc lập sụp đổ.", hien: ["pt"], doi: { dn: { x: 26, y: 28, mau: "" } } },
    { hoi: "Pháp chia nước ta thành ba xứ, mỗi xứ một chế độ cai trị riêng. Để làm gì?", lc: ["Cho mỗi xứ được tự trị", "Phá vỡ khối đoàn kết dân tộc", "Thống nhất việc quản lý"], dung: 1, mo: "Chia ra để người Việt khó đoàn kết chống lại. Đây là thủ đoạn về chính trị.", hien: ["bk", "tk", "nk"] },
    { chu: "Về kinh tế, nước ta lệ thuộc tư bản Pháp. Về văn hóa, Pháp “ngu dân về giáo dục, đầu độc về văn hóa”.", an: ["dn", "pt"], hien: ["kt", "vh"] }
  ]
},
b2c3: {
  vat: {
    nd: { x: 18, y: 15, w: 31, t: "Nông dân", s: "hơn 90%" },
    cn: { x: 51, y: 15, w: 31, t: "Công nhân", s: "ra đời 1897-1914" },
    ts: { x: 83, y: 15, w: 30, t: "Tư sản", s: "1919-1929" },
    tt: { x: 72, y: 47, w: 34, t: "Tiểu tư sản" },
    dc: { x: 20, y: 47, w: 34, t: "Địa chủ" },
    vn: { x: 24, y: 80, w: 40, t: "Dân tộc Việt Nam", mau: "xanh" },
    ph: { x: 76, y: 80, w: 40, t: "Thực dân Pháp", mau: "mo" }
  },
  day: [["d1", "nd", "dc", "hai"], ["d2", "vn", "ph", "hai"]],
  buoc: [
    { chu: "Dưới ách cai trị của Pháp, xã hội Việt Nam có năm giai tầng.", hien: ["nd", "cn", "ts", "tt", "dc"] },
    { chu: "Nông dân đông nhất, bị bóc lột nặng nề nhất. Họ mâu thuẫn với địa chủ phong kiến.", hien: ["d1"], doi: { cn: { mau: "mo" }, ts: { mau: "mo" }, tt: { mau: "mo" } } },
    { chu: "Cùng lúc, cả dân tộc mâu thuẫn với thực dân Pháp xâm lược.", hien: ["vn", "ph", "d2"] },
    { hoi: "Trong hai mâu thuẫn cơ bản này, mâu thuẫn nào chủ yếu nhất?", lc: ["Nông dân với địa chủ phong kiến", "Dân tộc Việt Nam với thực dân Pháp"], dung: 1, mo: "Vì vậy chống đế quốc, giải phóng dân tộc là nhiệm vụ hàng đầu.", doi: { vn: { mau: "cam" }, nd: { mau: "mo" }, dc: { mau: "mo" } } }
  ]
},
b2c4: {
  vat: {
    cv: { x: 26, y: 14, w: 44, t: "Cần Vương", s: "1885-1896" },
    yt: { x: 74, y: 14, w: 44, t: "Yên Thế", s: "1884-1913" },
    bc: { x: 26, y: 40, w: 44, t: "Phan Bội Châu" },
    ct: { x: 74, y: 40, w: 44, t: "Phan Chu Trinh" },
    qd: { x: 50, y: 62, w: 62, t: "Việt Nam Quốc dân đảng" },
    kh: { x: 50, y: 88, w: 88, t: "Khủng hoảng đường lối", s: "và giai cấp lãnh đạo", mau: "cam" }
  },
  buoc: [
    { chu: "Cuối thế kỷ XIX, Cần Vương và nông dân Yên Thế đứng lên chống Pháp.", hien: ["cv", "yt"] },
    { chu: "Sau đó là phong trào của Phan Bội Châu, Phan Chu Trinh, rồi Việt Nam Quốc dân đảng.", hien: ["bc", "ct", "qd"] },
    { hoi: "Phong trào nào cũng hướng tới độc lập. Vì sao đều thất bại?", lc: ["Vì nhân dân không yêu nước", "Vì hạn chế về đường lối, lãnh đạo, tổ chức", "Vì Pháp đã nhượng bộ"], dung: 1, mo: "Sách nêu hạn chế về giai cấp, đường lối, lãnh đạo, tổ chức, tập hợp lực lượng và phương pháp đấu tranh.", doi: { cv: { mau: "mo" }, yt: { mau: "mo" }, bc: { mau: "mo" }, ct: { mau: "mo" }, qd: { mau: "mo" } } },
    { chu: "Cách mạng rơi vào khủng hoảng sâu sắc. Cần một con đường cứu nước mới.", hien: ["kh"] }
  ]
},
b3c1: {
  vat: {
    vn: { x: 22, y: 62, w: 34, t: "Việt Nam", mau: "xanh" },
    ng: { x: 22, y: 34, w: 38, t: "Nguyễn Tất Thành", s: "1911", mau: "cam" },
    ph: { x: 74, y: 16, w: 34, t: "Pháp", mau: "xanh" },
    ys: { x: 70, y: 80, w: 50, t: "Yêu sách của nhân dân An Nam", s: "Hội nghị Versailles, 6/1919" }
  },
  day: [["d1", "vn", "ph"]],
  buoc: [
    { chu: "Các con đường cứu nước cũ đều bế tắc.", hien: ["vn"] },
    { chu: "Năm 1911, Nguyễn Tất Thành ra đi tìm đường cứu nước.", hien: ["ng"] },
    { chu: "Năm 1919, tại Pháp, Người tham gia Đảng Xã hội Pháp, chính đảng tiến bộ nhất ở nước này lúc đó.", hien: ["ph", "d1"], doi: { ng: { x: 74, y: 44, s: "1919" } } },
    { chu: "Tháng 6/1919, với tên Nguyễn Ái Quốc, Người gửi bản Yêu sách tới Hội nghị Versailles.", hien: ["ys"], doi: { ng: { t: "Nguyễn Ái Quốc" } } }
  ]
},
b3c2: {
  vat: {
    yn: { x: 24, y: 18, w: 40, t: "Chủ nghĩa yêu nước" },
    lc: { x: 50, y: 50, w: 52, t: "Luận cương của Lênin", s: "7/1920", mau: "cam" },
    ml: { x: 76, y: 18, w: 40, t: "Chủ nghĩa Mác - Lênin", mau: "xanh" },
    qt: { x: 26, y: 84, w: 42, t: "Quốc tế III", s: "12/1920" },
    ps: { x: 74, y: 84, w: 44, t: "Đảng Cộng sản Pháp", s: "tham gia sáng lập" }
  },
  day: [["d1", "yn", "lc"], ["d2", "lc", "ml"]],
  buoc: [
    { chu: "Tháng 7/1920, Nguyễn Ái Quốc đọc Luận cương của Lênin về vấn đề dân tộc và thuộc địa.", hien: ["lc"] },
    { hoi: "Người tìm thấy điều gì trong đó?", lc: ["Cách xin Pháp cải cách", "Con đường giải phóng dân tộc", "Cách khôi phục chế độ phong kiến"], dung: 1, mo: "Sách gọi đó là lời giải đáp về con đường giải phóng dân tộc." },
    { chu: "Từ chủ nghĩa yêu nước, Người đến với chủ nghĩa Mác - Lênin.", hien: ["yn", "ml", "d1", "d2"] },
    { chu: "Tháng 12/1920, Người tán thành gia nhập Quốc tế III, rồi tham gia sáng lập Đảng Cộng sản Pháp.", hien: ["qt", "ps"] }
  ]
},
b3c3: {
  vat: {
    tt: { x: 26, y: 13, w: 42, t: "Tư tưởng", mau: "xanh" },
    ct: { x: 74, y: 13, w: 42, t: "Chính trị", mau: "xanh" },
    lh: { x: 26, y: 43, w: 44, t: "Hội Liên hiệp thuộc địa", s: "giữa năm 1921" },
    pa: { x: 26, y: 78, w: 44, t: "Báo Le Paria", s: "Người cùng khổ" },
    lx: { x: 74, y: 43, w: 44, t: "Liên Xô", s: "30/6/1923" },
    dl: { x: 74, y: 78, w: 44, t: "Giải phóng dân tộc, giải phóng giai cấp", mau: "cam" }
  },
  buoc: [
    { chu: "Có con đường rồi, việc tiếp theo là chuẩn bị. Trước hết là tư tưởng và chính trị.", hien: ["tt", "ct"] },
    { chu: "Giữa năm 1921, Người tham gia thành lập Hội Liên hiệp thuộc địa, báo Le Paria.", hien: ["lh", "pa"] },
    { chu: "Ngày 30/6/1923, Người tới Liên Xô, làm việc tại Quốc tế Cộng sản.", hien: ["lx"] },
    { hoi: "Theo Nguyễn Ái Quốc, đảng muốn vững thì phải có gì?", lc: ["Thật đông đảng viên", "Chủ nghĩa làm cốt", "Quân đội riêng"], dung: 1, mo: "“Đảng muốn vững thì phải có chủ nghĩa làm cốt”. Trong đảng ai cũng phải hiểu và theo chủ nghĩa ấy." },
    { chu: "Về chính trị, đường lối là giải phóng dân tộc, giải phóng giai cấp.", hien: ["dl"] }
  ]
},
b3c4: {
  vat: {
    tx: { x: 21, y: 91, w: 36, t: "Tâm tâm xã" },
    cs: { x: 30, y: 73, w: 42, t: "Cộng sản đoàn", s: "2/1925" },
    ho: { x: 44, y: 51, w: 58, t: "Hội Việt Nam Cách mạng Thanh niên", s: "6/1925", mau: "cam" },
    lo: { x: 66, y: 29, w: 50, t: "Trên 10 lớp đào tạo", s: "Quảng Châu, tới 4/1927" },
    dc: { x: 77, y: 9, w: 42, t: "Đường cách mệnh", s: "1927", mau: "xanh" }
  },
  buoc: [
    { chu: "Muốn có đảng thì cần tổ chức và con người. Ở Quảng Châu đã có tổ chức Tâm tâm xã.", hien: ["tx"] },
    { chu: "Tháng 2/1925, từ nòng cốt là Tâm tâm xã, Nguyễn Ái Quốc lập nhóm Cộng sản đoàn.", hien: ["cs"] },
    { hoi: "Từ nhóm Cộng sản đoàn, bước tiếp theo là gì?", lc: ["Lập Đảng Cộng sản Việt Nam", "Lập Hội Việt Nam Cách mạng Thanh niên", "Lập Đông Dương Cộng sản Đảng"], dung: 1, mo: "Tháng 6/1925, Hội ra đời, có báo Thanh niên làm cơ quan ngôn luận. Đây là tổ chức tiền thân của Đảng.", hien: ["ho"] },
    { chu: "Từ giữa năm 1925 đến tháng 4/1927, Người mở trên 10 lớp đào tạo thanh niên yêu nước.", hien: ["lo"] },
    { chu: "Năm 1927, các bài giảng được xuất bản thành Đường cách mệnh.", hien: ["dc"] }
  ]
},
b4c1: {
  vat: {
    ho: { x: 50, y: 50, w: 70, t: "Hội Việt Nam Cách mạng Thanh niên", mau: "mo" },
    b: { x: 50, y: 18, w: 78, t: "Đông Dương Cộng sản Đảng", s: "Bắc Kỳ, 17/6/1929" },
    t: { x: 50, y: 50, w: 78, t: "Đông Dương Cộng sản Liên đoàn", s: "Trung Kỳ, 9/1929" },
    n: { x: 50, y: 82, w: 78, t: "An Nam Cộng sản Đảng", s: "Nam Kỳ, 11/1929" }
  },
  buoc: [
    { chu: "Năm 1929, phong trào phát triển mạnh. Hội Việt Nam Cách mạng Thanh niên không còn đủ khả năng lãnh đạo.", hien: ["ho"] },
    { chu: "Ngày 17/6/1929, Đông Dương Cộng sản Đảng ra đời ở Bắc Kỳ.", hien: ["b"], an: ["ho"] },
    { chu: "Tháng 9/1929, ở Trung Kỳ, những người tiên tiến trong Tân Việt lập Đông Dương Cộng sản Liên đoàn.", hien: ["t"] },
    { chu: "Tháng 11/1929, An Nam Cộng sản Đảng ra đời ở Nam Kỳ.", hien: ["n"] },
    { hoi: "Cả ba đều chống đế quốc, chống phong kiến. Vậy điều gì chưa ổn?", lc: ["Mục tiêu đối lập nhau", "Lực lượng phân tán, tổ chức thiếu thống nhất", "Không theo khuynh hướng vô sản"], dung: 1, mo: "Cách mạng cần một chính đảng đủ khả năng tập hợp lực lượng và lãnh đạo.", doi: { b: { x: 34, w: 64 }, t: { x: 66, w: 64 }, n: { x: 34, w: 64 } } }
  ]
},
b4c2: {
  vat: {
    b: { x: 25, y: 18, w: 46, t: "Đông Dương Cộng sản Đảng" },
    t: { x: 25, y: 50, w: 46, t: "Đông Dương Cộng sản Liên đoàn", mau: "mo" },
    n: { x: 25, y: 82, w: 46, t: "An Nam Cộng sản Đảng" },
    ng: { x: 76, y: 16, w: 44, t: "Nguyễn Ái Quốc", s: "chủ trì", mau: "xanh" },
    d: { x: 75, y: 56, w: 46, t: "Đảng Cộng sản Việt Nam", s: "2 tổ chức hợp nhất", mau: "cam" }
  },
  buoc: [
    { chu: "Cuối năm 1929, có ba tổ chức cộng sản cùng mục tiêu nhưng chia rẽ.", hien: ["b", "t", "n"] },
    { hoi: "Quốc tế Cộng sản yêu cầu gì?", lc: ["Mỗi miền giữ một đảng riêng", "Lập một đảng duy nhất", "Chờ thêm vài năm"], dung: 1, mo: "Ngày 27/10/1929, Quốc tế Cộng sản yêu cầu khắc phục ngay sự chia rẽ và thành lập một đảng của giai cấp vô sản." },
    { chu: "Ngày 23/12/1929, Nguyễn Ái Quốc đến Hồng Kông triệu tập và chủ trì hội nghị.", hien: ["ng"] },
    { chu: "Từ ngày 6/1 đến 7/2/1930, đại biểu của hai tổ chức dự hội nghị và hợp nhất.", hien: ["d"], an: ["b", "n"], doi: { b: { x: 75, y: 50 }, n: { x: 75, y: 62 } } },
    { chu: "Ngày 24/2/1930, Đông Dương Cộng sản Liên đoàn gia nhập. Quá trình hợp nhất hoàn thành.", an: ["t"], doi: { t: { x: 75, y: 56 }, d: { s: "đủ 3 tổ chức" } } }
  ]
},
b4c3: {
  vat: {
    cc: { x: 26, y: 12, w: 46, t: "Chánh cương vắn tắt" },
    sl: { x: 74, y: 12, w: 46, t: "Sách lược vắn tắt" },
    cl: { x: 50, y: 36, w: 66, t: "Cương lĩnh chính trị đầu tiên", mau: "cam" },
    c1: { x: 18, y: 66, w: 32, t: "Chính trị", s: "đánh đổ đế quốc, phong kiến" },
    c2: { x: 50, y: 66, w: 30, t: "Kinh tế", s: "ngày làm tám giờ" },
    c3: { x: 82, y: 66, w: 32, t: "Văn hóa - xã hội", s: "nam nữ bình quyền" },
    di: { x: 50, y: 92, w: 60, t: "Đi tới xã hội cộng sản", mau: "xanh" }
  },
  day: [["d1", "cc", "cl"], ["d2", "sl", "cl"], ["e1", "cl", "c1"], ["e2", "cl", "c2"], ["e3", "cl", "c3"]],
  buoc: [
    { chu: "Hội nghị thành lập Đảng thông qua Chánh cương vắn tắt và Sách lược vắn tắt.", hien: ["cc", "sl"] },
    { chu: "Hai văn kiện này là Cương lĩnh chính trị đầu tiên của Đảng.", hien: ["cl", "d1", "d2"] },
    { chu: "Nhiệm vụ trước mắt có ba mặt: chính trị, kinh tế, văn hóa - xã hội.", hien: ["c1", "c2", "c3", "e1", "e2", "e3"] },
    { hoi: "Trong các nhiệm vụ đó, việc nào nổi lên hàng đầu?", lc: ["Chia ruộng đất", "Chống đế quốc, giành độc lập dân tộc", "Mở mang công nghiệp"], dung: 1, mo: "Cương lĩnh có cả nhiệm vụ dân tộc và dân chủ, nhưng chống đế quốc được đặt lên hàng đầu.", doi: { c1: { mau: "cam" }, c2: { mau: "mo" }, c3: { mau: "mo" } } },
    { chu: "Đích đến: làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản.", hien: ["di"] }
  ]
},
b4c4: {
  vat: {
    h1: { x: 17, y: 12, w: 30, t: "Dựa vào", mau: "chu" },
    a1: { x: 66, y: 12, w: 62, t: "Công nhân, dân cày", mau: "cam" },
    h2: { x: 17, y: 36, w: 30, t: "Kéo về", mau: "chu" },
    a2: { x: 66, y: 36, w: 62, t: "Tiểu tư sản, trí thức, trung nông", mau: "xanh" },
    h3: { x: 17, y: 62, w: 30, t: "Trung lập", mau: "chu" },
    a3: { x: 66, y: 62, w: 62, t: "Phú nông, trung, tiểu địa chủ, tư bản An Nam", s: "chưa rõ mặt phản cách mạng" },
    h4: { x: 17, y: 89, w: 30, t: "Đánh đổ", mau: "chu" },
    a4: { x: 66, y: 89, w: 62, t: "Đã ra mặt phản cách mạng", s: "ví dụ: Đảng Lập hiến", mau: "mo" }
  },
  buoc: [
    { chu: "Chỗ dựa trước hết là công nhân và dân cày.", hien: ["h1", "a1"] },
    { chu: "Với tiểu tư sản, trí thức, trung nông: hết sức liên lạc để kéo họ về phe mình.", hien: ["h2", "a2"] },
    { hoi: "Còn tư bản An Nam chưa rõ mặt phản cách mạng thì sao?", lc: ["Đánh đổ luôn", "Lợi dụng, rồi làm cho đứng trung lập", "Trao cho vai trò lãnh đạo"], dung: 1, mo: "Phú nông, trung, tiểu địa chủ chưa rõ mặt phản cách mạng cũng vậy.", hien: ["h3", "a3"] },
    { chu: "Chỉ bộ phận đã ra mặt phản cách mạng mới phải đánh đổ.", hien: ["h4", "a4"] },
    { chu: "Mềm dẻo nhưng có giới hạn: “không khi nào nhượng một chút lợi ích gì của công nông”." }
  ]
},
b4c5: {
  vat: {
    kh: { x: 50, y: 50, w: 74, t: "Khủng hoảng đường lối cứu nước", mau: "mo" },
    ml: { x: 25, y: 18, w: 46, t: "Chủ nghĩa Mác - Lênin" },
    cn: { x: 25, y: 50, w: 46, t: "Phong trào công nhân" },
    yn: { x: 25, y: 82, w: 46, t: "Phong trào yêu nước" },
    d: { x: 77, y: 50, w: 42, t: "Đảng Cộng sản Việt Nam", s: "đầu năm 1930", mau: "cam" }
  },
  day: [["d1", "ml", "d"], ["d2", "cn", "d"], ["d3", "yn", "d"]],
  buoc: [
    { chu: "Trước năm 1930, cách mạng Việt Nam khủng hoảng về đường lối và giai cấp lãnh đạo.", hien: ["kh"] },
    { hoi: "Đảng ra đời từ sự kết hợp của những yếu tố nào?", lc: ["Chỉ từ phong trào công nhân", "Chủ nghĩa Mác - Lênin và phong trào công nhân", "Chủ nghĩa Mác - Lênin, phong trào công nhân và phong trào yêu nước"], dung: 2, mo: "Đủ ba yếu tố. Câu hỏi trên lớp hay bẫy bằng cách bỏ bớt phong trào yêu nước.", an: ["kh"], hien: ["ml", "cn", "yn"] },
    { chu: "Ba yếu tố kết hợp dẫn tới việc thành lập Đảng vào đầu năm 1930.", hien: ["d", "d1", "d2", "d3"] },
    { chu: "Khủng hoảng về đường lối cứu nước chấm dứt. Sách gọi đây là “một bước ngoặt vĩ đại”.", doi: { ml: { mau: "mo" }, cn: { mau: "mo" }, yn: { mau: "mo" } } }
  ]
},
b5c1: {
  vat: {
    kh: { x: 23, y: 16, w: 40, t: "Khủng hoảng kinh tế", s: "1929-1933", mau: "xanh" },
    vv: { x: 77, y: 16, w: 40, t: "Pháp tăng vơ vét, bóc lột" },
    ds: { x: 77, y: 47, w: 40, t: "Đời sống vô cùng khó khăn" },
    yb: { x: 23, y: 47, w: 40, t: "Khởi nghĩa Yên Bái", s: "2/1930" },
    kb: { x: 23, y: 80, w: 40, t: "Pháp khủng bố trắng" },
    dt: { x: 77, y: 80, w: 40, t: "Bãi công, đấu tranh", s: "tháng 1 - 4/1930", mau: "cam" }
  },
  day: [["d1", "kh", "vv"], ["d2", "vv", "ds"], ["d3", "yb", "kb"], ["d4", "ds", "dt"], ["d5", "kb", "dt"]],
  buoc: [
    { chu: "Khủng hoảng kinh tế 1929-1933 nổ ra ở các nước tư bản.", hien: ["kh"] },
    { hoi: "Pháp bù đắp hậu quả ở chính quốc bằng cách nào?", lc: ["Giảm thuế cho thuộc địa", "Tăng cường vơ vét, bóc lột thuộc địa", "Rút khỏi Đông Dương"], dung: 1, mo: "Kinh tế Việt Nam sa sút nghiêm trọng, công nhân và nông dân vô cùng khó khăn.", hien: ["vv", "ds", "d1", "d2"] },
    { chu: "Từ khi khởi nghĩa Yên Bái (2/1930) nổ ra, Pháp khủng bố trắng khắp nơi.", hien: ["yb", "kb", "d3"] },
    { chu: "Đảng vừa ra đời đã lãnh đạo đấu tranh: Hải Phòng, Nhà Bè, Phú Riềng, Nam Định liên tiếp bãi công.", hien: ["dt", "d4", "d5"] }
  ]
},
b5c2: {
  vat: {
    m1: { x: 27, y: 18, w: 48, t: "1/5/1930", s: "lần đầu kỷ niệm ngày Quốc tế Lao động" },
    s1: { x: 76, y: 18, w: 42, t: "121 cuộc", s: "đấu tranh, tháng 6 - 8/1930", mau: "xanh" },
    hn: { x: 50, y: 50, w: 90, t: "12/9/1930, Hưng Nguyên", s: "địch ném bom cuộc biểu tình, 171 người bị giết" },
    xv: { x: 50, y: 83, w: 80, t: "Chính quyền kiểu Xô viết", s: "Nghệ An, Hà Tĩnh", mau: "cam" }
  },
  buoc: [
    { chu: "Từ tháng 5/1930, phong trào phát triển thành cao trào.", hien: ["m1"] },
    { chu: "Từ tháng 6 đến tháng 8/1930, cả nước nổ ra 121 cuộc đấu tranh.", hien: ["s1"] },
    { chu: "Tháng 9/1930, phong trào lên đến đỉnh cao. Pháp và tay sai đàn áp dữ dội.", hien: ["hn"] },
    { hoi: "Ở nhiều xã, chính quyền thực dân tan rã. Ai đứng ra quản lý đời sống?", lc: ["Triều đình nhà Nguyễn", "Nông hội, do tổ chức đảng lãnh đạo", "Quốc tế Cộng sản"], dung: 1, mo: "Nông hội làm nhiệm vụ một chính quyền cách mạng, dưới hình thức ủy ban tự quản theo kiểu Xô viết.", hien: ["xv"] }
  ]
},
b5c3: {
  vat: {
    tw: { x: 50, y: 14, w: 84, t: "Trung ương gửi thông tri", s: "9/1930", mau: "xanh" },
    da: { x: 27, y: 42, w: 48, t: "Pháp đàn áp khốc liệt", s: "cuối 1930, đầu 1931", mau: "mo" },
    bb: { x: 75, y: 42, w: 44, t: "Trung ương bị bắt", s: "4/1931", mau: "mo" },
    k1: { x: 18, y: 80, w: 31, t: "Niềm tin của công nông", mau: "cam" },
    k2: { x: 50, y: 80, w: 30, t: "Đội ngũ được rèn luyện", mau: "cam" },
    k3: { x: 82, y: 80, w: 31, t: "Kinh nghiệm quý báu", mau: "cam" }
  },
  buoc: [
    { chu: "Tháng 9/1930, Trung ương gửi thông tri về việc bạo động riêng lẻ ở vài địa phương.", hien: ["tw"] },
    { hoi: "Trung ương đánh giá việc đó thế nào?", lc: ["Đúng lúc, nên mở rộng ngay", "Quá sớm, nhưng phải giữ ảnh hưởng của Đảng, của Xô viết", "Nên dừng lại và giải tán nông hội"], dung: 1, mo: "Vì trình độ chuẩn bị của Đảng và quần chúng trong nước chưa đủ." },
    { chu: "Cuối năm 1930 đầu năm 1931, Pháp đàn áp khốc liệt. Phần lớn cơ sở tổ chức tan vỡ.", hien: ["da"] },
    { chu: "Tháng 4/1931, toàn bộ Ban Chấp hành Trung ương bị bắt.", hien: ["bb"] },
    { chu: "Phong trào vẫn để lại niềm tin, đội ngũ được rèn luyện và kinh nghiệm quý báu.", hien: ["k1", "k2", "k3"] }
  ]
},
b5c4: {
  vat: {
    t4: { x: 15, y: 18, w: 26, t: "4/1930", s: "Trần Phú về nước" },
    t7: { x: 50, y: 18, w: 27, t: "7/1930", s: "vào Ban Chấp hành Trung ương" },
    t10: { x: 85, y: 18, w: 26, t: "10/1930", s: "chủ trì hội nghị", mau: "xanh" },
    ten: { x: 50, y: 50, w: 76, t: "Đảng Cộng sản Việt Nam" },
    lc: { x: 26, y: 84, w: 46, t: "Luận cương chính trị", s: "được thảo luận" },
    tb: { x: 75, y: 84, w: 46, t: "Trần Phú", s: "làm Tổng Bí thư" }
  },
  day: [["d1", "t4", "t7"], ["d2", "t7", "t10"]],
  buoc: [
    { chu: "Tháng 4/1930, Trần Phú được Quốc tế Cộng sản cử về nước.", hien: ["t4"] },
    { chu: "Tháng 7/1930, vào Ban Chấp hành Trung ương, tham gia nhóm soạn thảo Luận cương.", hien: ["t7", "d1"] },
    { chu: "Từ ngày 14 đến 31/10/1930, Trần Phú chủ trì Hội nghị Trung ương lần thứ nhất ở Hương Cảng.", hien: ["t10", "d2", "ten"] },
    { hoi: "Hội nghị đổi tên Đảng thành gì?", lc: ["An Nam Cộng sản Đảng", "Đảng Cộng sản Đông Dương", "Đông Dương Cộng sản Đảng"], dung: 1, mo: "Đừng nhầm với Đông Dương Cộng sản Đảng, tổ chức ra đời năm 1929 ở Bắc Kỳ.", doi: { ten: { t: "Đảng Cộng sản Đông Dương", mau: "cam" } } },
    { chu: "Hội nghị thảo luận Luận cương chính trị và cử Trần Phú làm Tổng Bí thư.", hien: ["lc", "tb"] }
  ]
},
b5c5: {
  vat: {
    cl: { x: 26, y: 13, w: 46, t: "Cương lĩnh", s: "2/1930", mau: "xanh" },
    lc: { x: 74, y: 13, w: 46, t: "Luận cương", s: "10/1930", mau: "cam" },
    gi: { x: 50, y: 38, w: 94, t: "Giống: công nông, Đảng lãnh đạo, bạo lực cách mạng" },
    dt: { x: 26, y: 64, w: 46, t: "Dân tộc lên hàng đầu", s: "tập hợp rộng", mau: "xanh" },
    rd: { x: 74, y: 64, w: 46, t: "Ruộng đất là cái cốt", s: "tập hợp hẹp", mau: "cam" },
    kp: { x: 50, y: 90, w: 78, t: "5/1941", s: "Hội nghị Trung ương 8 khắc phục hạn chế" }
  },
  buoc: [
    { chu: "Cùng năm 1930 có hai văn kiện quan trọng.", hien: ["cl", "lc"] },
    { chu: "Luận cương khẳng định lại nhiều vấn đề cơ bản mà Cương lĩnh đã nêu.", hien: ["gi"] },
    { hoi: "Luận cương coi vấn đề nào là cái cốt của cách mạng tư sản dân quyền?", lc: ["Giải phóng dân tộc", "Ruộng đất", "Phát triển công nghiệp"], dung: 1, mo: "Đây là điểm khác lớn nhất. Cương lĩnh đặt chống đế quốc, giành độc lập dân tộc lên hàng đầu.", hien: ["dt", "rd"] },
    { chu: "Nguyên nhân: chưa nhận thức đầy đủ thực tiễn thuộc địa và chịu ảnh hưởng tư tưởng “tả khuynh”." },
    { chu: "Đến Hội nghị Trung ương 8 (5/1941), Đảng đã khắc phục được những hạn chế đó.", hien: ["kp"] }
  ]
},
b5c6: {
  vat: {
    tp: { x: 26, y: 15, w: 46, t: "Trần Phú", s: "hy sinh 6/9/1931" },
    qt: { x: 75, y: 15, w: 44, t: "Chi bộ độc lập", s: "Quốc tế Cộng sản công nhận, 4/1931", mau: "xanh" },
    nc: { x: 26, y: 47, w: 46, t: "Nguyễn Đức Cảnh", s: "viết tổng kết trong xà lim" },
    lt: { x: 75, y: 47, w: 44, t: "Lý Tự Trọng", s: "“con đường cách mạng”" },
    k1: { x: 18, y: 83, w: 31, t: "Lập chi bộ, đấu tranh", mau: "cam" },
    k2: { x: 50, y: 83, w: 30, t: "Huấn luyện lý luận", mau: "cam" },
    k3: { x: 82, y: 83, w: 31, t: "Ra báo bí mật", mau: "cam" }
  },
  buoc: [
    { chu: "Ngày 11/4/1931, Quốc tế Cộng sản công nhận Đảng Cộng sản Đông Dương là chi bộ độc lập.", hien: ["qt"] },
    { chu: "Trần Phú bị bắt ngày 18/4/1931. Trước lúc hy sinh, Trần Phú căn dặn các đồng chí “giữ vững chí khí chiến đấu”.", hien: ["tp"] },
    { chu: "Nguyễn Đức Cảnh và Lý Tự Trọng cũng giữ vững con đường cách mạng đến lúc hy sinh.", hien: ["nc", "lt"] },
    { hoi: "Bị giam trong nhà tù, các đảng viên đã làm gì?", lc: ["Tạm ngừng hoạt động, chờ ngày được thả", "Bí mật lập chi bộ để tiếp tục đấu tranh", "Xin Quốc tế Cộng sản lập một đảng mới"], dung: 1, mo: "Chi bộ có ở Hỏa Lò, Khám Lớn, Vinh, Hải Phòng, Côn Đảo.", hien: ["k1"] },
    { chu: "Các chi bộ còn huấn luyện lý luận và ra báo, như Đuốc đưa đường ở Hỏa Lò, Người tù đỏ ở Côn Đảo.", hien: ["k2", "k3"] }
  ]
},
b5c7: {
  vat: {
    n1: { x: 23, y: 15, w: 40, t: "Ban lãnh đạo Trung ương", s: "đầu năm 1932" },
    n2: { x: 77, y: 15, w: 40, t: "Chương trình hành động", s: "6/1932", mau: "xanh" },
    n3: { x: 77, y: 50, w: 40, t: "Ban Chỉ huy ở ngoài", s: "đầu năm 1934", mau: "xanh" },
    n4: { x: 23, y: 50, w: 40, t: "Lập lại các xứ ủy", s: "cuối 1934, đầu 1935", mau: "xanh" },
    n5: { x: 23, y: 86, w: 40, t: "Đại hội I", s: "3/1935", mau: "cam" }
  },
  day: [["d1", "n1", "n2"], ["d2", "n2", "n3"], ["d3", "n3", "n4"], ["d4", "n4", "n5"]],
  buoc: [
    { chu: "Đầu năm 1932, Lê Hồng Phong cùng một số đồng chí tổ chức ra Ban lãnh đạo Trung ương.", hien: ["n1"] },
    { chu: "Tháng 6/1932, Ban công bố Chương trình hành động: nhiệm vụ trước mắt để khôi phục Đảng và phong trào.", hien: ["n2", "d1"] },
    { chu: "Đầu năm 1934, Ban Chỉ huy ở ngoài ra đời, hoạt động như một ban chấp hành trung ương lâm thời.", hien: ["n3", "d2"] },
    { hoi: "Theo bạn, bước tiếp theo là gì?", lc: ["Họp Đại hội ngay", "Lập lại các xứ ủy trong nước", "Phát động tổng khởi nghĩa"], dung: 1, mo: "Xứ ủy Nam Kỳ, Trung Kỳ, Bắc Kỳ lần lượt được lập lại. Xứ ủy Lào thành lập tháng 9/1934.", hien: ["n4", "d3"] },
    { chu: "Tổ chức và phong trào phục hồi là cơ sở để tiến tới Đại hội I. Đề cương có câu hỏi về đúng thứ tự này.", hien: ["n5", "d4"] }
  ]
},
b5c8: {
  vat: {
    dh: { x: 50, y: 12, w: 90, t: "Đại hội I, 3/1935", s: "Ma Cao (Trung Quốc), 13 đại biểu", mau: "cam" },
    n1: { x: 18, y: 41, w: 31, t: "Củng cố, phát triển Đảng" },
    n2: { x: 50, y: 41, w: 30, t: "Thâu phục quần chúng" },
    n3: { x: 82, y: 41, w: 31, t: "Chống đế quốc chiến tranh" },
    ok: { x: 26, y: 80, w: 46, t: "Làm được", s: "phục hồi tổ chức đảng và phong trào", mau: "xanh" },
    hc: { x: 75, y: 80, w: 46, t: "Còn thiếu", s: "chưa đặt giải phóng dân tộc lên hàng đầu", mau: "mo" }
  },
  buoc: [
    { chu: "Tháng 3/1935, 13 đại biểu trong và ngoài nước dự Đại hội đại biểu lần thứ I tại Ma Cao (Trung Quốc).", hien: ["dh"] },
    { chu: "Đại hội đề ra ba nhiệm vụ chính trước mắt.", hien: ["n1", "n2", "n3"] },
    { chu: "Đại hội bầu Ban Chấp hành Trung ương mới. Lê Hồng Phong làm Tổng Bí thư.", doi: { dh: { s: "Ma Cao, Tổng Bí thư: Lê Hồng Phong" } } },
    { chu: "Đại hội đánh dấu sự phục hồi hệ thống tổ chức đảng và phong trào cách mạng quần chúng.", hien: ["ok"] },
    { hoi: "Đại hội còn hạn chế gì?", lc: ["Chưa bầu được Ban Chấp hành Trung ương", "Chưa đặt giải phóng dân tộc lên hàng đầu", "Chưa thông qua Điều lệ Đảng"], dung: 1, mo: "Đại hội cũng chưa tập hợp lực lượng toàn dân tộc. Luận cương 10/1930 từng có hạn chế giống vậy.", hien: ["hc"] }
  ]
},
b6c1: {
  vat: {
    px: { x: 50, y: 12, w: 90, t: "Phát xít Đức, Italia, Nhật Bản", s: "chuẩn bị chiến tranh", mau: "mo" },
    qt: { x: 26, y: 46, w: 46, t: "Đại hội VII Quốc tế Cộng sản", s: "7/1935, Mátxcơva", mau: "xanh" },
    ph: { x: 75, y: 46, w: 44, t: "Mặt trận nhân dân Pháp", s: "thắng cử năm 1936", mau: "xanh" },
    dd: { x: 50, y: 83, w: 90, t: "Đông Dương", s: "không khí chính trị thuận lợi để đòi dân chủ", mau: "cam" }
  },
  buoc: [
    { chu: "Phát xít Đức, Italia, Nhật Bản liên kết thành khối “Trục”, đe dọa hòa bình thế giới.", hien: ["px"] },
    { hoi: "Tháng 7/1935, Quốc tế Cộng sản xác định nhiệm vụ trước mắt là gì?", lc: ["Lật đổ ngay chủ nghĩa tư bản", "Chống phát xít, chống chiến tranh", "Chia ruộng đất cho nông dân"], dung: 1, mo: "Muốn vậy, các nước cần lập mặt trận nhân dân rộng rãi.", hien: ["qt"] },
    { chu: "Năm 1936, Mặt trận nhân dân Pháp thắng cử. Chính phủ mới ban bố nhiều quyền tự do dân chủ.", hien: ["ph"] },
    { chu: "Nhiều tù chính trị cộng sản ở Đông Dương được trả tự do, trở lại hoạt động ngay.", hien: ["dd"] },
    { chu: "Trong nước, mọi tầng lớp đều mong muốn có những cải cách dân chủ.", doi: { dd: { s: "mọi tầng lớp mong cải cách dân chủ" } } }
  ]
},
b6c2: {
  vat: {
    hn: { x: 50, y: 12, w: 90, t: "Hội nghị 26/7/1936", s: "Thượng Hải, Lê Hồng Phong chủ trì", mau: "cam" },
    n1: { x: 18, y: 45, w: 31, t: "Chống phát xít" },
    n2: { x: 50, y: 45, w: 30, t: "Chống chiến tranh đế quốc" },
    n3: { x: 82, y: 45, w: 31, t: "Chống phản động thuộc địa và tay sai" },
    cd: { x: 50, y: 82, w: 90, t: "Đòi tự do, dân chủ, cơm áo và hòa bình", mau: "xanh" }
  },
  buoc: [
    { chu: "Ngày 26/7/1936, Trung ương họp tại Thượng Hải để “định lại chính sách mới”.", hien: ["hn"] },
    { hoi: "Lúc này quần chúng đã sẵn sàng trực tiếp đánh đổ đế quốc Pháp chưa?", lc: ["Đã sẵn sàng", "Chưa tới trình độ đó"], dung: 1, mo: "Vì vậy phải nắm lấy yêu cầu trước mắt của nhân dân để phát động đấu tranh." },
    { chu: "Kẻ thù trước mắt nguy hại nhất: bọn phản động thuộc địa và tay sai.", hien: ["n3"] },
    { chu: "Nhiệm vụ trước mắt còn có chống phát xít và chống chiến tranh đế quốc.", hien: ["n1", "n2"] },
    { chu: "Yêu cầu bức thiết của nhân dân được đưa vào khẩu hiệu.", hien: ["cd"] },
    { chu: "Đấu tranh chuyển sang công khai, hợp pháp và nửa hợp pháp. Tổ chức bí mật của Đảng vẫn giữ vững." }
  ]
},
b6c3: {
  vat: {
    dt: { x: 26, y: 15, w: 46, t: "Chống đế quốc", s: "giải phóng dân tộc" },
    rd: { x: 75, y: 15, w: 44, t: "Chia ruộng đất", s: "cách mạng điền địa" },
    vk: { x: 50, y: 48, w: 90, t: "Chung quanh vấn đề chiến sách mới", s: "10/1936", mau: "xanh" },
    ch: { x: 50, y: 82, w: 90, t: "Chọn kẻ thù chính, nguy hiểm nhất", s: "tập trung lực lượng của cả dân tộc", mau: "cam" }
  },
  buoc: [
    { chu: "Cách mạng có hai nhiệm vụ lớn: chống đế quốc và giải quyết ruộng đất.", hien: ["dt", "rd"] },
    { hoi: "Theo văn kiện 10/1936, hai việc này có bắt buộc phải làm cùng lúc không?", lc: ["Bắt buộc, không thể tách rời", "Không nhất định, tùy hoàn cảnh"], dung: 1, mo: "Văn kiện viết: “Cuộc dân tộc giải phóng không nhất định phải kết chặt với cuộc cách mạng điền địa”.", hien: ["vk"] },
    { chu: "Nếu việc chia đất ngăn trở cuộc đấu tranh phản đế thì phải chọn vấn đề quan trọng hơn mà giải quyết.", hien: ["ch"] },
    { chu: "Nhận thức này hợp với Cương lĩnh đầu tiên, bước đầu khắc phục hạn chế của Luận cương 10/1930.", doi: { dt: { mau: "cam" } } }
  ]
},
b6c4: {
  vat: {
    tb: { x: 50, y: 12, w: 90, t: "Ủy ban trù bị Đông Dương Đại hội", s: "thu thập nguyện vọng quần chúng", mau: "cam" },
    a1: { x: 18, y: 46, w: 31, t: "Nhà máy, hầm mỏ" },
    a2: { x: 50, y: 46, w: 30, t: "Đồn điền, nông thôn" },
    a3: { x: 82, y: 46, w: 31, t: "Thành thị" },
    dn: { x: 26, y: 82, w: 46, t: "Dân nguyện", s: "gom qua mít tinh, hội họp", mau: "xanh" },
    ca: { x: 75, y: 82, w: 44, t: "Lệnh cấm", s: "sau 15/9/1936", mau: "mo" }
  },
  buoc: [
    { chu: "Đảng vận động nhân dân thu thập nguyện vọng, tiến tới Đông Dương Đại hội.", hien: ["tb"] },
    { hoi: "Muốn gom nguyện vọng của nhân dân cả nước, Đảng dùng hình thức nào?", lc: ["Lập các Ủy ban hành động", "Chờ bầu cử Viện dân biểu", "Khởi nghĩa vũ trang"], dung: 0, mo: "Ủy ban hành động có ở khắp nơi, riêng Nam Kỳ có 600 ủy ban.", hien: ["a1", "a2", "a3"] },
    { chu: "Qua mít tinh, hội họp, nguyện vọng được gom lại thành “dân nguyện”.", hien: ["dn"] },
    { chu: "Chính quyền Pháp ra lệnh cấm, khám xét, bắt bớ.", hien: ["ca"] },
    { chu: "Đầu năm 1937, quần chúng lại biểu dương lực lượng, mang theo đơn “dân nguyện” khi “đón rước” quan chức Pháp.", doi: { ca: { t: "Vẫn đấu tranh", s: "đầu năm 1937", mau: "xanh" } } }
  ]
},
b6c5: {
  vat: {
    hn: { x: 50, y: 12, w: 90, t: "Hội nghị 29 - 30/3/1938", s: "Tổng Bí thư: Nguyễn Văn Cừ", mau: "cam" },
    mt: { x: 50, y: 41, w: 90, t: "Mặt trận Dân chủ Đông Dương", mau: "xanh" },
    c1: { x: 18, y: 66, w: 31, t: "Báo chí công khai" },
    c2: { x: 50, y: 66, w: 30, t: "Truyền bá quốc ngữ" },
    c3: { x: 82, y: 66, w: 31, t: "Vận động tranh cử" },
    tc: { x: 50, y: 90, w: 90, t: "Tự chỉ trích, 7/1939", mau: "cam" }
  },
  buoc: [
    { chu: "Cuối tháng 3/1938, Trung ương họp gần Bà Điểm (Gia Định), bầu Nguyễn Văn Cừ làm Tổng Bí thư.", hien: ["hn"] },
    { chu: "Hội nghị quyết định lập Mặt trận Dân chủ Đông Dương để tập hợp rộng rãi lực lượng.", hien: ["mt"] },
    { chu: "Báo chí, truyền bá quốc ngữ, vận động tranh cử đều trở thành hình thức đấu tranh.", hien: ["c1", "c2", "c3"] },
    { hoi: "Tác phẩm Tự chỉ trích của Nguyễn Văn Cừ chủ yếu bàn về điều gì?", lc: ["Kỹ thuật đánh du kích", "Tự phê bình và phê bình trong Đảng", "Cách chia ruộng đất"], dung: 1, mo: "Tác phẩm còn bàn về đường lối Mặt trận Dân chủ, chống cả tả khuynh và hữu khuynh.", hien: ["tc"] }
  ]
},
b6c6: {
  vat: {
    k1: { x: 18, y: 15, w: 31, t: "Quần chúng", s: "hàng triệu người", mau: "xanh" },
    k2: { x: 50, y: 15, w: 30, t: "Đảng", s: "uy tín mở rộng", mau: "xanh" },
    k3: { x: 82, y: 15, w: 31, t: "Kinh nghiệm", s: "mặt trận, bí mật và công khai", mau: "xanh" },
    ct: { x: 50, y: 50, w: 90, t: "Chiến tranh thế giới thứ hai, 9/1939", s: "thời kỳ vận động dân chủ kết thúc", mau: "mo" },
    t8: { x: 50, y: 84, w: 90, t: "Một bước chuẩn bị cho Cách mạng Tháng Tám", mau: "cam" }
  },
  buoc: [
    { chu: "Ba năm đấu tranh tập hợp được đội quân chính trị quần chúng hàng triệu người.", hien: ["k1"] },
    { chu: "Uy tín của Đảng được mở rộng, tổ chức được củng cố và phát triển.", hien: ["k2"] },
    { chu: "Đảng có thêm kinh nghiệm về chỉ đạo chiến lược, xây dựng mặt trận, kết hợp bí mật và công khai.", hien: ["k3"] },
    { hoi: "Đòi dân sinh, dân chủ có phải là mục đích cuối cùng không?", lc: ["Phải, đòi được là xong", "Không, đó là một chặng đường"], dung: 1, mo: "Đảng nhận thức: “bằng cải cách không thể nào thay đổi một cách căn bản trật tự xã hội cũ”." },
    { chu: "Tháng 9/1939, chiến tranh thế giới thứ hai bùng nổ. Đảng phải chuyển hướng.", hien: ["ct"] },
    { chu: "Phong trào 1936 - 1939 thực sự là một bước chuẩn bị cho thắng lợi sau này.", hien: ["t8"] }
  ]
},
b7c1: {
  vat: {
    ph: { x: 23, y: 15, w: 40, t: "Pháp", s: "đàn áp, vơ vét cho chiến tranh", mau: "mo" },
    nh: { x: 77, y: 15, w: 40, t: "Nhật", s: "vào Đông Dương 23/9/1940", mau: "mo" },
    dd: { x: 50, y: 52, w: 60, t: "Nhân dân Đông Dương", s: "“một cổ hai tròng”" },
    hm: { x: 50, y: 86, w: 90, t: "Vấn đề dân tộc giải phóng", s: "Thông cáo 29/9/1939", mau: "cam" }
  },
  day: [["d1", "ph", "dd"], ["d2", "nh", "dd"]],
  buoc: [
    { chu: "Tháng 9/1939, chiến tranh thế giới thứ hai bùng nổ. Pháp cấm tuyên truyền cộng sản, bắt lính, tăng thuế.", hien: ["ph"] },
    { chu: "Các quyền giành được thời Mặt trận Dân chủ bị thủ tiêu.", hien: ["dd", "d1"], doi: { dd: { s: "mất các quyền vừa giành được" } } },
    { hoi: "Tháng 9/1940, quân Nhật đánh vào Lạng Sơn. Pháp phản ứng thế nào?", lc: ["Đánh tới cùng", "Đầu hàng rồi câu kết với Nhật", "Trao trả độc lập cho Đông Dương"], dung: 1, mo: "Nhân dân Đông Dương phải chịu cả hai ách thống trị.", hien: ["nh", "d2"], doi: { dd: { s: "“một cổ hai tròng”" } } },
    { chu: "Ngay từ 29/9/1939, Thông cáo của Trung ương đã chỉ ra hướng đi mới: vấn đề dân tộc giải phóng.", hien: ["hm"] }
  ]
},
b7c2: {
  vat: {
    hn: { x: 50, y: 12, w: 90, t: "Hội nghị Trung ương 11/1939", s: "Bà Điểm, Nguyễn Văn Cừ chủ trì", mau: "cam" },
    dt: { x: 26, y: 46, w: 46, t: "Đánh đổ đế quốc", s: "giải phóng các dân tộc Đông Dương", mau: "xanh" },
    rd: { x: 75, y: 46, w: 44, t: "Cách mạng ruộng đất", s: "nhiệm vụ song song" },
    mt: { x: 50, y: 83, w: 90, t: "Mặt trận thống nhất dân tộc phản đế Đông Dương", mau: "xanh" }
  },
  buoc: [
    { chu: "Từ 6 đến 8/11/1939, Trung ương họp ở Bà Điểm, do Tổng Bí thư Nguyễn Văn Cừ chủ trì.", hien: ["hn"] },
    { chu: "Mâu thuẫn gay gắt nhất lúc này: đế quốc với các dân tộc Đông Dương.", hien: ["dt"] },
    { hoi: "Vậy khẩu hiệu “cách mạng ruộng đất” xử lý thế nào?", lc: ["Đẩy mạnh hơn", "Tạm gác, thay bằng yêu sách nhẹ hơn", "Bỏ hẳn mọi yêu sách ruộng đất"], dung: 1, mo: "Khẩu hiệu mới: chống địa tô cao, chống cho vay nặng lãi, chia ruộng đất của đế quốc và địa chủ phản bội.", hien: ["rd"], doi: { rd: { s: "tạm gác khẩu hiệu", mau: "mo" } } },
    { chu: "Mặt trận dân chủ không còn thích hợp. Hội nghị lập mặt trận mới, đặt mục tiêu chống đế quốc.", hien: ["mt"] },
    { chu: "Đảng chuyển sang hoạt động bí mật, bất hợp pháp, đấu tranh trực tiếp đánh đổ chính quyền đế quốc và tay sai." }
  ]
},
b7c3: {
  vat: {
    bs: { x: 18, y: 15, w: 31, t: "Bắc Sơn", s: "27/9/1940" },
    nk: { x: 50, y: 15, w: 30, t: "Nam Kỳ", s: "đêm 22 rạng 23/11/1940" },
    dl: { x: 82, y: 15, w: 31, t: "Đô Lương", s: "13/1/1941" },
    tb: { x: 50, y: 50, w: 90, t: "Đều thất bại", s: "thời cơ chưa chín muồi", mau: "mo" },
    bh: { x: 50, y: 84, w: 90, t: "“những tiếng súng báo hiệu”", s: "đội du kích Bắc Sơn được duy trì", mau: "cam" }
  },
  buoc: [
    { chu: "Đêm 27/9/1940, nhân dân Bắc Sơn nổi dậy, chặn đánh tàn quân Pháp, lập đội du kích.", hien: ["bs"] },
    { hoi: "Tháng 11/1940, Trung ương quyết định đình chỉ khởi nghĩa ở Nam Kỳ. Điều gì đã xảy ra?", lc: ["Nam Kỳ nhận được lệnh và dừng lại", "Người mang chỉ thị bị bắt, khởi nghĩa vẫn nổ ra"], dung: 1, mo: "Kế hoạch bị lộ, thực dân Pháp đàn áp khốc liệt, lực lượng cách mạng tổn thất nặng nề.", hien: ["nk"] },
    { chu: "Ngày 13/1/1941, binh lính người Việt ở đồn Chợ Rạng (Đô Lương, Nghệ An) nổi dậy.", hien: ["dl"] },
    { chu: "Cả ba cuộc nổi dậy đều thất bại vì thời cơ chưa chín muồi, kẻ thù còn mạnh, chuẩn bị chưa đầy đủ.", hien: ["tb"] },
    { chu: "Nhưng đó là tiếng súng báo hiệu cho cuộc khởi nghĩa toàn quốc về sau.", hien: ["bh"] }
  ]
},
b7c4: {
  vat: {
    hn: { x: 50, y: 12, w: 90, t: "Hội nghị Trung ương 11/1940", s: "Đình Bảng, Trường Chinh quyền Tổng Bí thư", mau: "cam" },
    ok: { x: 26, y: 47, w: 46, t: "Làm được", s: "xác định đúng kẻ thù Pháp - Nhật", mau: "xanh" },
    hc: { x: 75, y: 47, w: 44, t: "Còn ngập ngừng", s: "phản đế và thổ địa “đồng thời tiến”", mau: "mo" },
    vn: { x: 50, y: 83, w: 90, t: "28/1/1941: Nguyễn Ái Quốc về nước", s: "Cốc Bó, Cao Bằng", mau: "cam" }
  },
  buoc: [
    { chu: "Từ 6 đến 9/11/1940, Trung ương họp ở làng Đình Bảng (Bắc Ninh).", hien: ["hn"] },
    { chu: "Hội nghị xác định kẻ thù chính là đế quốc Pháp - Nhật, quyết định duy trì lực lượng vũ trang Bắc Sơn.", hien: ["ok"] },
    { hoi: "Hội nghị này đã dứt khoát đặt giải phóng dân tộc lên hàng đầu chưa?", lc: ["Đã thật dứt khoát", "Chưa thật sự dứt khoát"], dung: 1, mo: "Nghị quyết vẫn cho rằng phản đế và ruộng đất “không thể cái làm trước cái làm sau”.", hien: ["hc"] },
    { chu: "Ngày 28/1/1941, sau 30 năm ở nước ngoài, Nguyễn Ái Quốc về nước trực tiếp lãnh đạo cách mạng.", hien: ["vn"] }
  ]
},
b7c5: {
  vat: {
    h1: { x: 18, y: 15, w: 31, t: "11/1939", s: "mở đầu chuyển hướng" },
    h2: { x: 50, y: 15, w: 30, t: "11/1940", s: "chưa dứt khoát", mau: "mo" },
    h3: { x: 82, y: 15, w: 31, t: "5/1941", s: "hoàn chỉnh", mau: "cam" },
    md: { x: 50, y: 50, w: 90, t: "Một vấn đề cần kíp: dân tộc giải phóng", s: "Pác Bó, Nguyễn Ái Quốc chủ trì", mau: "cam" },
    k1: { x: 26, y: 84, w: 46, t: "Từng nước tự quyết", s: "“dân tộc tự quyết”", mau: "xanh" },
    k2: { x: 75, y: 84, w: 44, t: "Tiếp tục tạm gác", s: "khẩu hiệu đánh đổ địa chủ", mau: "xanh" }
  },
  buoc: [
    { chu: "Hội nghị 11/1939 đã mở đầu việc đổi hướng, nhưng Hội nghị 11/1940 vẫn chưa thật sự dứt khoát.", hien: ["h1", "h2"] },
    { chu: "Từ 10 đến 19/5/1941, Nguyễn Ái Quốc chủ trì Hội nghị Trung ương lần thứ tám ở Pác Bó (Cao Bằng).", hien: ["h3"] },
    { hoi: "Cách mạng Đông Dương lúc này phải giải quyết mấy vấn đề cần kíp?", lc: ["Một: dân tộc giải phóng", "Hai: phản đế và điền địa"], dung: 0, mo: "Hội nghị khẳng định “phải thay đổi chiến lược”.", hien: ["md"] },
    { chu: "Vấn đề dân tộc được giải quyết trong khuôn khổ từng nước Đông Dương.", hien: ["k1"] },
    { chu: "Vẫn tạm gác chia ruộng đất của địa chủ. Thay bằng chia lại ruộng đất công, giảm tô, giảm tức.", hien: ["k2"] },
    { chu: "Hạn chế của Luận cương 10/1930 được khắc phục triệt để." }
  ]
},
b7c6: {
  vat: {
    vm: { x: 50, y: 12, w: 90, t: "Mặt trận Việt Minh", s: "do Nguyễn Ái Quốc đề nghị", mau: "cam" },
    c1: { x: 18, y: 45, w: 31, t: "Công nhân Cứu quốc" },
    c2: { x: 50, y: 45, w: 30, t: "Nông dân Cứu quốc" },
    c3: { x: 82, y: 45, w: 31, t: "Phụ nữ, Thanh niên Cứu quốc" },
    kn: { x: 26, y: 82, w: 46, t: "Nhiệm vụ trung tâm", s: "chuẩn bị khởi nghĩa vũ trang", mau: "xanh" },
    nn: { x: 75, y: 82, w: 44, t: "Khi thắng lợi", s: "nước Việt Nam Dân chủ Cộng hòa", mau: "xanh" }
  },
  buoc: [
    { chu: "Theo đề nghị của Nguyễn Ái Quốc, Hội nghị lập Mặt trận Việt Nam độc lập đồng minh, gọi tắt là Việt Minh.", hien: ["vm"] },
    { chu: "Các tổ chức quần chúng trong Mặt trận đều lấy tên là Hội Cứu quốc.", hien: ["c1", "c2", "c3"] },
    { hoi: "Điều kiện cốt yếu nhất để vào Hội Cứu quốc là gì?", lc: ["Hiểu chủ nghĩa cộng sản", "Có tinh thần cứu quốc, muốn tranh đấu cứu quốc", "Biết sử dụng vũ khí"], dung: 1, mo: "Nhờ vậy Mặt trận tập hợp được rộng rãi mọi tầng lớp yêu nước." },
    { chu: "Nhiệm vụ trung tâm của Đảng và nhân dân lúc này là chuẩn bị khởi nghĩa vũ trang.", hien: ["kn"] },
    { chu: "Khởi nghĩa từng phần ở từng địa phương mở đường cho tổng khởi nghĩa, lập nước Việt Nam Dân chủ Cộng hòa.", hien: ["nn"] }
  ]
},
b7c7: {
  vat: {
    dc: { x: 50, y: 12, w: 90, t: "Đề cương về văn hóa Việt Nam, 1943", s: "dân tộc, khoa học, đại chúng", mau: "cam" },
    vh: { x: 26, y: 47, w: 46, t: "Hội Văn hóa cứu quốc", s: "cuối năm 1944, thu hút trí thức", mau: "xanh" },
    dd: { x: 75, y: 47, w: 44, t: "Đảng Dân chủ Việt Nam", s: "6/1944, tham gia Việt Minh", mau: "xanh" },
    c1: { x: 21, y: 83, w: 38, t: "Bắc Sơn - Võ Nhai", s: "Cứu quốc quân" },
    c2: { x: 80, y: 83, w: 36, t: "Cao Bằng", s: "đội vũ trang, cuối năm 1941" }
  },
  day: [["d1", "c1", "c2", "hai"]],
  buoc: [
    { chu: "Năm 1943, Đảng công bố bản Đề cương về văn hóa Việt Nam.", hien: ["dc"] },
    { hoi: "Nền văn hóa mới theo ba nguyên tắc nào?", lc: ["Dân tộc, khoa học, đại chúng", "Dân tộc, dân chủ, hiện đại", "Tập trung, thống nhất, kịp thời"], dung: 0, mo: "Tập trung, thống nhất, kịp thời là ba nguyên tắc chỉ đạo Tổng khởi nghĩa." },
    { chu: "Đảng Dân chủ Việt Nam ra đời tháng 6/1944, là chính đảng của tư sản dân tộc và trí thức yêu nước, tiến bộ.", hien: ["dd"] },
    { chu: "Cuối năm 1944, Hội Văn hóa cứu quốc ra đời, thu hút trí thức và các nhà hoạt động văn hóa.", hien: ["vh"] },
    { chu: "Lực lượng vũ trang lớn dần ở hai căn cứ.", hien: ["c1", "c2"] },
    { chu: "Tháng 8/1943, hai căn cứ được nối liền với nhau.", hien: ["d1"] }
  ]
},
b7c8: {
  vat: {
    ct: { x: 26, y: 15, w: 46, t: "Chỉ hoạt động chính trị", s: "không đủ đẩy phong trào đi tới", mau: "mo" },
    qs: { x: 75, y: 15, w: 44, t: "Khởi nghĩa ngay", s: "địch sẽ tập trung đối phó", mau: "mo" },
    doi: { x: 50, y: 50, w: 90, t: "Đội Việt Nam tuyên truyền giải phóng quân", s: "22/12/1944, 34 đội viên", mau: "cam" },
    t1: { x: 26, y: 84, w: 46, t: "Phai Khắt", s: "25/12/1944", mau: "xanh" },
    t2: { x: 75, y: 84, w: 44, t: "Nà Ngần", s: "26/12/1944", mau: "xanh" }
  },
  buoc: [
    { chu: "Cuối năm 1944, Cao - Bắc - Lạng gấp rút chuẩn bị phát động chiến tranh du kích. Hồ Chí Minh ra lệnh đình lại.", hien: ["ct", "qs"] },
    { hoi: "Vậy nên chọn cách nào?", lc: ["Đánh lớn ngay", "Chờ quân Đồng minh", "Lập đội vừa tuyên truyền vừa có vũ trang"], dung: 2, mo: "Lúc này chính trị còn trọng hơn quân sự.", hien: ["doi"] },
    { chu: "Võ Nguyên Giáp được giao thi hành Chỉ thị. Đội ra đời ở huyện Nguyên Bình, tỉnh Cao Bằng." },
    { chu: "Ba ngày sau khi ra đời, Đội thắng liên tiếp hai trận.", hien: ["t1", "t2"] },
    { chu: "Nhiệm vụ chủ yếu vẫn là vũ trang tuyên truyền, kết hợp chính trị và quân sự, xây dựng cơ sở cách mạng." }
  ]
},
b8c1: {
  vat: {
    dc: { x: 50, y: 12, w: 90, t: "9/3/1945: Nhật đảo chính Pháp", mau: "mo" },
    ct: { x: 50, y: 40, w: 90, t: "Chỉ thị 12/3/1945", s: "Nhật, Pháp bắn nhau và hành động của chúng ta", mau: "cam" },
    k1: { x: 18, y: 78, w: 31, t: "Kẻ thù chính: Nhật", mau: "xanh" },
    k2: { x: 50, y: 78, w: 30, t: "Đổi khẩu hiệu", s: "“Đánh đuổi phát xít Nhật!”", mau: "xanh" },
    k3: { x: 82, y: 78, w: 31, t: "Cao trào kháng Nhật", mau: "xanh" }
  },
  buoc: [
    { chu: "20 giờ 20 phút ngày 9/3/1945, Nhật nổ súng lật đổ Pháp trên toàn Đông Dương.", hien: ["dc"] },
    { hoi: "Đã đến lúc tổng khởi nghĩa ngay chưa?", lc: ["Rồi, phải khởi nghĩa ngay", "Chưa, điều kiện chưa thực sự chín muồi"], dung: 1, mo: "Nhật chưa hoang mang đến cực điểm, lực lượng của ta chưa sẵn sàng ở khắp nơi.", hien: ["ct"] },
    { chu: "Sau đảo chính, phát xít Nhật là kẻ thù cụ thể trước mắt, duy nhất.", hien: ["k1"] },
    { chu: "Khẩu hiệu “Đánh đuổi Nhật, Pháp!” được thay bằng khẩu hiệu mới.", hien: ["k2"] },
    { chu: "Phát động cao trào kháng Nhật cứu nước làm tiền đề cho cuộc tổng khởi nghĩa.", hien: ["k3"] }
  ]
},
b8c2: {
  vat: {
    ct: { x: 50, y: 12, w: 90, t: "Cao trào kháng Nhật, cứu nước", s: "từ giữa tháng 3/1945", mau: "cam" },
    n1: { x: 26, y: 46, w: 46, t: "Khởi nghĩa từng phần", s: "Bắc Kỳ, Ba Tơ (Quảng Ngãi)", mau: "xanh" },
    n2: { x: 75, y: 46, w: 44, t: "Phá kho thóc", s: "cứu đói, tập dượt quần chúng", mau: "xanh" },
    n3: { x: 26, y: 83, w: 46, t: "Việt Nam giải phóng quân", s: "Hội nghị 15/5/1945", mau: "xanh" },
    n4: { x: 75, y: 83, w: 44, t: "Khu giải phóng", s: "4/6/1945", mau: "xanh" }
  },
  buoc: [
    { chu: "Từ giữa tháng 3/1945, cao trào kháng Nhật cứu nước diễn ra sôi nổi, mạnh mẽ.", hien: ["ct"] },
    { chu: "Nhiều xã, châu, huyện ở Bắc Kỳ được giải phóng. Khởi nghĩa Ba Tơ (Quảng Ngãi) thắng lợi.", hien: ["n1"] },
    { hoi: "Nạn đói trầm trọng ở Bắc Kỳ và Bắc Trung Kỳ. Đảng nêu khẩu hiệu nào?", lc: ["“Phá kho thóc giải quyết nạn đói”", "“Tự do, dân chủ, cơm áo và hòa bình”"], dung: 0, mo: "Khẩu hiệu thứ hai thuộc thời kỳ 1936 - 1939.", hien: ["n2"] },
    { chu: "Hội nghị quân sự cách mạng Bắc Kỳ thống nhất các lực lượng vũ trang, quyết định xây dựng bảy chiến khu.", hien: ["n3"] },
    { chu: "Khu giải phóng Việt Bắc trở thành căn cứ địa chính của cách mạng cả nước.", hien: ["n4"] }
  ]
},
b8c3: {
  vat: {
    nh: { x: 26, y: 15, w: 46, t: "Nhật đầu hàng", s: "15/8/1945", mau: "mo" },
    dm: { x: 75, y: 15, w: 44, t: "Quân Đồng minh", s: "chưa vào Đông Dương", mau: "mo" },
    tc: { x: 50, y: 48, w: 90, t: "Thời cơ", s: "giành chính quyền trước khi quân Đồng minh tới", mau: "cam" },
    q1: { x: 18, y: 83, w: 31, t: "12/8", s: "quyết định khởi nghĩa", mau: "xanh" },
    q2: { x: 50, y: 83, w: 30, t: "13/8", s: "Ủy ban Khởi nghĩa", mau: "xanh" },
    q3: { x: 82, y: 83, w: 31, t: "23 giờ, 13/8", s: "Quân lệnh số I", mau: "xanh" }
  },
  buoc: [
    { chu: "Nhật bại trận. Quân Nhật ở Đông Dương hoang mang, chính phủ Trần Trọng Kim rệu rã.", hien: ["nh"] },
    { chu: "Quân Đồng minh chuẩn bị vào Đông Dương để tước vũ khí quân Nhật, nhưng lúc này chưa tới.", hien: ["dm"] },
    { hoi: "Nên khởi nghĩa lúc nào?", lc: ["Chờ quân Đồng minh vào rồi phối hợp", "Ngay bây giờ, trước khi quân Đồng minh vào"], dung: 1, mo: "Đế quốc Pháp cũng đang lăm le khôi phục lại địa vị cũ ở Đông Dương.", hien: ["tc"] },
    { chu: "Ngày 12/8/1945, Thường vụ Trung ương và Hồ Chí Minh quyết định Tổng khởi nghĩa.", hien: ["q1"] },
    { chu: "Ngày 13/8/1945, lập Ủy ban Khởi nghĩa toàn quốc. 23 giờ cùng ngày, Quân lệnh số I được phát đi.", hien: ["q2", "q3"] }
  ]
},
b8c4: {
  vat: {
    hn: { x: 26, y: 14, w: 46, t: "Hội nghị toàn quốc của Đảng", s: "14 - 15/8/1945", mau: "cam" },
    dh: { x: 75, y: 14, w: 44, t: "Đại hội Quốc dân", s: "16/8/1945", mau: "cam" },
    n1: { x: 18, y: 48, w: 31, t: "Tập trung", s: "vào việc chính" },
    n2: { x: 50, y: 48, w: 30, t: "Thống nhất", s: "về chỉ huy" },
    n3: { x: 82, y: 48, w: 31, t: "Kịp thời", s: "không lỡ cơ hội" },
    ub: { x: 50, y: 83, w: 90, t: "Ủy ban Giải phóng dân tộc Việt Nam", s: "Hồ Chí Minh làm Chủ tịch", mau: "xanh" }
  },
  buoc: [
    { chu: "Ngày 14 và 15/8/1945, Hội nghị toàn quốc của Đảng họp ở Tân Trào (Tuyên Quang).", hien: ["hn"] },
    { hoi: "Ba nguyên tắc chỉ đạo khởi nghĩa là gì?", lc: ["Bí mật, bất ngờ, nhanh chóng", "Tập trung, thống nhất, kịp thời", "Dân tộc, khoa học, đại chúng"], dung: 1, mo: "Phải đánh chiếm ngay những nơi chắc thắng, không kể thành phố hay thôn quê.", hien: ["n1", "n2", "n3"] },
    { chu: "Ngày 16/8/1945, Đại hội Quốc dân cũng họp ở Tân Trào, có hơn 60 đại biểu.", hien: ["dh"] },
    { chu: "Đại hội tán thành Tổng khởi nghĩa, thông qua 10 chính sách của Việt Minh.", hien: ["ub"] },
    { chu: "Hồ Chí Minh gửi thư kêu gọi đồng bào cả nước “đem sức ta mà tự giải phóng cho ta”." }
  ]
},
b8c5: {
  vat: {
    bt: { x: 50, y: 12, w: 90, t: "Bốn tỉnh sớm nhất", s: "Hải Dương, Bắc Giang, Hà Tĩnh, Quảng Nam" },
    hn: { x: 18, y: 48, w: 31, t: "Hà Nội", s: "19/8/1945", mau: "cam" },
    hu: { x: 50, y: 48, w: 30, t: "Huế", s: "23/8/1945", mau: "cam" },
    sg: { x: 82, y: 48, w: 31, t: "Sài Gòn", s: "25/8/1945", mau: "cam" },
    cq: { x: 50, y: 83, w: 90, t: "Chính quyền về tay nhân dân", s: "trong vòng 15 ngày", mau: "xanh" }
  },
  buoc: [
    { chu: "Từ 14 đến 18/8/1945, chưa nhận được lệnh, nhiều nơi đã chủ động nổi dậy.", hien: ["bt"] },
    { chu: "Ngày 19/8, mít tinh ở quảng trường Nhà hát Hà Nội chuyển thành biểu tình vũ trang, chiếm các công sở.", hien: ["hn"] },
    { chu: "Ngày 23/8, Huế giành chính quyền nhanh chóng, không đổ máu.", hien: ["hu"] },
    { hoi: "Thành phố lớn nào giành thắng lợi ngày 25/8/1945?", lc: ["Cần Thơ", "Đà Nẵng", "Sài Gòn"], dung: 2, mo: "Hơn 1 triệu người biểu tình tuần hành ở Sài Gòn sáng hôm đó.", hien: ["sg"] },
    { chu: "Thắng lợi ở ba thành phố này có ý nghĩa quyết định với cả nước.", hien: ["cq"] }
  ]
},
b8c6: {
  vat: {
    c1: { x: 18, y: 15, w: 31, t: "25/8", s: "Hồ Chí Minh về Hà Nội" },
    c2: { x: 50, y: 15, w: 30, t: "28/8", s: "công bố Chính phủ lâm thời" },
    c3: { x: 82, y: 15, w: 31, t: "30/8", s: "Bảo Đại thoái vị" },
    tn: { x: 50, y: 50, w: 90, t: "2/9/1945: Tuyên ngôn Độc lập", s: "nước Việt Nam Dân chủ Cộng hòa ra đời", mau: "cam" },
    k1: { x: 26, y: 84, w: 46, t: "Đất nước", s: "thuộc địa → quốc gia độc lập", mau: "xanh" },
    k2: { x: 75, y: 84, w: 44, t: "Nhân dân", s: "nô lệ → người chủ đất nước", mau: "xanh" }
  },
  buoc: [
    { chu: "Ngày 25/8/1945, Hồ Chí Minh cùng Trung ương Đảng từ Tân Trào về đến Hà Nội.", hien: ["c1"] },
    { chu: "Danh sách Chính phủ Cách mạng lâm thời gồm 15 thành viên được công bố ngày 28/8.", hien: ["c2"] },
    { chu: "Ngày 30/8, Bảo Đại đọc chiếu thoái vị ở Ngọ Môn (Huế).", hien: ["c3"] },
    { chu: "Ngày 2/9/1945, Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn Độc lập.", hien: ["tn"] },
    { hoi: "Địa vị của nhân dân thay đổi từ khi nào?", lc: ["Từ thắng lợi của Cách mạng Tháng Tám", "Từ Tổng tuyển cử"], dung: 0, mo: "Sách ghi: với thắng lợi của Cách mạng Tháng Tám, nhân dân có quyền quyết định vận mệnh của mình.", hien: ["k1", "k2"] }
  ]
},
b8c7: {
  vat: {
    c1: { x: 18, y: 14, w: 31, t: "Cao trào 1930-1931" },
    c2: { x: 50, y: 14, w: 30, t: "Cao trào 1936-1939" },
    c3: { x: 82, y: 14, w: 31, t: "Cao trào 1939-1945" },
    t8: { x: 50, y: 42, w: 90, t: "Cách mạng Tháng Tám", s: "cách mạng giải phóng dân tộc điển hình", mau: "cam" },
    k1: { x: 26, y: 78, w: 46, t: "Trong nước", s: "kỷ nguyên độc lập tự do, Đảng cầm quyền", mau: "xanh" },
    k2: { x: 75, y: 78, w: 44, t: "Thế giới", s: "cổ vũ phong trào giải phóng dân tộc", mau: "xanh" }
  },
  buoc: [
    { chu: "Thời cơ rất thuận lợi, nhưng phía sau là 15 năm đấu tranh qua ba cao trào.", hien: ["c1", "c2", "c3"] },
    { hoi: "Theo sách, nhân tố nào là chủ yếu nhất, quyết định thắng lợi?", lc: ["Nhật đầu hàng Đồng minh", "Sự lãnh đạo của Đảng", "Quân Đồng minh giúp đỡ"], dung: 1, mo: "Nhật đầu hàng là hoàn cảnh khách quan thuận lợi, không phải nhân tố quyết định nhất.", hien: ["t8"] },
    { chu: "Nước Việt Nam độc lập, có chính quyền của nhân dân. Đảng từ hoạt động bí mật trở thành đảng cầm quyền.", hien: ["k1"] },
    { chu: "Đây là cuộc cách mạng giải phóng dân tộc lần đầu tiên giành thắng lợi ở một nước thuộc địa.", hien: ["k2"] },
    { chu: "Cách mạng chưa làm cách mạng ruộng đất, nên tính chất dân chủ chưa được đầy đủ và sâu sắc." }
  ]
},
b9c1: {
  vat: {
    d1: { x: 18, y: 14, w: 31, t: "Nạn đói", s: "50% ruộng bỏ hoang" },
    d2: { x: 50, y: 14, w: 30, t: "Nạn dốt", s: "gần 95% mù chữ" },
    d3: { x: 82, y: 14, w: 31, t: "Kho bạc", s: "trống rỗng" },
    cq: { x: 50, y: 49, w: 60, t: "Chính quyền non trẻ", s: "“ngàn cân treo sợi tóc”", mau: "cam" },
    mb: { x: 26, y: 84, w: 46, t: "Miền Bắc", s: "hơn 20 vạn quân Tưởng", mau: "mo" },
    mn: { x: 75, y: 84, w: 44, t: "Miền Nam", s: "quân Anh, quân Pháp", mau: "mo" }
  },
  buoc: [
    { chu: "Sau Cách mạng Tháng Tám, nhân dân làm chủ đất nước, Đảng trở thành đảng cầm quyền.", hien: ["cq"] },
    { chu: "Nhưng nạn đói chưa hết, gần 95% dân số mù chữ, kho bạc trống rỗng.", hien: ["d1", "d2", "d3"] },
    { chu: "Miền Bắc có hơn 20 vạn quân Tưởng, kéo theo Việt Quốc, Việt Cách.", hien: ["mb"] },
    { chu: "Ở miền Nam, quân Anh vào, núp sau là quân Pháp.", hien: ["mn"] },
    { hoi: "Nhiều lực lượng như vậy, ai là kẻ thù chính?", lc: ["Quân Tưởng, vì đông nhất", "Thực dân Pháp, vì đang trở lại xâm lược", "Quân Anh, vì vào trước"], dung: 1, mo: "Rạng sáng 23/9/1945, Pháp nổ súng ở Sài Gòn. Quân Tưởng đông nhưng không phải kẻ thù chính." }
  ]
},
b9c2: {
  vat: {
    ct: { x: 50, y: 12, w: 90, t: "Chỉ thị Kháng chiến kiến quốc", s: "25/11/1945", mau: "cam" },
    n1: { x: 26, y: 44, w: 46, t: "Củng cố chính quyền" },
    n2: { x: 75, y: 44, w: 44, t: "Chống thực dân Pháp" },
    n3: { x: 26, y: 67, w: 46, t: "Bài trừ nội phản" },
    n4: { x: 75, y: 67, w: 44, t: "Cải thiện đời sống" },
    kh: { x: 50, y: 90, w: 90, t: "“Dân tộc trên hết”, “Tổ quốc trên hết”", mau: "xanh" }
  },
  buoc: [
    { chu: "Ngày 3/9/1945, Chính phủ lâm thời xác định ba giặc phải chống: đói, dốt và ngoại xâm." },
    { chu: "Ngày 25/11/1945, Trung ương Đảng ra Chỉ thị Kháng chiến kiến quốc.", hien: ["ct"] },
    { hoi: "Theo Chỉ thị, cách mạng lúc này mang tính chất gì?", lc: ["Cách mạng xã hội chủ nghĩa", "Vẫn là cách mạng dân tộc giải phóng"], dung: 1, mo: "Cuộc cách mạng ấy đang tiếp diễn, vì nước ta chưa hoàn toàn độc lập.", hien: ["kh"] },
    { chu: "Bốn nhiệm vụ trước mắt: củng cố chính quyền, chống Pháp, bài trừ nội phản, cải thiện đời sống.", hien: ["n1", "n2", "n3", "n4"] },
    { chu: "Với Pháp: độc lập về chính trị, nhân nhượng về kinh tế. Với Tưởng: “Hoa - Việt thân thiện”." }
  ]
},
b9c3: {
  vat: {
    g1: { x: 26, y: 14, w: 46, t: "Giặc đói", mau: "mo" },
    g2: { x: 75, y: 14, w: 44, t: "Giặc dốt", mau: "mo" },
    c1: { x: 26, y: 48, w: 46, t: "Tăng gia, tiết kiệm", s: "Tuần lễ vàng, Quỹ độc lập", mau: "cam" },
    c2: { x: 75, y: 48, w: 44, t: "Bình dân học vụ", s: "học chữ quốc ngữ", mau: "cam" },
    k1: { x: 26, y: 84, w: 46, t: "Đầu năm 1946", s: "nạn đói cơ bản đẩy lùi", mau: "xanh" },
    k2: { x: 75, y: 84, w: 44, t: "Cuối năm 1946", s: "thêm hơn 2,5 triệu người biết chữ", mau: "xanh" }
  },
  day: [["m1", "g1", "c1"], ["m2", "g2", "c2"], ["m3", "c1", "k1"], ["m4", "c2", "k2"]],
  buoc: [
    { chu: "Hai thứ giặc không mang súng: giặc đói và giặc dốt.", hien: ["g1", "g2"] },
    { chu: "Chống đói: toàn dân tăng gia sản xuất, lập hũ gạo tiết kiệm, góp Tuần lễ vàng, Quỹ độc lập.", hien: ["c1", "m1"] },
    { chu: "Đến đầu năm 1946, nạn đói cơ bản được đẩy lùi.", hien: ["k1", "m3"] },
    { hoi: "Để chống nạn mù chữ, Đảng phát động phong trào nào?", lc: ["Ba sẵn sàng", "Bình dân học vụ", "Tuần lễ vàng"], dung: 1, mo: "Toàn dân học chữ quốc ngữ, đồng thời xây dựng nếp sống mới.", hien: ["c2", "m2"] },
    { chu: "Cuối năm 1946, cả nước có thêm hơn 2,5 triệu người biết đọc, biết viết.", hien: ["k2", "m4"] }
  ]
},
b9c4: {
  vat: {
    b1: { x: 18, y: 15, w: 31, t: "6/1/1946", s: "Tổng tuyển cử", mau: "cam" },
    b2: { x: 50, y: 15, w: 30, t: "2/3/1946", s: "Quốc hội họp kỳ đầu", mau: "cam" },
    b3: { x: 82, y: 15, w: 31, t: "9/11/1946", s: "Hiến pháp", mau: "cam" },
    lv: { x: 50, y: 50, w: 90, t: "29/5/1946: Hội Liên Việt", s: "Huỳnh Thúc Kháng làm Hội trưởng" },
    kq: { x: 50, y: 84, w: 90, t: "Chính quyền do dân bầu ra", s: "333 đại biểu Quốc hội", mau: "xanh" }
  },
  buoc: [
    { chu: "Ngày 6/1/1946, nhân dân cả nước bỏ phiếu bầu Quốc hội đầu tiên.", hien: ["b1"] },
    { chu: "Cuộc Tổng tuyển cử bầu được 333 đại biểu.", hien: ["kq"] },
    { chu: "Ngày 2/3/1946, Quốc hội họp kỳ đầu tiên, bầu Chính phủ chính thức do Hồ Chí Minh làm Chủ tịch.", hien: ["b2"] },
    { chu: "Ngày 29/5/1946, Hội Liên Việt ra đời để đoàn kết rộng hơn.", hien: ["lv"] },
    { hoi: "Ngày 9/11/1946, Quốc hội thông qua văn bản nào?", lc: ["Bản Hiến pháp đầu tiên", "Luật cải cách ruộng đất", "Tuyên ngôn Độc lập"], dung: 0, mo: "Đây là Hiến pháp năm 1946. Luật cải cách ruộng đất tới năm 1953 mới có.", hien: ["b3"] }
  ]
},
b9c5: {
  vat: {
    uy: { x: 50, y: 13, w: 90, t: "Ủy ban kháng chiến Nam Bộ", s: "Trần Văn Giàu làm Chủ tịch", mau: "cam" },
    mt: { x: 21, y: 49, w: 38, t: "4 mặt trận", s: "ở ngoại thành", mau: "xanh" },
    ph: { x: 79, y: 49, w: 38, t: "Quân Pháp", s: "ở Sài Gòn", mau: "mo" },
    cn: { x: 50, y: 85, w: 90, t: "Cả nước chi viện", s: "sức người, sức của cho Nam Bộ" }
  },
  day: [["m1", "mt", "ph"]],
  buoc: [
    { chu: "Rạng sáng 23/9/1945, quân Pháp nổ súng đánh vào các cơ quan ở Sài Gòn.", hien: ["ph"] },
    { chu: "Ngay sáng đó, Ủy ban kháng chiến Nam Bộ được thành lập, kêu gọi nhân dân chống trả.", hien: ["uy"] },
    { hoi: "Bốn mặt trận ở ngoại thành Sài Gòn lập ra để làm gì?", lc: ["Ngăn không cho địch đánh ra ngoại thành", "Chiếm lại trung tâm Sài Gòn", "Bảo vệ căn cứ Việt Bắc"], dung: 0, mo: "Bốn mặt trận nằm ở ngoại thành Sài Gòn - Chợ Lớn - Gia Định.", hien: ["mt", "m1"] },
    { chu: "Ngày 26/9/1945, Chủ tịch Hồ Chí Minh gửi thư cho đồng bào Nam Bộ. Cả nước chi viện.", hien: ["cn"] },
    { chu: "Nam Bộ vào cuộc kháng chiến sớm hơn cả nước hơn một năm." }
  ]
},
b9c6: {
  vat: {
    ta: { x: 21, y: 15, w: 38, t: "Ta", s: "hòa hoãn", mau: "cam" },
    tg: { x: 79, y: 15, w: 38, t: "Quân Tưởng", s: "và tay sai", mau: "mo" },
    n1: { x: 18, y: 50, w: 31, t: "Chính trị", s: "Chính phủ liên hiệp" },
    n2: { x: 50, y: 50, w: 30, t: "Kinh tế", s: "cấp một phần lương thực" },
    n3: { x: 82, y: 50, w: 31, t: "Tổ chức Đảng", s: "rút vào bí mật" },
    kq: { x: 50, y: 86, w: 90, t: "Tập trung chống thực dân Pháp", mau: "xanh" }
  },
  day: [["m1", "ta", "tg", "hai"]],
  buoc: [
    { chu: "Quân Tưởng muốn tiêu diệt Đảng, lật đổ chính quyền cách mạng. Nhưng kẻ thù chính vẫn là Pháp.", hien: ["tg"] },
    { hoi: "Nên đối phó với quân Tưởng thế nào?", lc: ["Đánh luôn cả quân Tưởng", "Hòa hoãn, nhân nhượng có nguyên tắc", "Chấp nhận mọi yêu sách"], dung: 1, mo: "Tránh một lúc phải đối đầu với nhiều kẻ thù.", hien: ["ta", "m1"] },
    { chu: "Chính phủ lâm thời được cải tổ thành Chính phủ liên hiệp, có thêm Việt Cách và Việt Quốc.", hien: ["n1"] },
    { chu: "Ta cấp một phần lương thực, cho quân Tưởng dùng đồng Quan kim, Quốc tệ.", hien: ["n2"] },
    { chu: "Ngày 25/11/1945, Đảng ra thông cáo “tự giải tán”, thực chất là rút vào hoạt động bí mật.", hien: ["n3", "kq"] }
  ]
},
b9c7: {
  vat: {
    hu: { x: 50, y: 12, w: 90, t: "28/2/1946: Pháp và Tưởng bắt tay", s: "Hiệp ước Trùng Khánh", mau: "mo" },
    sb: { x: 50, y: 44, w: 60, t: "6/3/1946", s: "Hiệp định Sơ bộ", mau: "cam" },
    p1: { x: 26, y: 72, w: 46, t: "Pháp công nhận", s: "Việt Nam là một quốc gia tự do" },
    p2: { x: 75, y: 72, w: 44, t: "Ta đồng ý", s: "15.000 quân Pháp ra Bắc" },
    ct: { x: 50, y: 94, w: 90, t: "9/3/1946: Chỉ thị Hòa để tiến", mau: "xanh" }
  },
  buoc: [
    { chu: "Ngày 28/2/1946, Pháp và Trung Hoa Dân quốc thỏa thuận: Pháp ra Bắc thay quân Tưởng.", hien: ["hu"] },
    { hoi: "Ta nên chọn cách nào?", lc: ["Đánh cả Pháp và Tưởng", "Tạm hòa với Pháp để đẩy quân Tưởng về nước", "Nhờ quân Tưởng ở lại chống Pháp"], dung: 1, mo: "Bớt đi một kẻ thù nguy hiểm, có thêm thời gian chuẩn bị." },
    { chu: "Ngày 6/3/1946, Hồ Chí Minh ký Hiệp định Sơ bộ với Jean Sainteny, đại diện Chính phủ Pháp.", hien: ["sb"] },
    { chu: "Pháp công nhận ta là quốc gia tự do, chưa phải độc lập. Ta để 15.000 quân Pháp ra Bắc.", hien: ["p1", "p2"] },
    { chu: "Ngày 9/3/1946, Chỉ thị Hòa để tiến giải thích chủ trương này cho cán bộ và nhân dân.", hien: ["ct"] }
  ]
},
b9c8: {
  vat: {
    c1: { x: 18, y: 14, w: 31, t: "19/4/1946", s: "họp trù bị ở Đà Lạt" },
    c2: { x: 50, y: 14, w: 30, t: "31/5/1946", s: "phái đoàn sang Paris" },
    c3: { x: 82, y: 14, w: 31, t: "6/7/1946", s: "khai mạc hội nghị" },
    tu: { x: 50, y: 50, w: 70, t: "Tạm ước 14/9/1946", s: "nhân nhượng thêm về kinh tế, văn hóa", mau: "cam" },
    kq: { x: 50, y: 85, w: 90, t: "Có thêm thời gian", s: "xây dựng lực lượng về mọi mặt", mau: "xanh" }
  },
  buoc: [
    { chu: "Từ 19/4 đến 11/5/1946, hai bên họp trù bị ở Đà Lạt.", hien: ["c1"] },
    { hoi: "Ai dẫn đầu phái đoàn Việt Nam lên đường sang Paris ngày 31/5/1946?", lc: ["Hồ Chí Minh", "Phạm Văn Đồng", "Trường Chinh"], dung: 1, mo: "Hồ Chí Minh cũng sang Pháp, nhưng là đi thăm theo lời mời của Chính phủ Pháp.", hien: ["c2"] },
    { chu: "Ngày 6/7/1946, Hội nghị Fontainebleau khai mạc, nhưng không đạt kết quả nào.", hien: ["c3"] },
    { chu: "Hồ Chí Minh ký với Bộ trưởng Moutet bản Tạm ước 14/9/1946, nhân nhượng thêm về kinh tế, văn hóa.", hien: ["tu"] },
    { chu: "Nhờ vậy ta có thêm thời gian, chủ động trước khả năng chiến tranh lan ra cả nước.", hien: ["kq"] }
  ]
},
b10c1: {
  vat: {
    th: { x: 50, y: 12, w: 90, t: "18/12/1946: tối hậu thư của Pháp", s: "đòi ta hạ vũ khí", mau: "mo" },
    vp: { x: 26, y: 46, w: 46, t: "Vạn Phúc, Hà Đông", s: "quyết định kháng chiến", mau: "cam" },
    lk: { x: 75, y: 46, w: 44, t: "Lời kêu gọi", s: "toàn quốc kháng chiến", mau: "cam" },
    ns: { x: 50, y: 82, w: 90, t: "20 giờ ngày 19/12/1946", s: "Hà Nội nổ súng, kháng chiến toàn quốc bùng nổ", mau: "xanh" }
  },
  buoc: [
    { chu: "Cuối tháng 11/1946, Pháp đánh chiếm Hải Phòng, Lạng Sơn. Giữa tháng 12, chúng gây hấn ngay ở Hà Nội." },
    { chu: "Ngày 18/12/1946, Pháp gửi tối hậu thư, đòi giải giáp lực lượng vũ trang của ta.", hien: ["th"] },
    { hoi: "Ban Thường vụ Trung ương Đảng họp ở đâu để quyết định kháng chiến?", lc: ["Tân Trào, Tuyên Quang", "Làng Vạn Phúc, Hà Đông", "Định Hóa, Thái Nguyên"], dung: 1, mo: "Cuộc họp do Chủ tịch Hồ Chí Minh chủ trì.", hien: ["vp"] },
    { chu: "Trong đêm 19/12/1946, Hồ Chí Minh ra Lời kêu gọi toàn quốc kháng chiến.", hien: ["lk"] },
    { chu: "Từ 20 giờ ngày 19/12/1946, Hà Nội và các đô thị từ vĩ tuyến 16 trở ra đồng loạt nổ súng.", hien: ["ns"] }
  ]
},
b10c2: {
  vat: {
    v1: { x: 18, y: 14, w: 31, t: "Kháng chiến kiến quốc", s: "25/11/1945" },
    v2: { x: 50, y: 14, w: 30, t: "Tình hình và chủ trương", s: "3/3/1946" },
    v3: { x: 82, y: 14, w: 31, t: "Hòa để tiến", s: "9/3/1946" },
    v4: { x: 18, y: 51, w: 31, t: "Toàn dân kháng chiến", s: "12/12/1946", mau: "cam" },
    v5: { x: 50, y: 51, w: 30, t: "Lời kêu gọi", s: "19/12/1946", mau: "cam" },
    v6: { x: 82, y: 51, w: 31, t: "Trường Chinh", s: "8/1947", mau: "cam" },
    kq: { x: 50, y: 87, w: 90, t: "Đường lối kháng chiến của Đảng", mau: "xanh" }
  },
  buoc: [
    { chu: "Từ 1945 đến đầu 1946, ba chỉ thị lần lượt ra đời, khi ta còn cố giữ hòa bình.", hien: ["v1", "v2", "v3"] },
    { chu: "Ngày 12/12/1946, Trung ương ra Chỉ thị Toàn dân kháng chiến.", hien: ["v4"] },
    { chu: "Một tuần sau là Lời kêu gọi toàn quốc kháng chiến của Chủ tịch Hồ Chí Minh.", hien: ["v5"] },
    { hoi: "Tác phẩm của Trường Chinh, tháng 8/1947, tên là gì?", lc: ["Kháng chiến nhất định thắng lợi", "Đường cách mệnh", "Tự chỉ trích"], dung: 0, mo: "Tác phẩm này cùng các văn kiện trước hợp thành nội dung đường lối.", hien: ["v6", "kq"] }
  ]
},
b10c3: {
  vat: {
    p1: { x: 26, y: 15, w: 46, t: "Toàn dân", s: "cả nước tham gia", mau: "cam" },
    p2: { x: 75, y: 15, w: 44, t: "Toàn diện", s: "trên mọi mặt trận", mau: "cam" },
    p3: { x: 26, y: 49, w: 46, t: "Lâu dài", s: "thắng từng bước", mau: "cam" },
    p4: { x: 75, y: 49, w: 44, t: "Sức mình là chính", s: "nội lực dân tộc", mau: "cam" },
    kq: { x: 50, y: 84, w: 90, t: "Chiến tranh nhân dân", s: "gian khổ, song nhất định thắng lợi", mau: "xanh" }
  },
  buoc: [
    { chu: "Toàn dân: đem toàn bộ sức dân, tài dân, lực dân ra kháng chiến. Quân đội làm nòng cốt.", hien: ["p1"] },
    { chu: "Toàn diện: không chỉ quân sự mà cả chính trị, kinh tế, văn hóa, tư tưởng, ngoại giao.", hien: ["p2"] },
    { chu: "Lâu dài: vừa đánh vừa xây dựng lực lượng, thắng từng bước.", hien: ["p3"] },
    { hoi: "Phương châm dựa vào sức mình là chính có nghĩa là từ chối sự giúp đỡ của quốc tế?", lc: ["Đúng, để giữ độc lập", "Không, nội lực là chủ yếu nhưng vẫn tranh thủ quốc tế"], dung: 1, mo: "Sách ghi: trên cơ sở nội lực đó, tranh thủ sự ủng hộ, giúp đỡ của quốc tế khi có điều kiện.", hien: ["p4"] },
    { chu: "Con đường lâu dài, gian khổ, song nhất định thắng lợi.", hien: ["kq"] }
  ]
},
b10c4: {
  vat: {
    ph: { x: 21, y: 15, w: 38, t: "Pháp", s: "khoảng 15.000 quân", mau: "mo" },
    vb: { x: 79, y: 15, w: 38, t: "Việt Bắc", s: "cơ quan đầu não", mau: "cam" },
    q1: { x: 18, y: 51, w: 31, t: "Chủ lực" },
    q2: { x: 50, y: 51, w: 30, t: "Địa phương" },
    q3: { x: 82, y: 51, w: 31, t: "Dân quân du kích" },
    kq: { x: 50, y: 85, w: 90, t: "Đánh bại “đánh nhanh, thắng nhanh”", s: "sau 75 ngày đêm", mau: "xanh" }
  },
  day: [["m1", "ph", "vb"]],
  buoc: [
    { chu: "Thu đông năm 1947, Pháp đưa khoảng 15.000 quân, chia ba mũi tiến lên Việt Bắc.", hien: ["ph", "vb", "m1"] },
    { chu: "Ngày 15/10/1947, Ban Thường vụ ra Chỉ thị phá tan cuộc tấn công mùa đông của giặc Pháp." },
    { hoi: "Chiến thắng Việt Bắc làm thất bại kế hoạch nào của Pháp?", lc: ["Kế hoạch Navarre", "Đánh nhanh, thắng nhanh", "Việt Nam hóa chiến tranh"], dung: 1, mo: "Cơ quan đầu não và căn cứ địa kháng chiến được bảo toàn.", hien: ["kq"] },
    { chu: "Lực lượng vũ trang lớn dần thành ba thứ quân.", hien: ["q1", "q2", "q3"] },
    { chu: "Hậu phương có Ủy ban kháng chiến hành chính và nền văn hóa mới: dân tộc, khoa học, đại chúng." }
  ]
},
b10c5: {
  vat: {
    ng: { x: 50, y: 13, w: 90, t: "Đầu năm 1950", s: "Trung Quốc, Liên Xô đặt quan hệ ngoại giao" },
    cd: { x: 50, y: 45, w: 70, t: "Chiến dịch Biên giới", s: "Cao Bằng và Lạng Sơn", mau: "cam" },
    t1: { x: 21, y: 83, w: 38, t: "Bị động", s: "phòng ngự", mau: "mo" },
    t2: { x: 79, y: 83, w: 38, t: "Chủ động", s: "ở Bắc Bộ", mau: "xanh" }
  },
  day: [["m1", "t1", "t2"]],
  buoc: [
    { chu: "Đầu năm 1950, Hồ Chí Minh đi thăm Trung Quốc, Liên Xô. Các nước lần lượt công nhận ta.", hien: ["ng"] },
    { chu: "Tháng 6/1950, Ban Thường vụ quyết định mở chiến dịch dọc biên giới Việt - Trung.", hien: ["cd"] },
    { chu: "Cuộc chiến đấu kéo dài 30 ngày đêm, từ 16/9 đến 17/10/1950." },
    { hoi: "Sau chiến thắng Biên giới, thế trận của ta thay đổi ra sao?", lc: ["Từ bị động phòng ngự sang chủ động", "Từ tiến công chuyển về phòng ngự"], dung: 0, mo: "Ta giành thế chủ động trên chiến trường chính Bắc Bộ.", hien: ["t1", "t2", "m1"] }
  ]
},
b11c1: {
  vat: {
    dh: { x: 50, y: 13, w: 90, t: "Đại hội II, 2/1951", s: "Chiêm Hóa, Tuyên Quang", mau: "cam" },
    r1: { x: 18, y: 49, w: 31, t: "Hồ Chí Minh", s: "Báo cáo chính trị" },
    r2: { x: 50, y: 49, w: 30, t: "Trường Chinh", s: "đường lối" },
    r3: { x: 82, y: 49, w: 31, t: "Lê Văn Lương", s: "Điều lệ Đảng" },
    kq: { x: 50, y: 85, w: 90, t: "Đảng Lao động Việt Nam", s: "ra hoạt động công khai", mau: "xanh" }
  },
  buoc: [
    { chu: "Tháng 2/1951, Đại hội II họp ở Chiêm Hóa, thay mặt hơn 766.000 đảng viên.", hien: ["dh"] },
    { chu: "Có ba báo cáo. Hồ Chí Minh: Báo cáo chính trị, tổng kết 21 năm hoạt động của Đảng.", hien: ["r1"] },
    { chu: "Trường Chinh trình bày đường lối cách mạng. Lê Văn Lương báo cáo về Tổ chức và Điều lệ Đảng.", hien: ["r2", "r3"] },
    { hoi: "Tại Đại hội II, ai được bầu lại làm Tổng Bí thư?", lc: ["Hồ Chí Minh", "Trường Chinh", "Lê Duẩn"], dung: 1, mo: "Hồ Chí Minh được bầu làm Chủ tịch Đảng." },
    { chu: "Đảng ra công khai, lấy tên Đảng Lao động Việt Nam. Lào và Campuchia lập đảng riêng.", hien: ["kq"] }
  ]
},
b11c2: {
  vat: {
    x1: { x: 18, y: 14, w: 31, t: "Dân chủ nhân dân" },
    x2: { x: 50, y: 14, w: 30, t: "Một phần thuộc địa" },
    x3: { x: 82, y: 14, w: 31, t: "Nửa phong kiến" },
    n1: { x: 18, y: 51, w: 31, t: "Đánh đế quốc", s: "giành độc lập", mau: "cam" },
    n2: { x: 50, y: 51, w: 30, t: "Xóa phong kiến", s: "có ruộng cày" },
    n3: { x: 82, y: 51, w: 31, t: "Dân chủ nhân dân", s: "phát triển" },
    dl: { x: 50, y: 87, w: 90, t: "Công nhân, nông dân, tiểu tư sản, tư sản dân tộc", mau: "xanh" }
  },
  buoc: [
    { chu: "Chính cương nhìn xã hội Việt Nam lúc này có ba tính chất.", hien: ["x1", "x2", "x3"] },
    { chu: "Từ đó đặt ra ba nhiệm vụ khăng khít với nhau.", hien: ["n2", "n3", "n1"] },
    { hoi: "Nhiệm vụ nào là chính trước mắt?", lc: ["Xóa bỏ di tích phong kiến", "Phát triển chế độ dân chủ nhân dân", "Hoàn thành giải phóng dân tộc"], dung: 2, mo: "Đối tượng chính là đế quốc xâm lược, cụ thể là Pháp và can thiệp Mỹ." },
    { chu: "Động lực là bốn giai cấp, cùng những thân sĩ yêu nước và tiến bộ.", hien: ["dl"] }
  ]
},
b11c3: {
  vat: {
    vm: { x: 21, y: 14, w: 38, t: "Việt Minh" },
    lv: { x: 79, y: 14, w: 38, t: "Liên Việt" },
    mt: { x: 50, y: 44, w: 90, t: "Mặt trận Liên hiệp quốc dân Việt Nam", s: "7/3/1951", mau: "cam" },
    cd: { x: 26, y: 81, w: 46, t: "4/1952", s: "chỉnh Đảng, chỉnh quân" },
    rd: { x: 75, y: 81, w: 44, t: "12/1953", s: "Luật cải cách ruộng đất" }
  },
  day: [["m1", "vm", "mt"], ["m2", "lv", "mt"]],
  buoc: [
    { chu: "Đầu năm 1951, ta có hai tổ chức mặt trận cùng hoạt động: Việt Minh và Liên Việt.", hien: ["vm", "lv"] },
    { hoi: "Ngày 7/3/1951, hai mặt trận thống nhất thành tổ chức nào?", lc: ["Mặt trận Tổ quốc Việt Nam", "Mặt trận Liên hiệp quốc dân Việt Nam", "Mặt trận Dân tộc giải phóng"], dung: 1, mo: "Vẫn gọi tắt là Liên Việt.", hien: ["mt", "m1", "m2"] },
    { chu: "Tháng 4/1952, Trung ương xác định chỉnh Đảng, chỉnh quân là nhiệm vụ trọng tâm.", hien: ["cd"] },
    { chu: "Tháng 12/1953, Luật cải cách ruộng đất được thông qua và ban hành, hướng tới người cày có ruộng.", hien: ["rd"] }
  ]
},
b11c4: {
  vat: {
    c1: { x: 18, y: 14, w: 31, t: "Hòa Bình", s: "12/1951" },
    c2: { x: 50, y: 14, w: 30, t: "Tây Bắc", s: "10 - 12/1952" },
    c3: { x: 82, y: 14, w: 31, t: "Thượng Lào", s: "Hủa Phăn, Xiêng Khoảng" },
    nv: { x: 26, y: 51, w: 46, t: "Navarre", s: "tập trung quân", mau: "mo" },
    dx: { x: 75, y: 51, w: 44, t: "Ta", s: "buộc địch phân tán", mau: "cam" },
    db: { x: 50, y: 87, w: 90, t: "Tiến công Đông Xuân 1953-1954", mau: "xanh" }
  },
  buoc: [
    { chu: "Từ cuối năm 1951, ta lần lượt mở Chiến dịch Hòa Bình rồi Tây Bắc.", hien: ["c1", "c2"] },
    { chu: "Ta phối hợp với cách mạng Lào mở chiến dịch Thượng Lào, gồm Hủa Phăn và Xiêng Khoảng.", hien: ["c3"] },
    { chu: "Tháng 5/1953, Navarre sang làm Tổng chỉ huy, muốn tập trung quân thành những “quả đấm thép”.", hien: ["nv"] },
    { hoi: "Ta đáp lại kế hoạch Navarre bằng cách nào?", lc: ["Buộc địch phân tán lực lượng để đối phó", "Rút hết về giữ Việt Bắc", "Chờ viện binh quốc tế"], dung: 0, mo: "Đó là mục đích của cuộc tiến công chiến lược Đông Xuân 1953-1954.", hien: ["dx", "db"] }
  ]
},
b11c5: {
  vat: {
    qd: { x: 18, y: 14, w: 31, t: "6/12/1953", s: "quyết định mở" },
    ns: { x: 50, y: 14, w: 30, t: "13/3/1954", s: "nổ súng" },
    tt: { x: 82, y: 14, w: 31, t: "7/5/1954", s: "toàn thắng", mau: "cam" },
    hp: { x: 26, y: 50, w: 46, t: "Hậu phương", s: "dồn sức chi viện" },
    kd: { x: 75, y: 50, w: 44, t: "Các hướng khác", s: "kéo dãn quân địch" },
    kq: { x: 50, y: 85, w: 90, t: "56 ngày đêm, 3 đợt tiến công", s: "xoay chuyển cục diện chiến tranh", mau: "xanh" }
  },
  buoc: [
    { hoi: "Bộ Chính trị quyết định mở Chiến dịch Điện Biên Phủ ngày nào?", lc: ["6/12/1953", "13/3/1954", "7/5/1954"], dung: 0, mo: "13/3/1954 là ngày nổ súng, 7/5/1954 là ngày kết thúc.", hien: ["qd"] },
    { chu: "Ta mở nhiều chiến dịch ở Lai Châu, Lào, Tây Nguyên để kéo dãn lực lượng địch.", hien: ["kd"] },
    { chu: "Cả hậu phương dồn sức chi viện cho tiền tuyến.", hien: ["hp"] },
    { chu: "Ngày 13/3/1954, quân ta nổ súng ở phân khu phía Bắc trung tâm Mường Thanh.", hien: ["ns"] },
    { chu: "17 giờ 30 phút ngày 7/5/1954, ta chiếm hầm chỉ huy, bắt sống tướng De Castries.", hien: ["tt", "kq"] }
  ]
},
b11c6: {
  vat: {
    gn: { x: 50, y: 13, w: 90, t: "Hiệp định Genève", s: "21/7/1954", mau: "cam" },
    d1: { x: 18, y: 48, w: 31, t: "Pháp", s: "rút quân" },
    d2: { x: 50, y: 48, w: 30, t: "Vĩ tuyến 17", s: "giới tuyến tạm thời" },
    d3: { x: 82, y: 48, w: 31, t: "7/1956", s: "Tổng tuyển cử" },
    kq: { x: 50, y: 84, w: 90, t: "Công nhận các quyền dân tộc cơ bản", s: "của Việt Nam, Lào, Campuchia", mau: "xanh" }
  },
  buoc: [
    { chu: "Ngày 8/5/1954, Hội nghị bàn về Đông Dương khai mạc ở Genève, sau 75 ngày thì đạt thỏa thuận.", hien: ["gn"] },
    { chu: "Pháp rút quân khỏi ba nước. Vĩ tuyến 17 là giới tuyến quân sự tạm thời.", hien: ["d1", "d2"] },
    { chu: "Dự kiến tháng 7/1956, hai miền Tổng tuyển cử để thống nhất đất nước.", hien: ["d3"] },
    { hoi: "Vì sao Hiệp định này có ý nghĩa lớn?", lc: ["Nước ta được thống nhất ngay", "Lần đầu các quyền dân tộc cơ bản của ba nước được quốc tế công nhận", "Mỹ cùng ký và rút khỏi Đông Dương"], dung: 1, mo: "Mỹ không ký, và đất nước còn tạm chia làm hai miền.", hien: ["kq"] },
    { chu: "Một trong năm bài học: kết hợp chiến tranh chính quy với chiến tranh du kích." }
  ]
},
b12c1: {
  vat: {
    mb: { x: 26, y: 15, w: 46, t: "Miền Bắc", s: "hoàn toàn giải phóng", mau: "xanh" },
    mn: { x: 75, y: 15, w: 44, t: "Miền Nam", s: "thuộc địa kiểu mới của Mỹ", mau: "mo" },
    cb: { x: 26, y: 51, w: 46, t: "Con đường", s: "xã hội chủ nghĩa" },
    dm: { x: 75, y: 51, w: 44, t: "17/7/1955", s: "Diệm từ chối hiệp thương" },
    mt: { x: 50, y: 87, w: 90, t: "Cả nước muốn độc lập, thống nhất", mau: "cam" }
  },
  day: [["m1", "mb", "cb"], ["m2", "mn", "dm"]],
  buoc: [
    { chu: "Sau Hiệp định Genève, miền Bắc được giải phóng và phát triển theo con đường xã hội chủ nghĩa.", hien: ["mb", "cb", "m1"] },
    { chu: "Ở miền Nam, Mỹ thay chân Pháp, hậu thuẫn Ngô Đình Diệm.", hien: ["mn"] },
    { hoi: "Theo Hiệp định, tháng 7/1956 sẽ có Tổng tuyển cử. Chính quyền Diệm làm gì?", lc: ["Chuẩn bị bầu cử", "Tuyên bố không hiệp thương Tổng tuyển cử"], dung: 1, mo: "Ngày 17/7/1955, Diệm từ chối, rồi càn quét, khủng bố những người yêu nước.", hien: ["dm", "m2"] },
    { chu: "Đất nước tạm chia hai miền, nhưng ý chí độc lập, thống nhất của nhân dân cả nước càng mạnh mẽ.", hien: ["mt"] }
  ]
},
b12c2: {
  vat: {
    t9: { x: 50, y: 13, w: 90, t: "9/1954: hàn gắn vết thương chiến tranh", s: "phục hồi kinh tế, trước hết là nông nghiệp" },
    kq: { x: 26, y: 49, w: 46, t: "7/1956", s: "hơn 2 triệu hộ được chia ruộng", mau: "cam" },
    sl: { x: 75, y: 49, w: 44, t: "Sai lầm", s: "nghiêm trọng, phổ biến, kéo dài", mau: "mo" },
    ss: { x: 50, y: 85, w: 90, t: "9/1956: Hội nghị Trung ương 10", s: "công khai tự phê bình, thi hành kỷ luật", mau: "xanh" }
  },
  buoc: [
    { chu: "Tháng 9/1954, Bộ Chính trị nêu việc trước mắt: hàn gắn vết thương chiến tranh, phục hồi kinh tế.", hien: ["t9"] },
    { chu: "Tháng 7/1956, cải cách ruộng đất cơ bản xong. Chế độ chiếm hữu ruộng đất phong kiến bị xóa bỏ.", hien: ["kq"] },
    { chu: "Nhưng trong quá trình này, Đảng đã phạm những sai lầm nghiêm trọng, phổ biến và kéo dài.", hien: ["sl"] },
    { hoi: "Trung ương Đảng xử lý trách nhiệm thế nào?", lc: ["Chỉ kiểm điểm trong nội bộ", "Công khai tự phê bình trước nhân dân, kỷ luật một số lãnh đạo", "Giao cho địa phương tự xử lý"], dung: 1, mo: "Việc này được thực hiện tại Hội nghị Trung ương lần thứ 10, tháng 9/1956.", hien: ["ss"] }
  ]
},
b12c3: {
  vat: {
    h14: { x: 50, y: 13, w: 90, t: "11/1958: kế hoạch ba năm", s: "Hội nghị Trung ương 14", mau: "cam" },
    ct: { x: 26, y: 48, w: 46, t: "Kinh tế cá thể", s: "đi vào hợp tác xã" },
    tb: { x: 75, y: 48, w: 44, t: "Tư bản tư doanh", s: "cải tạo công thương nghiệp" },
    kq: { x: 50, y: 84, w: 90, t: "Miền Bắc được củng cố", s: "thành hậu phương ổn định, vững mạnh", mau: "xanh" }
  },
  buoc: [
    { chu: "Tháng 12/1957, Trung ương đánh giá việc khôi phục kinh tế đã thắng lợi." },
    { chu: "Tháng 11/1958, Hội nghị Trung ương 14 đề ra kế hoạch ba năm 1958 - 1960.", hien: ["h14"] },
    { hoi: "Kế hoạch này cải tạo những thành phần kinh tế nào?", lc: ["Kinh tế quốc doanh và hợp tác xã", "Kinh tế cá thể và tư bản tư doanh"], dung: 1, mo: "Tháng 4/1959 có thêm hai nghị quyết riêng cho hai việc này.", hien: ["ct", "tb"] },
    { chu: "Hết ba năm, miền Bắc được củng cố, trở thành hậu phương của cả nước.", hien: ["kq"] }
  ]
},
b12c4: {
  vat: {
    a: { x: 50, y: 12, w: 90, t: "1954 - 1956: giữ gìn lực lượng", s: "chủ yếu đấu tranh chính trị" },
    c: { x: 50, y: 46, w: 90, t: "8/1956: dự thảo của Lê Duẩn", s: "con đường cách mạng" },
    d: { x: 50, y: 81, w: 90, t: "1/1959: Hội nghị Trung ương 15", s: "sử dụng bạo lực cách mạng", mau: "cam" }
  },
  day: [["m1", "a", "c"], ["m2", "c", "d"]],
  buoc: [
    { chu: "Sau Genève, lực lượng ở miền Nam rút vào bí mật, đấu tranh đòi thi hành Hiệp định.", hien: ["a"] },
    { chu: "Tháng 6/1956, Bộ Chính trị chấp nhận đấu tranh chính trị có vũ trang hỗ trợ trong hoàn cảnh nhất định." },
    { hoi: "Tháng 8/1956, ai viết dự thảo Đường lối cách mạng miền Nam?", lc: ["Trường Chinh", "Lê Duẩn", "Nguyễn Văn Linh"], dung: 1, mo: "Dự thảo khẳng định không có con đường nào khác ngoài con đường cách mạng.", hien: ["c", "m1"] },
    { chu: "Tháng 1/1959, Hội nghị Trung ương 15 quyết định dùng bạo lực cách mạng.", hien: ["d", "m2"] },
    { chu: "Đấu tranh chính trị kết hợp với đấu tranh quân sự, tiến tới khởi nghĩa vũ trang." }
  ]
},
b12c5: {
  vat: {
    d5: { x: 26, y: 14, w: 46, t: "Đường 559", s: "trên bộ, theo Trường Sơn" },
    d7: { x: 75, y: 14, w: 44, t: "Đường 759", s: "trên biển" },
    dk: { x: 50, y: 46, w: 90, t: "Phong trào Đồng khởi", s: "1.383 xã lập chính quyền tự quản", mau: "cam" },
    t1: { x: 21, y: 84, w: 38, t: "Giữ gìn", s: "lực lượng", mau: "mo" },
    t2: { x: 79, y: 84, w: 38, t: "Tiến công", s: "từ 1960", mau: "xanh" }
  },
  day: [["m1", "t1", "t2"]],
  buoc: [
    { chu: "Sau Nghị quyết 15, miền Bắc đẩy mạnh chi viện cho miền Nam.", hien: ["d5"] },
    { hoi: "Đường Hồ Chí Minh trên biển mang số hiệu nào?", lc: ["559", "759", "719"], dung: 1, mo: "559 là tuyến trên bộ, theo dãy Trường Sơn.", hien: ["d7"] },
    { chu: "Từ giữa năm 1959, nhân dân nhiều nơi nổi dậy. Tiêu biểu là Đồng khởi ở Bến Tre.", hien: ["dk"] },
    { chu: "Cách mạng miền Nam chuyển từ thế giữ gìn lực lượng sang thế tiến công.", hien: ["t1", "t2", "m1"] },
    { chu: "Ngày 20/12/1960, Mặt trận Dân tộc giải phóng miền Nam Việt Nam ra đời, Nguyễn Hữu Thọ làm Chủ tịch." }
  ]
},
b13c1: {
  vat: {
    dh: { x: 50, y: 13, w: 90, t: "Đại hội III, 9/1960", s: "Thủ đô Hà Nội", mau: "cam" },
    mb: { x: 26, y: 48, w: 46, t: "Miền Bắc", s: "cách mạng xã hội chủ nghĩa" },
    mn: { x: 75, y: 48, w: 44, t: "Miền Nam", s: "dân tộc dân chủ nhân dân" },
    mt: { x: 50, y: 85, w: 90, t: "Giải phóng miền Nam, thống nhất đất nước", mau: "xanh" }
  },
  day: [["m1", "mb", "mt"], ["m2", "mn", "mt"]],
  buoc: [
    { chu: "Từ ngày 5 đến 10/9/1960, Đại hội III họp tại Thủ đô Hà Nội.", hien: ["dh"] },
    { chu: "Miền Bắc tiến hành cách mạng xã hội chủ nghĩa.", hien: ["mb"] },
    { hoi: "Còn miền Nam làm cuộc cách mạng nào?", lc: ["Cách mạng xã hội chủ nghĩa", "Cách mạng dân tộc dân chủ nhân dân", "Cách mạng ruộng đất riêng"], dung: 1, mo: "Miền Nam còn phải đánh đổ ách thống trị của Mỹ và tay sai.", hien: ["mn"] },
    { chu: "Hai chiến lược khác nhau nhưng cùng hướng vào một mục tiêu chung trước mắt.", hien: ["mt", "m1", "m2"] },
    { chu: "Hồ Chí Minh là Chủ tịch Đảng, Lê Duẩn là Bí thư Thứ nhất." }
  ]
},
b13c2: {
  vat: {
    mb: { x: 26, y: 15, w: 46, t: "Miền Bắc", s: "căn cứ địa của cả nước", mau: "cam" },
    mn: { x: 75, y: 15, w: 44, t: "Miền Nam", s: "trực tiếp chống Mỹ", mau: "cam" },
    q1: { x: 26, y: 51, w: 46, t: "Quyết định nhất", s: "toàn bộ cách mạng Việt Nam", mau: "xanh" },
    q2: { x: 75, y: 51, w: 44, t: "Quyết định trực tiếp", s: "giải phóng miền Nam", mau: "xanh" },
    cs: { x: 50, y: 87, w: 90, t: "Cùng hướng tới thống nhất nước nhà" }
  },
  day: [["m1", "mb", "q1"], ["m2", "mn", "q2"]],
  buoc: [
    { chu: "Miền Bắc xây dựng tiềm lực, bảo vệ căn cứ địa, hậu thuẫn cho miền Nam.", hien: ["mb"] },
    { chu: "Miền Nam trực tiếp chống ách thống trị của đế quốc Mỹ và tay sai.", hien: ["mn"] },
    { hoi: "Miền nào giữ vai trò “quyết định nhất”?", lc: ["Miền Bắc", "Miền Nam"], dung: 0, mo: "Quyết định nhất đối với toàn bộ cách mạng Việt Nam và sự nghiệp thống nhất.", hien: ["q1", "m1"] },
    { chu: "Miền Nam “quyết định trực tiếp” đối với sự nghiệp giải phóng miền Nam.", hien: ["q2", "m2"] },
    { chu: "Củng cố miền Bắc là tạo cơ sở vững mạnh cho cuộc đấu tranh thống nhất.", hien: ["cs"] }
  ]
},
b13c3: {
  vat: {
    n1: { x: 26, y: 13, w: 46, t: "Đại Phong", s: "nông nghiệp, Quảng Bình" },
    n2: { x: 75, y: 13, w: 44, t: "Duyên Hải", s: "công nghiệp, Hải Phòng" },
    n3: { x: 26, y: 42, w: 46, t: "Thành Công", s: "thủ công nghiệp, Thanh Hóa" },
    n4: { x: 75, y: 42, w: 44, t: "Bắc Lý", s: "giáo dục, Hà Nam" },
    n5: { x: 50, y: 68, w: 46, t: "Ba nhất", s: "quân đội" },
    kq: { x: 50, y: 92, w: 90, t: "Tăng cường chi viện cho miền Nam", mau: "xanh" }
  },
  buoc: [
    { chu: "Mỗi ngành có một điển hình để thi đua. Nông nghiệp là Hợp tác xã Đại Phong.", hien: ["n1"] },
    { hoi: "Điển hình của ngành công nghiệp là đơn vị nào?", lc: ["Hợp tác xã Thành Công", "Nhà máy cơ khí Duyên Hải", "Trường cấp II Bắc Lý"], dung: 1, mo: "Thành Công là tiểu thủ công nghiệp, Bắc Lý là giáo dục.", hien: ["n2", "n3", "n4"] },
    { chu: "Trong quân đội có phong trào thi đua “Ba nhất”.", hien: ["n5"] },
    { chu: "Năm 1965, số bộ đội đưa vào miền Nam tăng 9 lần so với năm 1961.", hien: ["kq"] }
  ]
},
b13c4: {
  vat: {
    m1: { x: 26, y: 15, w: 46, t: "Mỹ", s: "cố vấn, vũ khí", mau: "mo" },
    m2: { x: 75, y: 15, w: 44, t: "Quân Sài Gòn", s: "lực lượng chủ lực", mau: "mo" },
    ap: { x: 50, y: 46, w: 80, t: "17.000 ấp chiến lược", s: "định bình định trong 18 tháng", mau: "mo" },
    ta1: { x: 26, y: 82, w: 46, t: "Quân giải phóng", s: "15/2/1961", mau: "cam" },
    ta2: { x: 75, y: 82, w: 44, t: "Trung ương Cục", s: "Nguyễn Văn Linh", mau: "cam" }
  },
  buoc: [
    { hoi: "Trong “chiến tranh đặc biệt”, lực lượng nào trực tiếp đánh là chính?", lc: ["Quân viễn chinh Mỹ", "Quân đội Sài Gòn", "Quân các nước đồng minh của Mỹ"], dung: 1, mo: "Mỹ cung cấp cố vấn và vũ khí.", hien: ["m1", "m2"] },
    { chu: "Mỹ và chính quyền Sài Gòn coi việc lập ấp chiến lược là “quốc sách”.", hien: ["ap"] },
    { chu: "Ngày 15/2/1961, lực lượng vũ trang miền Nam thống nhất thành Quân giải phóng miền Nam Việt Nam.", hien: ["ta1"] },
    { chu: "Trung ương Cục miền Nam được thành lập để chỉ đạo, Nguyễn Văn Linh làm Bí thư.", hien: ["ta2"] }
  ]
},
b13c5: {
  vat: {
    v1: { x: 18, y: 15, w: 31, t: "Rừng núi", s: "vũ trang là chủ yếu" },
    v2: { x: 50, y: 15, w: 30, t: "Đồng bằng", s: "kết hợp cả hai" },
    v3: { x: 82, y: 15, w: 31, t: "Đô thị", s: "chính trị là chủ yếu" },
    g1: { x: 18, y: 54, w: 31, t: "Quân sự", mau: "cam" },
    g2: { x: 50, y: 54, w: 30, t: "Chính trị", mau: "cam" },
    g3: { x: 82, y: 54, w: 31, t: "Binh vận", mau: "cam" },
    kq: { x: 50, y: 86, w: 90, t: "Từ khởi nghĩa từng phần", s: "sang chiến tranh cách mạng", mau: "xanh" }
  },
  buoc: [
    { chu: "Ta tiến công địch trên cả ba vùng chiến lược, mỗi vùng một cách.", hien: ["v1", "v2", "v3"] },
    { hoi: "Ba mũi giáp công gồm quân sự, chính trị và gì nữa?", lc: ["Ngoại giao", "Kinh tế", "Binh vận"], dung: 2, mo: "Binh vận là vận động binh lính phía đối phương.", hien: ["g1", "g2", "g3"] },
    { chu: "Đấu tranh vũ trang được đưa lên song song với đấu tranh chính trị." },
    { chu: "Cuộc đấu tranh chuyển từ khởi nghĩa từng phần sang chiến tranh cách mạng.", hien: ["kq"] }
  ]
},
b13c6: {
  vat: {
    ab: { x: 50, y: 12, w: 70, t: "Ấp Bắc, Mỹ Tho", s: "2/1/1963", mau: "cam" },
    c1: { x: 18, y: 46, w: 31, t: "Bình Giã", s: "12/1964" },
    c2: { x: 50, y: 46, w: 30, t: "Ba Gia", s: "5/1965" },
    c3: { x: 82, y: 46, w: 31, t: "Đồng Xoài", s: "7/1965" },
    kq: { x: 50, y: 82, w: 90, t: "“Chiến tranh đặc biệt” phá sản", s: "trên 85% hệ thống ấp chiến lược bị phá", mau: "xanh" }
  },
  buoc: [
    { chu: "Từ đầu năm 1963, nhân dân phá ấp chiến lược, “một tấc không đi, một ly không rời”." },
    { hoi: "Chiến thắng nào ngày 2/1/1963 tiêu biểu cho phong trào này?", lc: ["Vạn Tường", "Ấp Bắc", "Núi Thành"], dung: 1, mo: "Vạn Tường và Núi Thành là năm 1965, khi đánh trực tiếp với quân Mỹ.", hien: ["ab"] },
    { chu: "Từ năm 1964, quân giải phóng lớn mạnh nhanh, thắng liên tiếp ở Bình Giã, Ba Gia, Đồng Xoài.", hien: ["c1", "c2", "c3"] },
    { chu: "Quân đội Sài Gòn, ấp chiến lược, đô thị đều lung lay tận gốc. Chiến tranh đặc biệt phá sản.", hien: ["kq"] }
  ]
},
b14c1: {
  vat: {
    my: { x: 50, y: 13, w: 90, t: "Chiến tranh cục bộ", s: "quân Mỹ vào miền Nam, đánh phá miền Bắc", mau: "mo" },
    mb: { x: 21, y: 51, w: 38, t: "Miền Bắc", s: "hậu phương lớn", mau: "cam" },
    mn: { x: 79, y: 51, w: 38, t: "Miền Nam", s: "tiền tuyến lớn", mau: "cam" },
    kh: { x: 50, y: 86, w: 90, t: "“Tất cả để đánh thắng giặc Mỹ xâm lược”", mau: "xanh" }
  },
  day: [["m1", "mb", "mn"]],
  buoc: [
    { chu: "Chiến tranh đặc biệt phá sản, Mỹ chuyển sang Chiến tranh cục bộ. Cả nước có chiến tranh.", hien: ["my"] },
    { hoi: "Trung ương đánh giá cuộc chiến tranh này ra sao?", lc: ["So sánh lực lượng đã nghiêng hẳn về Mỹ", "Mỹ tiến hành trong thế thua, thế bị động"], dung: 1, mo: "Dù Mỹ đưa vào hàng chục vạn quân, so sánh lực lượng vẫn không thay đổi lớn." },
    { chu: "Năm 1965, hai Hội nghị Trung ương 11 và 12 quyết tâm đánh thắng giặc Mỹ xâm lược.", hien: ["kh"] },
    { chu: "Miền Nam là tiền tuyến lớn, miền Bắc là hậu phương lớn, gắn bó mật thiết với nhau.", hien: ["mb", "mn", "m1"] }
  ]
},
b14c2: {
  vat: {
    my: { x: 50, y: 12, w: 90, t: "Từ 5/8/1964: Mỹ đánh phá miền Bắc", mau: "mo" },
    t1: { x: 26, y: 39, w: 46, t: "Ba sẵn sàng", s: "thanh niên", mau: "cam" },
    t2: { x: 75, y: 39, w: 44, t: "Ba đảm đang", s: "phụ nữ", mau: "cam" },
    t3: { x: 26, y: 65, w: 46, t: "Tay cày tay súng", s: "nông dân" },
    t4: { x: 75, y: 65, w: 44, t: "Tay búa, tay súng", s: "công nhân" },
    kq: { x: 50, y: 91, w: 90, t: "Giữ miền Bắc, chi viện miền Nam", mau: "xanh" }
  },
  buoc: [
    { chu: "Từ ngày 5/8/1964, Mỹ dùng không quân và hải quân đánh phá miền Bắc.", hien: ["my"] },
    { hoi: "“Ba đảm đang” là phong trào của ai?", lc: ["Thanh niên", "Phụ nữ", "Công nhân"], dung: 1, mo: "Thanh niên có “Ba sẵn sàng”.", hien: ["t1", "t2"] },
    { chu: "Nông dân và công nhân vừa sản xuất vừa chiến đấu.", hien: ["t3", "t4"] },
    { chu: "Nhiều địa phương đẩy mạnh thâm canh tăng vụ, bảo đảm lương thực thiết yếu." },
    { chu: "Riêng năm 1968, hơn 14 vạn cán bộ, chiến sĩ từ miền Bắc vào Nam.", hien: ["kq"] }
  ]
},
b14c3: {
  vat: {
    c1: { x: 18, y: 14, w: 31, t: "Núi Thành", s: "5/1965" },
    c2: { x: 50, y: 14, w: 30, t: "Vạn Tường", s: "8/1965", mau: "cam" },
    c3: { x: 82, y: 14, w: 31, t: "Plâyme", s: "11/1965" },
    td: { x: 26, y: 50, w: 46, t: "Mũi “tìm diệt”", s: "quân giải phóng", mau: "mo" },
    bd: { x: 75, y: 50, w: 44, t: "Mũi “bình định”", s: "nông thôn", mau: "mo" },
    kq: { x: 50, y: 85, w: 90, t: "Hai mùa khô, Mỹ đều thất bại", s: "Đảng bám dân, dân bám đất", mau: "xanh" }
  },
  buoc: [
    { chu: "Tháng 5/1965, ta thắng quân Mỹ ở Núi Thành.", hien: ["c1"] },
    { hoi: "Chiến thắng nào, tháng 8/1965, làm dâng lên cao trào “đánh Mỹ, diệt ngụy”?", lc: ["Ấp Bắc", "Plâyme", "Vạn Tường"], dung: 2, mo: "Ấp Bắc là năm 1963, thời Chiến tranh đặc biệt.", hien: ["c2", "c3"] },
    { chu: "Trong hai mùa khô, Mỹ dùng hai gọng kìm: “tìm diệt” và “bình định”.", hien: ["td", "bd"] },
    { chu: "Ta giữ phương châm “bốn bám”: Đảng bám dân, dân bám đất, bộ đội du kích bám địch, cấp trên bám cấp dưới.", hien: ["kq"] },
    { chu: "Tháng 1/1967, Trung ương mở thêm mặt trận ngoại giao: vừa đánh, vừa đàm." }
  ]
},
b14c4: {
  vat: {
    mt: { x: 50, y: 13, w: 90, t: "Tết Mậu Thân 1968", s: "đánh đồng loạt vào các đô thị", mau: "cam" },
    t1: { x: 26, y: 50, w: 46, t: "Thắng lợi", s: "Mỹ phải đàm phán, ngừng ném bom", mau: "xanh" },
    t2: { x: 75, y: 50, w: 44, t: "Hạn chế", s: "chủ quan, tổn thất lớn", mau: "mo" },
    cb: { x: 50, y: 87, w: 90, t: "“Chiến tranh cục bộ” phá sản", mau: "xanh" }
  },
  buoc: [
    { chu: "Đêm 30 rạng ngày 31/1/1968, ta tiến công đồng loạt trên toàn miền Nam.", hien: ["mt"] },
    { chu: "Chiến lược Chiến tranh cục bộ phá sản. Mỹ chấp nhận đàm phán từ ngày 13/5/1968.", hien: ["cb", "t1"] },
    { hoi: "Mỹ thu hẹp việc ném bom miền Bắc theo thứ tự nào?", lc: ["Hạn chế từ vĩ tuyến 20 trở ra, rồi ngừng hoàn toàn", "Ngừng ở các đô thị, rồi ngừng ở nông thôn"], dung: 0, mo: "Bước đầu là ngày 31/3/1968, ngừng hoàn toàn từ ngày 1/11/1968." },
    { chu: "Nhưng ta đã chủ quan khi đánh giá tình hình, tiếp tục đánh vào đô thị khi không còn bất ngờ.", hien: ["t2"] },
    { chu: "Cách mạng miền Nam bị tổn thất lớn, có lúc lâm vào khó khăn nghiêm trọng." }
  ]
},
b14c5: {
  vat: {
    r: { x: 21, y: 15, w: 38, t: "Quân Mỹ", s: "rút dần", mau: "mo" },
    v: { x: 79, y: 15, w: 38, t: "Quân Sài Gòn", s: "thay thế", mau: "mo" },
    c1: { x: 18, y: 51, w: 31, t: "1970", s: "Cánh đồng Chum" },
    c2: { x: 50, y: 51, w: 30, t: "1971", s: "Lam Sơn 719", mau: "cam" },
    c3: { x: 82, y: 51, w: 31, t: "1972", s: "Xuân - Hè, Trị - Thiên", mau: "cam" },
    kq: { x: 50, y: 87, w: 90, t: "Lấy nông thôn làm hướng tiến công chính", mau: "xanh" }
  },
  day: [["m1", "r", "v"]],
  buoc: [
    { chu: "Mỹ rút dần quân về nước, rút đến đâu quân đội Sài Gòn thay đến đó.", hien: ["r", "v", "m1"] },
    { chu: "Năm 1970, Trung ương chủ trương lấy nông thôn làm hướng tiến công chính, đẩy lùi “bình định”.", hien: ["kq"] },
    { chu: "Đầu năm 1970, Mỹ và quân Vàng Pao lấn chiếm Cánh đồng Chum ở Lào. Liên quân Lào - Việt đánh bại.", hien: ["c1"] },
    { hoi: "Năm 1971, ta cùng quân dân Lào đánh bại cuộc hành quân nào ở Đường 9 - Nam Lào?", lc: ["Lam Sơn 719", "Toàn thắng 1/1971"], dung: 0, mo: "“Toàn thắng 1/1971” đánh vào Đông - Bắc Campuchia.", hien: ["c2"] },
    { chu: "Xuân - Hè năm 1972, ta mở cuộc tiến công chiến lược, hướng chủ yếu là Trị - Thiên.", hien: ["c3"] }
  ]
},
b14c6: {
  vat: {
    b5: { x: 50, y: 13, w: 90, t: "12 ngày đêm cuối năm 1972", s: "“Điện Biên Phủ trên không”", mau: "cam" },
    pr: { x: 50, y: 45, w: 70, t: "Hiệp định Paris", s: "27/1/1973", mau: "cam" },
    cv: { x: 26, y: 81, w: 46, t: "Cửa Việt", s: "bị chiếm ngay đêm đó", mau: "mo" },
    qd: { x: 75, y: 81, w: 44, t: "Quân đoàn chủ lực", s: "từ 10/1973", mau: "xanh" }
  },
  day: [["m1", "b5", "pr"]],
  buoc: [
    { chu: "Cuối năm 1972, Mỹ rải bom B.52 xuống Hà Nội, Hải Phòng trong 12 ngày đêm. Miền Bắc đánh thắng.", hien: ["b5"] },
    { chu: "Mỹ phải trở lại bàn đàm phán, ký Hiệp định Paris ngày 27/1/1973.", hien: ["pr", "m1"] },
    { hoi: "Sau khi ký, chính quyền Sài Gòn làm gì?", lc: ["Thi hành nghiêm túc", "Chiếm ngay cảng Cửa Việt, lấn chiếm vùng giải phóng"], dung: 1, mo: "Việc này xảy ra ngay đêm 27/1/1973.", hien: ["cv"] },
    { chu: "Tháng 7/1973, Hội nghị Trung ương 21 khẳng định con đường bạo lực cách mạng." },
    { chu: "Từ tháng 10/1973, ta lập các quân đoàn chủ lực.", hien: ["qd"] }
  ]
},
b14c7: {
  vat: {
    kh: { x: 50, y: 12, w: 90, t: "Kế hoạch hai năm 1975-1976", s: "thời cơ đến thì xong ngay trong năm 1975" },
    c1: { x: 18, y: 49, w: 31, t: "Tây Nguyên", s: "từ 10/3", mau: "cam" },
    c2: { x: 50, y: 49, w: 30, t: "Huế, Đà Nẵng", s: "21 - 29/3", mau: "cam" },
    c3: { x: 82, y: 49, w: 31, t: "Hồ Chí Minh", s: "26 - 30/4", mau: "cam" },
    kq: { x: 50, y: 85, w: 90, t: "30/4/1975", s: "giải phóng Sài Gòn", mau: "xanh" }
  },
  buoc: [
    { chu: "Đầu năm 1975, Bộ Chính trị đã có kế hoạch hai năm, kèm phương án nhanh nếu thời cơ đến.", hien: ["kh"] },
    { hoi: "Chiến dịch nào mở đầu cuộc Tổng tiến công mùa Xuân 1975?", lc: ["Huế - Đà Nẵng", "Tây Nguyên", "Hồ Chí Minh"], dung: 1, mo: "Mở màn bằng trận đánh vào thị xã Buôn Ma Thuột ngày 10/3/1975.", hien: ["c1"] },
    { chu: "Ngày 18/3, quyết định giải phóng miền Nam trong năm 1975. Ngày 25/3, xác định phải trước mùa mưa." },
    { chu: "Huế giải phóng ngày 26/3, Đà Nẵng ngày 29/3.", hien: ["c2"] },
    { chu: "Ngày 26/4, Chiến dịch Hồ Chí Minh bắt đầu. Ngày 30/4/1975, Sài Gòn được giải phóng.", hien: ["c3", "kq"] }
  ]
},
b14c8: {
  vat: {
    hp: { x: 26, y: 15, w: 46, t: "Miền Bắc", s: "80% bộ đội chủ lực, 70% vũ khí và lương thực", mau: "cam" },
    tt: { x: 75, y: 15, w: 44, t: "Miền Nam", s: "trực tiếp chiến đấu", mau: "cam" },
    kn: { x: 50, y: 51, w: 90, t: "Kỷ nguyên hòa bình, thống nhất", s: "cả nước đi lên chủ nghĩa xã hội", mau: "xanh" },
    hc: { x: 50, y: 86, w: 90, t: "Hạn chế", s: "có lúc nóng vội, chủ quan, duy ý chí", mau: "mo" }
  },
  buoc: [
    { chu: "Hậu phương miền Bắc bảo đảm 80% bộ đội chủ lực, 70% vũ khí và lương thực cho miền Nam.", hien: ["hp", "tt"] },
    { chu: "Thắng lợi năm 1975 kết thúc cách mạng dân tộc dân chủ nhân dân trên cả nước.", hien: ["kn"] },
    { hoi: "Vì sao chỉ nói tới thắng lợi quân sự là chưa đủ?", lc: ["Vì còn có hậu phương, đường lối, ngoại giao và sự ủng hộ quốc tế", "Vì thắng lợi chỉ nhờ viện trợ"], dung: 0, mo: "Bài học của sách là phương pháp cách mạng tổng hợp, sức mạnh toàn dân." },
    { chu: "Sách cũng nêu hạn chế: có lúc đánh giá chưa đầy đủ, nóng vội, chủ quan, duy ý chí.", hien: ["hc"] }
  ]
},
b1c1: {
  vat: {
    dt: { x: 50, y: 13, w: 90, t: "Lịch sử dân tộc", s: "rộng hơn nhiều, mọi lĩnh vực", mau: "mo" },
    ld: { x: 50, y: 42, w: 66, t: "Lịch sử Đảng", s: "một bộ phận", mau: "cam" },
    a: { x: 26, y: 69, w: 46, t: "Sự kiện" },
    c: { x: 75, y: 69, w: 46, t: "Cương lĩnh, đường lối" },
    d: { x: 26, y: 90, w: 46, t: "Chỉ đạo thực tiễn" },
    e: { x: 75, y: 90, w: 46, t: "Xây dựng Đảng" }
  },
  day: [["m1", "dt", "ld"]],
  buoc: [
    { chu: "Lịch sử dân tộc gồm mọi hoạt động của dân tộc Việt Nam, cả trước và sau khi có Đảng.", hien: ["dt"] },
    { hoi: "Vậy sự kiện lịch sử Đảng nằm ở đâu?", lc: ["Tách riêng khỏi lịch sử dân tộc", "Là một bộ phận của lịch sử dân tộc", "Bao trùm cả lịch sử dân tộc"], dung: 1, mo: "Đó là những sự kiện gắn trực tiếp với sự lãnh đạo của Đảng.", hien: ["ld", "m1"] },
    { chu: "Môn học xem xét các sự kiện, và cương lĩnh, đường lối, chủ trương của Đảng.", hien: ["a", "c"] },
    { chu: "Không dừng ở văn bản: còn xem đã chỉ đạo, tổ chức thực hiện ra sao, và Đảng tự xây dựng mình thế nào.", hien: ["d", "e"] }
  ]
},
b1c2: {
  vat: {
    a: { x: 17, y: 17, w: 31, t: "2/1930", s: "Chánh cương, Sách lược vắn tắt" },
    b: { x: 50, y: 17, w: 31, t: "10/1930", s: "Luận cương chính trị" },
    c: { x: 83, y: 17, w: 31, t: "2/1951", s: "Chính cương" },
    d: { x: 26, y: 54, w: 47, t: "6/1991", s: "Cương lĩnh xây dựng đất nước" },
    e: { x: 75, y: 54, w: 46, t: "Năm 2011", s: "bổ sung, phát triển" },
    g: { x: 50, y: 87, w: 92, t: "Độc lập dân tộc và chủ nghĩa xã hội", s: "đường lối chung, xuyên suốt", mau: "cam" }
  },
  buoc: [
    { chu: "Năm 1930 có hai văn kiện: Chánh cương, Sách lược vắn tắt, rồi Luận cương chính trị.", hien: ["a", "b"] },
    { chu: "Năm 1951 có Chính cương của Đảng Lao động Việt Nam.", hien: ["c"] },
    { hoi: "Tính tới năm 2011, Đảng có mấy lần ban hành cương lĩnh hoặc văn bản có tính cương lĩnh?", lc: ["Bốn lần", "Năm lần", "Sáu lần"], dung: 1, mo: "Hai lần sau là năm 1991 và bản bổ sung, phát triển năm 2011.", hien: ["d", "e"] },
    { chu: "Xuyên suốt tất cả là một đường lối: độc lập dân tộc gắn liền với chủ nghĩa xã hội.", hien: ["g"] }
  ]
},
b1c3: {
  vat: {
    a: { x: 26, y: 18, w: 47, t: "Chính trị", s: "cương lĩnh, đường lối", mau: "cam" },
    c: { x: 75, y: 18, w: 46, t: "Tư tưởng", s: "nền tảng, nhận thức" },
    d: { x: 26, y: 55, w: 47, t: "Tổ chức", s: "bộ máy, cán bộ, đảng viên", mau: "xanh" },
    e: { x: 75, y: 55, w: 46, t: "Đạo đức", s: "phẩm chất, lối sống" },
    g: { x: 50, y: 89, w: 92, t: "Nâng cao năng lực lãnh đạo", mau: "mo" }
  },
  buoc: [
    { chu: "Xây dựng Đảng về chính trị là xây dựng cương lĩnh, đường lối đúng, rồi tổ chức thực hiện.", hien: ["a"] },
    { chu: "Về tư tưởng là truyền bá, vận dụng, bổ sung, bảo vệ nền tảng tư tưởng, tạo thống nhất nhận thức.", hien: ["c"] },
    { hoi: "Củng cố bộ máy và xây dựng đội ngũ cán bộ, đảng viên thuộc mặt nào?", lc: ["Tư tưởng", "Tổ chức", "Đạo đức"], dung: 1, mo: "Cứ thấy bộ máy và đội ngũ thì nghĩ tới tổ chức.", hien: ["d"] },
    { chu: "Về đạo đức là giáo dục, rèn luyện theo các chuẩn mực đạo đức cách mạng.", hien: ["e"] },
    { chu: "Cả bốn mặt đều để Đảng đủ sức lãnh đạo.", hien: ["g"] }
  ]
},
b1c4: {
  vat: {
    a: { x: 17, y: 16, w: 31, t: "Nhận thức", s: "hiểu đúng", mau: "cam" },
    c: { x: 50, y: 16, w: 31, t: "Giáo dục", s: "lý tưởng", mau: "cam" },
    d: { x: 83, y: 16, w: 31, t: "Dự báo", s: "và phê phán", mau: "cam" },
    e: { x: 50, y: 50, w: 92, t: "Bốn nhiệm vụ", s: "đường lối, tiến trình, tổng kết, tổ chức đảng", mau: "xanh" },
    k: { x: 25, y: 85, w: 42, t: "Kinh nghiệm", s: "một giai đoạn" },
    h: { x: 76, y: 85, w: 42, t: "Bài học", s: "khái quát cao hơn" }
  },
  day: [["m1", "k", "h"]],
  buoc: [
    { chu: "Chức năng đầu tiên là nhận thức: hiểu đầy đủ, khách quan về quá trình lãnh đạo của Đảng.", hien: ["a"] },
    { chu: "Thứ hai là giáo dục: lòng yêu nước, ý chí tự lực, tự cường, lý tưởng cách mạng.", hien: ["c"] },
    { chu: "Thứ ba là dự báo và phê phán: hiểu quá khứ để đoán xu hướng, và phê phán cái sai.", hien: ["d"] },
    { hoi: "Khoa học Lịch sử Đảng có mấy nhiệm vụ?", lc: ["Ba", "Bốn", "Năm"], dung: 1, mo: "Ba là số chức năng. Nhiệm vụ thì có bốn.", hien: ["e"] },
    { chu: "Kinh nghiệm gắn với một sự kiện, giai đoạn. Bài học khái quát cao hơn, cho cả thời kỳ lâu dài.", hien: ["k", "h", "m1"] }
  ]
},
b1c5: {
  vat: {
    g: { x: 50, y: 14, w: 92, t: "Phương pháp luận", s: "duy vật biện chứng, duy vật lịch sử", mau: "xanh" },
    a: { x: 26, y: 49, w: 47, t: "Phương pháp lịch sử", s: "tái hiện diễn biến", mau: "cam" },
    c: { x: 75, y: 49, w: 46, t: "Phương pháp logic", s: "bản chất, quy luật", mau: "cam" },
    d: { x: 50, y: 85, w: 92, t: "Phương pháp khác", s: "tổng kết thực tiễn, so sánh, làm việc nhóm" }
  },
  day: [["m1", "g", "a"], ["m2", "g", "c"]],
  buoc: [
    { chu: "Nền tảng là chủ nghĩa duy vật biện chứng và chủ nghĩa duy vật lịch sử.", hien: ["g"] },
    { chu: "Phương pháp lịch sử dựng lại sự việc theo thời gian, đủ tên đất, tên người.", hien: ["a", "m1"] },
    { hoi: "Muốn tìm bản chất và quy luật thì cần thêm phương pháp nào?", lc: ["Phương pháp logic", "Phương pháp ghi nhớ", "Phương pháp thống kê"], dung: 0, mo: "Logic bỏ đi yếu tố ngẫu nhiên để thấy cái tất yếu.", hien: ["c", "m2"] },
    { chu: "Ngoài ra còn tổng kết thực tiễn, so sánh và làm việc nhóm.", hien: ["d"] }
  ]
},
b15c1: {
  vat: {
    mb: { x: 26, y: 15, w: 47, t: "Miền Bắc", s: "Việt Nam Dân chủ Cộng hòa" },
    mn: { x: 75, y: 15, w: 46, t: "Miền Nam", s: "Cộng hòa miền Nam Việt Nam" },
    hn: { x: 50, y: 52, w: 92, t: "Hội nghị Trung ương 24, 9/1975", s: "hoàn thành thống nhất nước nhà", mau: "cam" },
    ht: { x: 50, y: 86, w: 92, t: "Hiệp thương chính trị", s: "Sài Gòn, 15 - 21/11/1975", mau: "xanh" }
  },
  day: [["m1", "mb", "hn"], ["m2", "mn", "hn"], ["m3", "hn", "ht"]],
  buoc: [
    { chu: "Sau mùa Xuân 1975, ở hai miền vẫn tồn tại hai nhà nước với hai chính phủ.", hien: ["mb", "mn"] },
    { hoi: "Hội nghị Trung ương 24 đặt việc nào lên trước?", lc: ["Xây xong cơ sở vật chất rồi mới thống nhất", "Hoàn thành thống nhất nước nhà về mặt Nhà nước"], dung: 1, mo: "Thống nhất càng sớm thì sức mạnh cả nước càng được phát huy nhanh.", hien: ["hn", "m1", "m2"] },
    { chu: "Tháng 11/1975, đại biểu hai miền họp Hiệp thương chính trị tại Sài Gòn.", hien: ["ht", "m3"] },
    { chu: "Hội nghị nhất trí sớm tổ chức Tổng tuyển cử để bầu Quốc hội chung cho cả nước." }
  ]
},
b15c2: {
  vat: {
    ct: { x: 50, y: 13, w: 92, t: "Chỉ thị 228-CT/TW", s: "3/1/1976, bốn nguyên tắc bầu cử" },
    a: { x: 26, y: 48, w: 47, t: "Miền Bắc", s: "cử 11 đại biểu" },
    c: { x: 75, y: 48, w: 46, t: "Miền Nam", s: "cử 11 đại biểu" },
    bc: { x: 50, y: 85, w: 92, t: "Tổng tuyển cử", s: "25/4/1976, trên 23 triệu cử tri", mau: "cam" }
  },
  day: [["m1", "a", "bc"], ["m2", "c", "bc"]],
  buoc: [
    { chu: "Đầu năm 1976, Bộ Chính trị ra chỉ thị: phổ thông, bình đẳng, trực tiếp và bỏ phiếu kín.", hien: ["ct"] },
    { hoi: "Hội đồng bầu cử toàn quốc lấy đại biểu hai miền theo cách nào?", lc: ["Theo số dân mỗi miền", "Mỗi miền cử số đại biểu ngang nhau", "Miền Bắc cử toàn bộ"], dung: 1, mo: "Tổng cộng 22 người, mỗi miền 11 người.", hien: ["a", "c"] },
    { chu: "Ngày 25/4/1976, trên 23 triệu cử tri đi bầu Quốc hội chung.", hien: ["bc", "m1", "m2"] },
    { chu: "Tỷ lệ đi bầu cả nước đạt 98,77%." }
  ]
},
b15c3: {
  vat: {
    qh: { x: 50, y: 13, w: 92, t: "Quốc hội khóa VI, kỳ họp thứ nhất", s: "24/6 - 3/7/1976, Hà Nội", mau: "cam" },
    tn: { x: 50, y: 46, w: 92, t: "Cộng hòa Xã hội chủ nghĩa Việt Nam", s: "2/7/1976", mau: "xanh" },
    a: { x: 17, y: 82, w: 31, t: "Tôn Đức Thắng", s: "Chủ tịch nước" },
    c: { x: 50, y: 82, w: 31, t: "Trường Chinh", s: "Chủ tịch Quốc hội" },
    d: { x: 83, y: 82, w: 31, t: "Phạm Văn Đồng", s: "Thủ tướng" }
  },
  buoc: [
    { chu: "Ngày 24/6/1976, Quốc hội của nước Việt Nam thống nhất khai mạc tại Hà Nội.", hien: ["qh"] },
    { hoi: "Tên nước được đổi vào dịp nào?", lc: ["Ngay sau mùa Xuân 1975", "Tại kỳ họp Quốc hội, 2/7/1976", "Tại Đại hội IV, 12/1976"], dung: 1, mo: "Cùng ngày, Sài Gòn đổi tên thành Thành phố Hồ Chí Minh. Đại hội IV là dịp đổi tên Đảng.", hien: ["tn"] },
    { chu: "Quốc hội bầu bộ máy lãnh đạo chung của cả nước.", hien: ["a", "c", "d"] },
    { chu: "Nước nhà hoàn thành thống nhất về mặt Nhà nước." }
  ]
},
b15c4: {
  vat: {
    dh: { x: 50, y: 13, w: 92, t: "Đại hội IV, 12/1976", s: "Đảng Cộng sản Việt Nam", mau: "cam" },
    n: { x: 24, y: 48, w: 42, t: "Công nghiệp nặng", s: "ưu tiên hợp lý", mau: "xanh" },
    k: { x: 78, y: 48, w: 38, t: "Nông nghiệp", s: "và công nghiệp nhẹ: cơ sở" },
    hc: { x: 50, y: 85, w: 92, t: "Hạn chế: chủ trương nóng vội", s: "chỉ tiêu vượt quá khả năng thực tế", mau: "mo" }
  },
  day: [["m1", "k", "n"]],
  buoc: [
    { hoi: "Đại hội IV quyết định đổi tên gì?", lc: ["Tên nước", "Tên Đảng", "Tên thành phố Sài Gòn"], dung: 1, mo: "Đảng Lao động Việt Nam trở thành Đảng Cộng sản Việt Nam.", hien: ["dh"] },
    { chu: "Về kinh tế: ưu tiên công nghiệp nặng một cách hợp lý.", hien: ["n"] },
    { chu: "Cơ sở của nó là nông nghiệp và công nghiệp nhẹ.", hien: ["k", "m1"] },
    { chu: "Nhưng nhiều chỉ tiêu vượt quá khả năng. Sách gọi đó là những chủ trương nóng vội.", hien: ["hc"] }
  ]
},
b15c5: {
  vat: {
    b1: { x: 50, y: 13, w: 92, t: "Biên giới phía Bắc", s: "17/2/1979, từ Lai Châu đến Quảng Ninh", mau: "cam" },
    b2: { x: 50, y: 46, w: 70, t: "18/3/1979", s: "Trung Quốc rút hết quân" },
    n1: { x: 25, y: 84, w: 44, t: "Biên giới Tây Nam", s: "đánh đuổi Pôn Pốt", mau: "cam" },
    n2: { x: 77, y: 84, w: 42, t: "7/1/1979", s: "giải phóng Phnôm Pênh", mau: "xanh" }
  },
  day: [["m1", "n1", "n2"], ["m2", "b1", "b2"]],
  buoc: [
    { chu: "Cuối tháng 12/1978, quân Pôn Pốt tiến công quy mô lớn trên biên giới Tây Nam.", hien: ["n1"] },
    { hoi: "Ngày 7/1/1979 gắn với thắng lợi nào?", lc: ["Giải phóng Phnôm Pênh", "Giải phóng biên giới phía Bắc"], dung: 0, mo: "Quân tình nguyện Việt Nam phối hợp cùng quân dân Campuchia.", hien: ["n2", "m1"] },
    { chu: "Ngày 17/2/1979, Trung Quốc đưa hơn 60 vạn quân tấn công toàn tuyến biên giới phía Bắc.", hien: ["b1"] },
    { chu: "Quân dân ta kiên cường chiến đấu. Đến 18/3/1979, Trung Quốc rút hết quân về nước.", hien: ["b2", "m2"] }
  ]
},
b15c6: {
  vat: {
    h6: { x: 50, y: 13, w: 92, t: "Hội nghị Trung ương 6, 8/1979", s: "để sản xuất “bung ra”", mau: "cam" },
    nn: { x: 26, y: 48, w: 47, t: "Nông nghiệp", s: "Chỉ thị 100, 13/1/1981", mau: "xanh" },
    cn: { x: 75, y: 48, w: 46, t: "Công nghiệp", s: "Quyết định 25-CP, 26-CP", mau: "xanh" },
    tm: { x: 50, y: 85, w: 92, t: "Thương mại: “mua cao, bán cao”", s: "bù giá vào lương" }
  },
  day: [["m1", "h6", "nn"], ["m2", "h6", "cn"]],
  buoc: [
    { chu: "Quản lý tập trung quan liêu, thiếu căn cứ thực tế, đã kìm sản xuất lại." },
    { chu: "Tháng 8/1979, Hội nghị Trung ương 6 chủ trương phá bỏ rào cản cho sản xuất.", hien: ["h6"] },
    { hoi: "Chỉ thị 100 khoán sản phẩm tới đâu?", lc: ["Tới hộ gia đình xã viên", "Tới nhóm và người lao động", "Chỉ tới hợp tác xã"], dung: 1, mo: "Còn khoán tới hộ là Khoán 10, ra sau đó bảy năm.", hien: ["nn", "m1"] },
    { chu: "Trong công nghiệp, xí nghiệp được tự chủ hơn và trả lương theo sản phẩm.", hien: ["cn", "m2"] },
    { chu: "Trong thương mại, thí điểm mua cao, bán cao và bù giá vào lương.", hien: ["tm"] }
  ]
},
b15c7: {
  vat: {
    d4: { x: 25, y: 14, w: 43, t: "Đại hội IV", s: "ưu tiên công nghiệp nặng", mau: "mo" },
    d5: { x: 77, y: 14, w: 41, t: "Đại hội V", s: "sắp lại thứ tự", mau: "cam" },
    a: { x: 50, y: 46, w: 80, t: "Nông nghiệp", s: "mặt trận hàng đầu", mau: "xanh" },
    c: { x: 50, y: 71, w: 80, t: "Hàng tiêu dùng" },
    d: { x: 50, y: 90, w: 80, t: "Một số ngành công nghiệp nặng" }
  },
  day: [["m1", "d4", "d5"]],
  buoc: [
    { chu: "Đại hội IV ưu tiên công nghiệp nặng. Nhưng khủng hoảng ngày càng trầm trọng.", hien: ["d4"] },
    { hoi: "Đại hội V coi lĩnh vực nào là mặt trận hàng đầu?", lc: ["Công nghiệp nặng", "Nông nghiệp", "Thương nghiệp"], dung: 1, mo: "Đại hội coi trọng nông nghiệp và hàng tiêu dùng hơn trước đó.", hien: ["d5", "m1", "a"] },
    { chu: "Tiếp theo là hàng tiêu dùng, rồi một số ngành công nghiệp nặng quan trọng.", hien: ["c", "d"] }
  ]
},
b15c8: {
  vat: {
    a: { x: 16, y: 17, w: 28, t: "Lần 1", s: "sản xuất bung ra, 8/1979", mau: "mo" },
    c: { x: 50, y: 17, w: 28, t: "Lần 2", s: "giá - lương - tiền, 6/1985", mau: "cam" },
    d: { x: 84, y: 17, w: 28, t: "Lần 3", s: "quan điểm kinh tế, 8/1986", mau: "cam" },
    e: { x: 50, y: 56, w: 92, t: "Cơ chế một giá, trả lương bằng tiền", s: "xóa bao cấp, chuyển sang hạch toán kinh doanh" },
    g: { x: 50, y: 88, w: 92, t: "Kinh tế nhiều thành phần", s: "mở đường cho đường lối đổi mới", mau: "xanh" }
  },
  buoc: [
    { chu: "Đột phá thứ nhất là cho sản xuất bung ra, năm 1979.", hien: ["a"] },
    { hoi: "Đột phá thứ hai, tháng 6/1985, chọn khâu nào?", lc: ["Giá - lương - tiền", "Khoán sản phẩm", "Đầu tư nước ngoài"], dung: 0, mo: "Hội nghị Trung ương 8 khóa V muốn xóa bỏ cơ chế tập trung quan liêu, bao cấp.", hien: ["c"] },
    { chu: "Thực hiện một giá, trả lương bằng tiền có hàng hóa bảo đảm. Nhưng khi tổ chức thực hiện lại mắc sai lầm.", hien: ["e"] },
    { chu: "Tháng 8/1986, Bộ Chính trị kết luận về quan điểm kinh tế. Đó là đột phá thứ ba.", hien: ["d"] },
    { chu: "Thừa nhận kinh tế nhiều thành phần là một bước quyết định cho sự ra đời của đường lối đổi mới.", hien: ["g"] }
  ]
},
b16c1: {
  vat: {
    dh: { x: 50, y: 13, w: 92, t: "Đại hội VI, 12/1986", s: "khởi xướng đổi mới toàn diện", mau: "cam" },
    a: { x: 26, y: 48, w: 47, t: "1. Lấy dân làm gốc", mau: "xanh" },
    c: { x: 75, y: 48, w: 46, t: "2. Tôn trọng quy luật khách quan" },
    d: { x: 26, y: 83, w: 47, t: "3. Sức mạnh dân tộc và thời đại" },
    e: { x: 75, y: 83, w: 46, t: "4. Xây dựng Đảng ngang tầm" }
  },
  buoc: [
    { chu: "Đại hội VI nói rõ những sai lầm nghiêm trọng và kéo dài của giai đoạn trước.", hien: ["dh"] },
    { hoi: "Bài học đầu tiên Đại hội rút ra là gì?", lc: ["Lấy dân làm gốc", "Ưu tiên công nghiệp nặng", "Mở rộng đối ngoại"], dung: 0, mo: "Quán triệt trong toàn bộ hoạt động của Đảng.", hien: ["a"] },
    { chu: "Hai là xuất phát từ thực tế, tôn trọng và hành động theo quy luật khách quan.", hien: ["c"] },
    { chu: "Ba là kết hợp sức mạnh dân tộc với sức mạnh thời đại. Bốn là xây dựng Đảng ngang tầm.", hien: ["d", "e"] }
  ]
},
b16c2: {
  vat: {
    td: { x: 50, y: 13, w: 92, t: "Trước hết là tư duy kinh tế", s: "kết hợp kế hoạch với thị trường", mau: "cam" },
    a: { x: 17, y: 49, w: 31, t: "Lương thực", s: "thực phẩm", mau: "xanh" },
    c: { x: 50, y: 49, w: 31, t: "Hàng", s: "tiêu dùng", mau: "xanh" },
    d: { x: 83, y: 49, w: 31, t: "Hàng", s: "xuất khẩu", mau: "xanh" },
    hc: { x: 50, y: 86, w: 92, t: "Hạn chế", s: "chưa gỡ được rối ren trong phân phối lưu thông", mau: "mo" }
  },
  buoc: [
    { hoi: "Đại hội VI đổi mới tư duy ở lĩnh vực nào trước hết?", lc: ["Kinh tế", "Quốc phòng", "Đối ngoại"], dung: 0, mo: "Đổi mới là toàn diện, nhưng trước hết là tư duy kinh tế.", hien: ["td"] },
    { chu: "Đại hội đặc biệt chú trọng ba chương trình kinh tế lớn.", hien: ["a", "c", "d"] },
    { chu: "Nhiều thành phần kinh tế cùng phát triển. Cơ chế tập trung quan liêu, bao cấp phải xóa bỏ." },
    { chu: "Điều chưa làm được: giải pháp hiệu quả cho phân phối lưu thông.", hien: ["hc"] }
  ]
},
b16c3: {
  vat: {
    a: { x: 26, y: 14, w: 47, t: "Khoán 10, 4/1988", s: "đến nhóm hộ, hộ xã viên", mau: "cam" },
    c: { x: 75, y: 14, w: 46, t: "Doanh nghiệp", s: "tự chủ, từ 11/1987" },
    d: { x: 50, y: 49, w: 92, t: "Cuối năm 1988", s: "xóa bỏ phân phối theo tem phiếu" },
    n: { x: 25, y: 85, w: 42, t: "Năm 1988", s: "nhập hơn 45 vạn tấn gạo", mau: "mo" },
    x: { x: 76, y: 85, w: 42, t: "Năm 1989", s: "xuất khẩu 1,2 triệu tấn", mau: "xanh" }
  },
  day: [["m1", "n", "x"]],
  buoc: [
    { chu: "Năm 1988, nước ta còn phải nhập hơn 45 vạn tấn gạo.", hien: ["n"] },
    { hoi: "Khoán 10 khác Chỉ thị 100 ở đâu?", lc: ["Khoán đến nhóm hộ và hộ xã viên", "Bỏ hẳn hợp tác xã", "Chỉ áp dụng cho công nghiệp"], dung: 0, mo: "Hộ gia đình xã viên trở thành đơn vị nhận khoán.", hien: ["a"] },
    { chu: "Doanh nghiệp được trao quyền tự chủ. Luật Đầu tư nước ngoài có hiệu lực từ ngày 1/1/1988.", hien: ["c"] },
    { chu: "Cuối năm 1988, chế độ phân phối theo tem phiếu bị xóa bỏ.", hien: ["d"] },
    { chu: "Năm 1989, lương thực đủ dùng, có dự trữ, và xuất khẩu 1,2 triệu tấn gạo.", hien: ["x", "m1"] }
  ]
},
b16c4: {
  vat: {
    lx: { x: 26, y: 15, w: 47, t: "Liên Xô, Đông Âu", s: "biến động phức tạp", mau: "mo" },
    my: { x: 75, y: 15, w: 46, t: "Mỹ", s: "vẫn cấm vận", mau: "mo" },
    h6: { x: 26, y: 51, w: 47, t: "3/1989", s: "hệ thống chính trị", mau: "xanh" },
    h8: { x: 75, y: 51, w: 46, t: "3/1990", s: "Nghị quyết 8A, 8B", mau: "xanh" },
    dn: { x: 50, y: 86, w: 92, t: "Thêm bạn, bớt thù", s: "giữ vững hòa bình để xây dựng đất nước", mau: "cam" }
  },
  buoc: [
    { chu: "Liên Xô và Đông Âu biến động, quan hệ kinh tế với nước ta bị thu hẹp.", hien: ["lx"] },
    { chu: "Trong khi đó, Mỹ vẫn cấm vận kinh tế.", hien: ["my"] },
    { chu: "Tháng 3/1989, Trung ương chính thức dùng khái niệm hệ thống chính trị và nêu các nguyên tắc chỉ đạo đổi mới.", hien: ["h6"] },
    { chu: "Tháng 3/1990 có hai nghị quyết: về tình hình các nước xã hội chủ nghĩa, và về công tác quần chúng.", hien: ["h8"] },
    { hoi: "Đối ngoại thời kỳ này theo phương châm nào?", lc: ["Thêm bạn, bớt thù", "Chỉ quan hệ với các nước xã hội chủ nghĩa"], dung: 0, mo: "Mở rộng quan hệ, giữ vững hòa bình để xây dựng và bảo vệ Tổ quốc.", hien: ["dn"] }
  ]
},
b16c5: {
  vat: {
    dh: { x: 50, y: 13, w: 92, t: "Đại hội VII, 6/1991", s: "Cương lĩnh năm 1991", mau: "cam" },
    a: { x: 17, y: 48, w: 31, t: "5", s: "bài học" },
    c: { x: 50, y: 48, w: 31, t: "6", s: "đặc trưng", mau: "xanh" },
    d: { x: 83, y: 48, w: 31, t: "7", s: "phương hướng" },
    k: { x: 50, y: 84, w: 92, t: "Do nhân dân lao động làm chủ", s: "đặc trưng đầu tiên" }
  },
  buoc: [
    { chu: "Đại hội VII tổng kết hơn 60 năm Đảng lãnh đạo cách mạng và thông qua Cương lĩnh.", hien: ["dh"] },
    { chu: "Cương lĩnh nêu 5 bài học lớn.", hien: ["a"] },
    { hoi: "Cương lĩnh năm 1991 nêu mấy đặc trưng của xã hội xã hội chủ nghĩa?", lc: ["5", "6", "8"], dung: 1, mo: "Năm 1991 là 6 đặc trưng. Cương lĩnh năm 2011 bổ sung thêm 2.", hien: ["c"] },
    { chu: "Để đi tới đó có 7 phương hướng lớn.", hien: ["d"] },
    { chu: "Đặc trưng đầu tiên viết: do nhân dân lao động làm chủ. Hãy nhớ câu này để so với Cương lĩnh năm 2011.", hien: ["k"] }
  ]
},
b16c6: {
  vat: {
    cl: { x: 50, y: 13, w: 92, t: "Chiến lược đến năm 2000", s: "văn kiện đầu tiên có tầm nhìn 10 năm", mau: "cam" },
    a: { x: 24, y: 48, w: 40, t: "Năm 1990", s: "mốc so sánh" },
    c: { x: 77, y: 48, w: 40, t: "Năm 2000", s: "gấp đôi", mau: "xanh" },
    tt: { x: 50, y: 84, w: 92, t: "Nền tảng tư tưởng", s: "chủ nghĩa Mác - Lênin và tư tưởng Hồ Chí Minh" }
  },
  day: [["m1", "a", "c"]],
  buoc: [
    { chu: "Đại hội VII lần đầu thông qua một chiến lược có tầm nhìn 10 năm.", hien: ["cl"] },
    { hoi: "Tổng sản phẩm trong nước năm 2000 phải gấp đôi năm nào?", lc: ["Năm 1986", "Năm 1990", "Năm 1995"], dung: 1, mo: "Mốc so sánh là năm 1990, ngay trước Đại hội VII.", hien: ["a", "c", "m1"] },
    { chu: "Đây cũng là lần đầu tiên Đảng giương cao ngọn cờ tư tưởng Hồ Chí Minh.", hien: ["tt"] },
    { chu: "Tháng 4/1992, Quốc hội thông qua Hiến pháp mới." }
  ]
},
b16c7: {
  vat: {
    tq: { x: 17, y: 15, w: 31, t: "Trung Quốc", s: "11/1991", mau: "cam" },
    as: { x: 50, y: 15, w: 31, t: "ASEAN", s: "thành viên đầy đủ", mau: "cam" },
    my: { x: 83, y: 15, w: 31, t: "Hoa Kỳ", s: "7/1995", mau: "cam" },
    dk: { x: 50, y: 51, w: 92, t: "Nghị quyết 07, 17/11/1993", s: "mục tiêu chung làm điểm tương đồng", mau: "xanh" },
    a: { x: 25, y: 86, w: 42, t: "Lạm phát 1991", s: "67,1%", mau: "mo" },
    c: { x: 76, y: 86, w: 42, t: "Lạm phát 1995", s: "12,7%" }
  },
  day: [["m1", "a", "c"]],
  buoc: [
    { chu: "Tháng 11/1991, Việt Nam và Trung Quốc bình thường hóa quan hệ.", hien: ["tq"] },
    { hoi: "Năm 1995, Việt Nam bình thường hóa quan hệ với nước nào?", lc: ["Liên Xô", "Hoa Kỳ", "Lào"], dung: 1, mo: "Tháng 7/1995. Việt Nam cũng trở thành thành viên đầy đủ của ASEAN.", hien: ["my", "as"] },
    { chu: "Trong nước, Nghị quyết 07 kêu gọi xóa bỏ định kiến, mặc cảm, hận thù, hướng về tương lai.", hien: ["dk"] },
    { chu: "Lạm phát giảm mạnh, nhiều mục tiêu chủ yếu của kế hoạch 5 năm hoàn thành vượt mức.", hien: ["a", "c", "m1"] }
  ]
},
b16c8: {
  vat: {
    g: { x: 50, y: 50, w: 44, t: "Tác động lẫn nhau", mau: "cam" },
    a: { x: 25, y: 15, w: 46, t: "Tụt hậu", s: "xa hơn về kinh tế" },
    c: { x: 75, y: 15, w: 46, t: "Chệch hướng", s: "xã hội chủ nghĩa" },
    d: { x: 25, y: 85, w: 46, t: "Tham nhũng", s: "và tệ quan liêu" },
    e: { x: 75, y: 85, w: 46, t: "Thế lực thù địch", s: "“diễn biến hòa bình”" }
  },
  day: [["m1", "a", "g"], ["m2", "c", "g"], ["m3", "d", "g"], ["m4", "e", "g"]],
  buoc: [
    { chu: "Tháng 1/1994, lần đầu tiên Đảng tổ chức hội nghị giữa nhiệm kỳ." },
    { hoi: "Hội nghị nêu mấy nguy cơ?", lc: ["Ba", "Bốn", "Năm"], dung: 1, mo: "Nguy cơ nêu đầu tiên là tụt hậu xa hơn về kinh tế.", hien: ["a"] },
    { chu: "Tiếp theo là nguy cơ chệch hướng xã hội chủ nghĩa.", hien: ["c"] },
    { chu: "Rồi nạn tham nhũng và tệ quan liêu, và “diễn biến hòa bình”.", hien: ["d", "e"] },
    { chu: "Bốn nguy cơ liên quan mật thiết, tác động lẫn nhau.", hien: ["g", "m1", "m2", "m3", "m4"] }
  ]
},
b17c1: {
  vat: {
    a: { x: 26, y: 14, w: 47, t: "10 năm đổi mới", s: "ra khỏi khủng hoảng", mau: "mo" },
    c: { x: 75, y: 14, w: 46, t: "Một số mặt", s: "còn chưa vững chắc", mau: "mo" },
    dh: { x: 50, y: 49, w: 92, t: "Đẩy mạnh công nghiệp hóa, hiện đại hóa", s: "Đại hội VIII, 1996", mau: "cam" },
    d: { x: 50, y: 85, w: 92, t: "Cơ bản thành một nước công nghiệp", s: "mục tiêu đến năm 2020", mau: "xanh" }
  },
  day: [["m1", "a", "dh"], ["m2", "dh", "d"]],
  buoc: [
    { chu: "Đại hội VIII tổng kết 10 năm đổi mới: nước ta đã ra khỏi khủng hoảng.", hien: ["a"] },
    { chu: "Đồng thời nhìn nhận: một số mặt còn chưa vững chắc.", hien: ["c"] },
    { hoi: "Đại hội quyết định chuyển sang thời kỳ nào?", lc: ["Khôi phục kinh tế sau chiến tranh", "Đẩy mạnh công nghiệp hóa, hiện đại hóa", "Phát triển kinh tế số"], dung: 1, mo: "Vì tiền đề cho công nghiệp hóa đã cơ bản chuẩn bị xong.", hien: ["dh", "m1"] },
    { chu: "Đích phấn đấu: đến năm 2020 cơ bản trở thành một nước công nghiệp.", hien: ["d", "m2"] }
  ]
},
b17c2: {
  vat: {
    k: { x: 26, y: 15, w: 47, t: "Đổi mới kinh tế", s: "trọng tâm", mau: "cam" },
    c: { x: 75, y: 15, w: 46, t: "Đổi mới chính trị", s: "từng bước" },
    cn: { x: 50, y: 49, w: 92, t: "Phát huy nguồn lực con người", s: "yếu tố cơ bản để phát triển nhanh và bền vững", mau: "xanh" },
    a: { x: 26, y: 85, w: 47, t: "Khoa học, công nghệ", s: "là động lực" },
    d: { x: 75, y: 85, w: 46, t: "Hiệu quả kinh tế", s: "là chuẩn cơ bản" }
  },
  buoc: [
    { hoi: "Giữa đổi mới kinh tế và đổi mới chính trị, Đại hội VIII chọn cách nào?", lc: ["Chính trị đi trước", "Xong kinh tế mới tới chính trị", "Kết hợp ngay từ đầu, kinh tế là trọng tâm"], dung: 2, mo: "Chính trị đổi mới từng bước, song song với kinh tế.", hien: ["k", "c"] },
    { chu: "Về công nghiệp hóa, yếu tố cơ bản cho phát triển nhanh và bền vững là nguồn lực con người.", hien: ["cn"] },
    { chu: "Khoa học và công nghệ là động lực. Hiệu quả kinh tế là chuẩn để chọn phương án.", hien: ["a", "d"] }
  ]
},
b17c3: {
  vat: {
    a: { x: 17, y: 17, w: 31, t: "Trung ương 2", s: "giáo dục, khoa học, 12/1996", mau: "cam" },
    c: { x: 50, y: 17, w: 31, t: "Trung ương 3", s: "cán bộ, dân làm chủ, 6/1997", mau: "cam" },
    d: { x: 83, y: 17, w: 31, t: "Trung ương 5", s: "văn hóa, 7/1998", mau: "cam" },
    kh: { x: 50, y: 56, w: 92, t: "Khủng hoảng tài chính châu Á", s: "từ 7/1997", mau: "mo" },
    nl: { x: 50, y: 87, w: 92, t: "Phát huy tối đa nội lực", s: "coi trọng cả xuất khẩu và thị trường trong nước", mau: "xanh" }
  },
  day: [["m1", "kh", "nl"]],
  buoc: [
    { hoi: "Hội nghị Trung ương 2 (12/1996) coi điều gì là quốc sách hàng đầu?", lc: ["Công nghiệp nặng", "Giáo dục - đào tạo, khoa học và công nghệ", "Xuất khẩu"], dung: 1, mo: "Đó là nhân tố quyết định tăng trưởng kinh tế và phát triển xã hội.", hien: ["a"] },
    { chu: "Tháng 6/1997: phát huy quyền làm chủ của nhân dân, và Chiến lược cán bộ.", hien: ["c"] },
    { chu: "Từ tháng 7/1997, khủng hoảng tài chính xảy ra ở Đông Nam Á và châu Á.", hien: ["kh"] },
    { chu: "Trung ương chủ trương dựa vào nội lực, không coi nhẹ thị trường trong nước.", hien: ["nl", "m1"] },
    { chu: "Tháng 7/1998: nghị quyết về nền văn hóa tiên tiến, đậm đà bản sắc dân tộc.", hien: ["d"] }
  ]
},
b17c4: {
  vat: {
    mh: { x: 50, y: 14, w: 92, t: "Kinh tế thị trường định hướng xã hội chủ nghĩa", s: "mô hình kinh tế tổng quát", mau: "cam" },
    a: { x: 17, y: 50, w: 31, t: "Công nhân", mau: "xanh" },
    c: { x: 50, y: 50, w: 31, t: "Nông dân", mau: "xanh" },
    d: { x: 83, y: 50, w: 31, t: "Trí thức", mau: "xanh" },
    l: { x: 50, y: 84, w: 92, t: "Kết hợp hài hòa các lợi ích", s: "cá nhân, tập thể và xã hội" }
  },
  buoc: [
    { hoi: "Đại hội nào xác định kinh tế thị trường định hướng xã hội chủ nghĩa là mô hình tổng quát?", lc: ["Đại hội VI", "Đại hội IX", "Đại hội XI"], dung: 1, mo: "Đại hội IX, tháng 4/2001. Thị trường vận hành, Nhà nước quản lý.", hien: ["mh"] },
    { chu: "Đại đoàn kết toàn dân là động lực chủ yếu, dựa trên liên minh công nhân, nông dân và trí thức.", hien: ["a", "c", "d"] },
    { chu: "Các lợi ích cá nhân, tập thể và xã hội phải được kết hợp hài hòa.", hien: ["l"] },
    { chu: "Bỏ qua chế độ tư bản chủ nghĩa là việc rất khó khăn, nên phải đi qua nhiều chặng đường." }
  ]
},
b17c5: {
  vat: {
    tn: { x: 26, y: 14, w: 47, t: "Kinh tế tư nhân", s: "bộ phận cấu thành quan trọng", mau: "cam" },
    tt: { x: 75, y: 14, w: 46, t: "Kinh tế tập thể", s: "thể chế, tâm lý xã hội thuận lợi" },
    dd: { x: 26, y: 52, w: 47, t: "Đất đai", s: "sở hữu toàn dân" },
    qs: { x: 75, y: 52, w: 46, t: "Quyền sử dụng đất", s: "hàng hóa đặc biệt", mau: "xanh" },
    bv: { x: 50, y: 87, w: 92, t: "Chiến lược Bảo vệ Tổ quốc, 7/2003", s: "giữ vững môi trường hòa bình" }
  },
  buoc: [
    { chu: "Tháng 3/2002, Trung ương coi kinh tế tư nhân là bộ phận cấu thành quan trọng của nền kinh tế quốc dân.", hien: ["tn"] },
    { chu: "Kinh tế tập thể cũng cần môi trường thể chế và tâm lý xã hội thuận lợi.", hien: ["tt"] },
    { hoi: "Cái gì được coi là hàng hóa đặc biệt?", lc: ["Đất đai", "Quyền sử dụng đất", "Quyền sở hữu đất"], dung: 1, mo: "Đất đai vẫn thuộc sở hữu toàn dân, Nhà nước đại diện chủ sở hữu.", hien: ["dd", "qs"] },
    { chu: "Tháng 7/2003, Chiến lược Bảo vệ Tổ quốc đặt yêu cầu giữ môi trường hòa bình để phát triển.", hien: ["bv"] }
  ]
},
b17c6: {
  vat: {
    dv: { x: 50, y: 14, w: 92, t: "Đảng viên được làm kinh tế tư nhân", s: "tuân thủ Điều lệ Đảng và pháp luật", mau: "cam" },
    a: { x: 26, y: 51, w: 47, t: "Dân giàu, nước mạnh", s: "đặc trưng mới", mau: "xanh" },
    c: { x: 75, y: 51, w: 46, t: "Nhà nước pháp quyền", s: "đặc trưng mới", mau: "xanh" },
    y: { x: 50, y: 87, w: 92, t: "Tôn trọng ý kiến khác nhau", s: "không trái với lợi ích của dân tộc" }
  },
  buoc: [
    { hoi: "Điểm mới nổi bật của Đại hội X là gì?", lc: ["Khởi xướng đổi mới", "Cho phép đảng viên làm kinh tế tư nhân", "Thông qua Cương lĩnh đầu tiên"], dung: 1, mo: "Kèm điều kiện tuân thủ Điều lệ, nghị quyết của Đảng và pháp luật của Nhà nước.", hien: ["dv"] },
    { chu: "Đại hội bổ sung hai đặc trưng: dân giàu, nước mạnh, và Nhà nước pháp quyền xã hội chủ nghĩa.", hien: ["a", "c"] },
    { chu: "Khối đoàn kết mở hơn: tôn trọng ý kiến khác nhau không trái với lợi ích của dân tộc.", hien: ["y"] }
  ]
},
b17c7: {
  vat: {
    w: { x: 26, y: 14, w: 47, t: "WTO, 11/2006", s: "thành viên thứ 150", mau: "cam" },
    bi: { x: 75, y: 14, w: 46, t: "Chiến lược biển", s: "2/2007", mau: "cam" },
    a: { x: 17, y: 50, w: 31, t: "Nông nghiệp" },
    c: { x: 50, y: 50, w: 31, t: "Nông dân" },
    d: { x: 83, y: 50, w: 31, t: "Nông thôn" },
    k: { x: 50, y: 84, w: 92, t: "Năm 2008: ra khỏi tình trạng nước nghèo", s: "vào nhóm thu nhập trung bình", mau: "xanh" }
  },
  buoc: [
    { hoi: "Việt Nam là thành viên thứ bao nhiêu của WTO?", lc: ["130", "150", "170"], dung: 1, mo: "Tháng 11/2006, sau hơn 10 năm đàm phán.", hien: ["w"] },
    { chu: "Tháng 2/2007, lần đầu tiên Đảng ban hành Chiến lược biển Việt Nam đến năm 2020.", hien: ["bi"] },
    { chu: "Năm 2008, Trung ương chủ trương giải quyết đồng thời ba vấn đề.", hien: ["a", "c", "d"] },
    { chu: "Cũng năm 2008, Việt Nam vào nhóm các nước có thu nhập trung bình.", hien: ["k"] }
  ]
},
b18c1: {
  vat: {
    c1: { x: 26, y: 14, w: 47, t: "Cương lĩnh năm 1991", s: "6 đặc trưng, 7 phương hướng", mau: "mo" },
    c2: { x: 75, y: 14, w: 46, t: "Cương lĩnh năm 2011", s: "8 đặc trưng, 8 phương hướng", mau: "cam" },
    a: { x: 25, y: 52, w: 42, t: "“bảo đảm”", s: "thắng lợi" },
    d: { x: 76, y: 52, w: 42, t: "“quyết định”", s: "thắng lợi", mau: "xanh" },
    q: { x: 50, y: 87, w: 92, t: "Cảnh báo quan liêu, tham nhũng", s: "bổ sung vào bài học thứ hai" }
  },
  day: [["m1", "a", "d"]],
  buoc: [
    { chu: "Cương lĩnh năm 1991 có 6 đặc trưng và 7 phương hướng.", hien: ["c1"] },
    { hoi: "Cương lĩnh năm 2011 có mấy đặc trưng?", lc: ["6", "7", "8"], dung: 2, mo: "Bổ sung thêm 2 đặc trưng và thêm 1 phương hướng cơ bản.", hien: ["c2"] },
    { chu: "Ở bài học thứ 5, vai trò lãnh đạo của Đảng được viết lại: từ bảo đảm thành quyết định.", hien: ["a", "d", "m1"] },
    { chu: "Bài học thứ hai thêm lời cảnh báo về quan liêu, tham nhũng, xa rời nhân dân.", hien: ["q"] }
  ]
},
b18c2: {
  vat: {
    n: { x: 24, y: 15, w: 40, t: "Phát triển nhanh", mau: "cam" },
    v: { x: 77, y: 15, w: 40, t: "Phát triển bền vững", mau: "cam" },
    tt: { x: 24, y: 49, w: 40, t: "Tăng trưởng", s: "kinh tế", mau: "xanh" },
    cb: { x: 77, y: 49, w: 40, t: "Tiến bộ, công bằng", s: "xã hội", mau: "xanh" },
    t4: { x: 50, y: 85, w: 92, t: "Hội nghị Trung ương 4, 1/2012", s: "những vấn đề cấp bách về xây dựng Đảng" }
  },
  day: [["m1", "n", "v"], ["m2", "tt", "cb"]],
  buoc: [
    { chu: "Chiến lược 2011 - 2020 đặt yêu cầu xuyên suốt: nhanh gắn liền với bền vững.", hien: ["n", "v", "m1"] },
    { hoi: "Một nơi tăng trưởng cao nhưng chênh lệch mức sống ngày càng lớn. Đại hội XI gợi ý điều gì?", lc: ["Tăng trưởng trước, công bằng tính sau", "Kết hợp tăng trưởng với công bằng xã hội"], dung: 1, mo: "Kết hợp chặt chẽ, không chờ giàu rồi mới lo công bằng.", hien: ["tt", "cb", "m2"] },
    { chu: "Đầu năm 2012, Trung ương ra nghị quyết về những vấn đề cấp bách trong xây dựng Đảng.", hien: ["t4"] }
  ]
},
b18c3: {
  vat: {
    dh: { x: 50, y: 13, w: 92, t: "Đại hội XII, 1/2016", s: "đổi mới toàn diện, đồng bộ", mau: "cam" },
    a: { x: 26, y: 48, w: 47, t: "Kinh tế - xã hội", s: "trung tâm", mau: "xanh" },
    c: { x: 75, y: 48, w: 46, t: "Xây dựng Đảng", s: "then chốt", mau: "xanh" },
    d: { x: 26, y: 84, w: 47, t: "Văn hóa", s: "nền tảng tinh thần" },
    e: { x: 75, y: 84, w: 46, t: "Quốc phòng, an ninh", s: "trọng yếu, thường xuyên" }
  },
  buoc: [
    { chu: "Đại hội XII tổng kết 30 năm đổi mới và chủ trương đổi mới toàn diện, đồng bộ.", hien: ["dh"] },
    { hoi: "Nhiệm vụ nào được gọi là trung tâm?", lc: ["Phát triển kinh tế - xã hội", "Xây dựng Đảng", "Quốc phòng, an ninh"], dung: 0, mo: "Kinh tế - xã hội là trung tâm, xây dựng Đảng là then chốt.", hien: ["a", "c"] },
    { chu: "Văn hóa là nền tảng tinh thần. Quốc phòng, an ninh là trọng yếu, thường xuyên.", hien: ["d", "e"] }
  ]
},
b18c4: {
  vat: {
    h: { x: 26, y: 14, w: 47, t: "10/2016", s: "hội nhập, giữ ổn định" },
    t: { x: 75, y: 14, w: 46, t: "5/2017", s: "kinh tế tư nhân", mau: "cam" },
    cb: { x: 50, y: 49, w: 92, t: "Cán bộ, 5/2018", s: "đủ phẩm chất, năng lực và uy tín", mau: "xanh" },
    bi: { x: 50, y: 85, w: 92, t: "Kinh tế biển, 10/2018", s: "đến năm 2030, tầm nhìn 2045" }
  },
  buoc: [
    { chu: "Tháng 10/2016: hội nhập hiệu quả, nhưng phải giữ vững ổn định chính trị - xã hội.", hien: ["h"] },
    { hoi: "Tháng 5/2017, kinh tế tư nhân được xác định là gì?", lc: ["Thành phần cần cải tạo", "Một động lực quan trọng", "Thành phần giữ vai trò chủ đạo"], dung: 1, mo: "Nhớ kèm năm. Đến năm 2025, câu chữ lại được nâng lên.", hien: ["t"] },
    { chu: "Tháng 5/2018: đội ngũ cán bộ, nhất là cấp chiến lược, phải ngang tầm nhiệm vụ.", hien: ["cb"] },
    { chu: "Tháng 10/2018: chiến lược phát triển bền vững kinh tế biển.", hien: ["bi"] }
  ]
},
b18c5: {
  vat: {
    a: { x: 17, y: 18, w: 31, t: "2025", s: "50 năm thống nhất đất nước", mau: "cam" },
    c: { x: 50, y: 18, w: 31, t: "2030", s: "100 năm thành lập Đảng", mau: "cam" },
    d: { x: 83, y: 18, w: 31, t: "2045", s: "100 năm lập nước", mau: "cam" },
    a2: { x: 17, y: 60, w: 31, t: "Vượt", s: "thu nhập trung bình thấp" },
    c2: { x: 50, y: 60, w: 31, t: "Đạt", s: "thu nhập trung bình cao" },
    d2: { x: 83, y: 60, w: 31, t: "Đạt", s: "thu nhập cao", mau: "xanh" },
    dp: { x: 50, y: 91, w: 92, t: "Thể chế, nhân lực, hạ tầng", mau: "mo" }
  },
  day: [["m1", "a", "a2"], ["m2", "c", "c2"], ["m3", "d", "d2"]],
  buoc: [
    { chu: "Đại hội XIII gắn mục tiêu với ba dịp kỷ niệm lớn.", hien: ["a", "c", "d"] },
    { chu: "Đến năm 2025: vượt qua mức thu nhập trung bình thấp.", hien: ["a2", "m1"] },
    { hoi: "Đến năm 2030, Việt Nam phấn đấu thành nước thế nào?", lc: ["Phát triển, thu nhập cao", "Đang phát triển, công nghiệp hiện đại, thu nhập trung bình cao"], dung: 1, mo: "Nước phát triển, thu nhập cao là mục tiêu của năm 2045.", hien: ["c2", "m2", "d2", "m3"] },
    { chu: "Ba đột phá chiến lược: thể chế phát triển, nguồn nhân lực, kết cấu hạ tầng.", hien: ["dp"] }
  ]
},
b18c6: {
  vat: {
    h5: { x: 50, y: 11, w: 92, t: "Hội nghị Trung ương 5, 5/2022", mau: "cam" },
    n18: { x: 13, y: 37, w: 23, t: "18", s: "đất đai" },
    n19: { x: 38, y: 37, w: 23, t: "19", s: "nông nghiệp" },
    n20: { x: 63, y: 37, w: 23, t: "20", s: "tập thể" },
    n21: { x: 88, y: 37, w: 22, t: "21", s: "cơ sở" },
    h6: { x: 50, y: 61, w: 92, t: "Hội nghị Trung ương 6, 10/2022", mau: "cam" },
    n27: { x: 17, y: 86, w: 31, t: "27", s: "pháp quyền" },
    n28: { x: 50, y: 86, w: 31, t: "28", s: "cách lãnh đạo" },
    n29: { x: 83, y: 86, w: 31, t: "29", s: "công nghiệp hóa" }
  },
  buoc: [
    { chu: "Sau Hội nghị Trung ương 5, ngày 16/6/2022, bốn nghị quyết được ban hành.", hien: ["h5", "n19", "n20", "n21"] },
    { hoi: "Nghị quyết 18 nói về lĩnh vực nào?", lc: ["Đất đai", "Kinh tế tư nhân", "Biển"], dung: 0, mo: "Nâng cao hiệu lực, hiệu quả quản lý và sử dụng đất.", hien: ["n18"] },
    { chu: "Sau Hội nghị Trung ương 6 là ba nghị quyết, đều trong tháng 11/2022.", hien: ["h6", "n27", "n28", "n29"] }
  ]
},
b18c7: {
  vat: {
    hc: { x: 50, y: 14, w: 92, t: "Công nghiệp hóa còn chậm", s: "năng suất, sức cạnh tranh chưa cao", mau: "mo" },
    kq: { x: 26, y: 51, w: 47, t: "Khách quan", s: "chưa có tiền lệ, thế giới biến động" },
    cq: { x: 75, y: 51, w: 46, t: "Chủ quan", s: "là chủ yếu", mau: "cam" },
    d: { x: 50, y: 87, w: 92, t: "Lý luận, dự báo, cách làm thiếu đồng bộ" }
  },
  day: [["m1", "kq", "hc"], ["m2", "cq", "hc"]],
  buoc: [
    { chu: "Sau nhiều thành tựu, công cuộc đổi mới vẫn còn hạn chế.", hien: ["hc"] },
    { chu: "Có nguyên nhân khách quan: việc chưa có tiền lệ, tình hình thế giới có mặt không thuận lợi.", hien: ["kq", "m1"] },
    { hoi: "Nguyên nhân nào là chủ yếu?", lc: ["Khách quan", "Chủ quan"], dung: 1, mo: "Câu hỏi hay gài rằng do tình hình thế giới. Sách ghi rõ là chủ quan.", hien: ["cq", "m2"] },
    { chu: "Tổng kết lý luận chưa đúng mức, dự báo chậm, đổi mới thiếu đồng bộ.", hien: ["d"] }
  ]
},
b19c1: {
  vat: {
    dh: { x: 50, y: 13, w: 92, t: "Đại hội XIV, 1/2026", s: "1.586 đại biểu", mau: "cam" },
    a: { x: 26, y: 48, w: 47, t: "Tổng kết", s: "40 năm đổi mới" },
    c: { x: 75, y: 48, w: 46, t: "Hành động", s: "điểm mới của Đại hội", mau: "xanh" },
    d: { x: 26, y: 84, w: 47, t: "100 năm Đảng", s: "1930 - 2030", mau: "mo" },
    e: { x: 75, y: 84, w: 46, t: "40 năm Cương lĩnh", s: "1991 - 2031", mau: "mo" }
  },
  buoc: [
    { chu: "Đại hội XIV họp tại Hà Nội từ ngày 19 đến ngày 23/1/2026.", hien: ["dh"] },
    { chu: "Một văn kiện quan trọng là báo cáo tổng kết 40 năm đổi mới.", hien: ["a"] },
    { hoi: "Điểm mới của Đại hội XIV là đặc biệt coi trọng điều gì?", lc: ["Hành động", "Kế hoạch hóa tập trung", "Công nghiệp nặng"], dung: 0, mo: "Đại hội đề ra hẳn một Chương trình hành động để thực hiện Nghị quyết.", hien: ["c"] },
    { chu: "Trong nhiệm kỳ sẽ tổng kết 100 năm Đảng lãnh đạo và 40 năm thực hiện Cương lĩnh.", hien: ["d", "e"] }
  ]
},
b19c2: {
  vat: {
    t: { x: 26, y: 14, w: 47, t: "Khoảng 6,2%/năm", s: "bình quân 2021 - 2025", mau: "cam" },
    g: { x: 75, y: 14, w: 46, t: "Trên 514 tỉ USD", s: "GDP năm 2025", mau: "cam" },
    n1: { x: 25, y: 50, w: 42, t: "4,2%", s: "hộ nghèo năm 2022", mau: "mo" },
    n2: { x: 76, y: 50, w: 42, t: "1,3%", s: "hộ nghèo năm 2025", mau: "xanh" },
    no: { x: 50, y: 86, w: 92, t: "1 triệu căn hộ nhà ở xã hội", s: "cùng Quỹ nhà ở quốc gia" }
  },
  day: [["m1", "n1", "n2"]],
  buoc: [
    { chu: "Giai đoạn 2021 - 2025, kinh tế tăng bình quân khoảng 6,2%/năm, năm 2025 đạt 8,02%.", hien: ["t"] },
    { chu: "GDP năm 2025 trên 514 tỉ USD, bình quân 5.026 USD mỗi người.", hien: ["g"] },
    { hoi: "Từ 2022 tới 2025, tỷ lệ hộ nghèo đa chiều thay đổi ra sao?", lc: ["Giảm từ 4,2% xuống 1,3%", "Giảm từ 12,7% xuống 4,2%", "Giữ nguyên"], dung: 0, mo: "An sinh xã hội ngày càng được bảo đảm.", hien: ["n1", "n2", "m1"] },
    { chu: "Về nhà ở: đề án 1 triệu căn hộ nhà ở xã hội và Quỹ nhà ở quốc gia.", hien: ["no"] }
  ]
},
b19c3: {
  vat: {
    a: { x: 26, y: 14, w: 47, t: "Nghị quyết 57", s: "khoa học, chuyển đổi số" },
    c: { x: 75, y: 14, w: 46, t: "Nghị quyết 68", s: "kinh tế tư nhân", mau: "cam" },
    d: { x: 26, y: 47, w: 47, t: "Nghị quyết 71", s: "giáo dục và đào tạo" },
    e: { x: 75, y: 47, w: 46, t: "Nghị quyết 72", s: "sức khỏe nhân dân" },
    x: { x: 17, y: 84, w: 31, t: "2002", s: "bộ phận quan trọng", mau: "mo" },
    y: { x: 50, y: 84, w: 28, t: "2017", s: "động lực quan trọng", mau: "mo" },
    z: { x: 83, y: 84, w: 31, t: "2025", s: "động lực quan trọng nhất", mau: "xanh" }
  },
  buoc: [
    { chu: "Cuối năm 2024, Nghị quyết 57 mở đường cho khoa học, công nghệ, đổi mới sáng tạo, chuyển đổi số.", hien: ["a"] },
    { hoi: "Nghị quyết 68 (4/5/2025) nói về lĩnh vực nào?", lc: ["Giáo dục và đào tạo", "Kinh tế tư nhân", "Sức khỏe nhân dân"], dung: 1, mo: "Nghị quyết khẳng định đây là một động lực quan trọng nhất của nền kinh tế quốc gia.", hien: ["c"] },
    { chu: "Nghị quyết 71 về giáo dục và đào tạo, 72 về chăm sóc sức khỏe nhân dân.", hien: ["d", "e"] },
    { chu: "So ba mốc về kinh tế tư nhân: 2002, 2017 và 2025. Câu chữ được nâng dần.", hien: ["x", "y", "z"] }
  ]
},
b19c4: {
  vat: {
    a: { x: 50, y: 10, w: 92, t: "1. Kiên định mục tiêu, con đường" },
    c: { x: 50, y: 30, w: 92, t: "2. Vai trò lãnh đạo của Đảng" },
    d: { x: 50, y: 50, w: 92, t: "3. Dân là gốc", mau: "cam" },
    e: { x: 50, y: 70, w: 92, t: "4. Đổi mới toàn diện, đồng bộ" },
    g: { x: 50, y: 90, w: 92, t: "5. Tôn trọng quy luật khách quan" }
  },
  buoc: [
    { chu: "Một là kiên định mục tiêu, con đường và nền tảng tư tưởng của Đảng.", hien: ["a"] },
    { chu: "Hai là giữ vững và tăng cường vai trò lãnh đạo, cầm quyền của Đảng.", hien: ["c"] },
    { hoi: "Bài học thứ ba nhấn mạnh quan điểm nào?", lc: ["Dân là gốc", "Ưu tiên công nghiệp nặng", "Tăng trưởng bằng mọi giá"], dung: 0, mo: "Mọi chủ trương, chính sách phải xuất phát từ lợi ích chính đáng và hạnh phúc của nhân dân.", hien: ["d"] },
    { chu: "Bốn là chủ động đổi mới toàn diện, đồng bộ, có trọng tâm, trọng điểm.", hien: ["e"] },
    { chu: "Năm là tôn trọng quy luật khách quan, tránh nóng vội, duy ý chí.", hien: ["g"] }
  ]
},
b19c5: {
  vat: {
    a: { x: 24, y: 14, w: 41, t: "Khoảng 6,2%/năm", s: "2021 - 2025", mau: "mo" },
    c: { x: 78, y: 14, w: 38, t: "Từ 10%/năm", s: "2026 - 2030", mau: "cam" },
    d: { x: 50, y: 49, w: 92, t: "Đến năm 2030", s: "công nghiệp hiện đại, thu nhập trung bình cao", mau: "xanh" },
    e: { x: 50, y: 85, w: 92, t: "Đến năm 2045", s: "nước phát triển, thu nhập cao", mau: "xanh" }
  },
  day: [["m1", "a", "c"], ["m2", "d", "e"]],
  buoc: [
    { chu: "Năm năm trước, kinh tế tăng bình quân khoảng 6,2%/năm.", hien: ["a"] },
    { hoi: "Chỉ tiêu tăng trưởng GDP bình quân 2026 - 2030 là bao nhiêu?", lc: ["Từ 7%/năm", "Từ 8%/năm", "Từ 10%/năm trở lên"], dung: 2, mo: "Kèm mục tiêu khoảng 8.500 USD mỗi người vào năm 2030.", hien: ["c", "m1"] },
    { chu: "Đến năm 2030: nước đang phát triển có công nghiệp hiện đại, thu nhập trung bình cao.", hien: ["d"] },
    { chu: "Đến năm 2045: nước phát triển, thu nhập cao.", hien: ["e", "m2"] }
  ]
}
};
