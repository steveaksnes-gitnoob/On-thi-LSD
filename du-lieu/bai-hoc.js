// Bài học. Mỗi cảnh: lop1 luôn hiện, lop2 bấm "Xem thêm", nguon bấm "Nguồn".
// Phần "thuatNgu" là lời giải thích dễ hiểu do AI viết, không phải trích sách.
window.LSD = window.LSD || {};

LSD.chuong = [
  { id: 1, ten: "Đảng ra đời và lãnh đạo đấu tranh giành chính quyền", moc: "1930 - 1945" }
];

LSD.baiHoc = [
{
  id: 1, chuong: 0, sao: 2,
  ten: "Học Lịch sử Đảng để làm gì",
  moc: "Nhập môn",
  cauMo: "Một môn học về quá khứ thì giúp gì cho hôm nay?",
  canh: [
    {
      id: "b1c1", ten: "Môn này học về cái gì?", moc: "Đối tượng nghiên cứu", trongTam: true,
      lop1: "Môn học nghiên cứu sự ra đời, phát triển và các hoạt động lãnh đạo của Đảng qua các thời kỳ lịch sử. Sự kiện lịch sử Đảng là một bộ phận của lịch sử dân tộc.",
      lop2: "Học Lịch sử Đảng có phải là học lại Lịch sử Việt Nam không? Không hẳn. Lịch sử dân tộc rộng hơn nhiều, gồm mọi lĩnh vực, cả trước và sau khi có Đảng. Lịch sử Đảng chỉ lấy những sự kiện gắn trực tiếp với sự lãnh đạo của Đảng. Môn học xem xét bốn thứ: các sự kiện; cương lĩnh, đường lối; quá trình chỉ đạo, tổ chức thực tiễn; tổ chức Đảng và công tác xây dựng Đảng. Vì vậy chỉ đọc nghị quyết là chưa đủ.",
      nguon: [
        { t: "sach", p: [12, 13, 14, 15], m: "0.I" },
        { t: "sach", p: [13], m: "0.I", q: "sự kiện lịch sử Đảng chỉ là một bộ phận trong sự kiện lịch sử dân tộc" },
        { t: "slide2", p: [5, 6, 7, 8, 9] }
      ]
    },
    {
      id: "b1c2", ten: "Năm cương lĩnh, nhiều đường lối", moc: "1930 - 2011", trongTam: true,
      lop1: "Đảng lãnh đạo bằng Cương lĩnh, đường lối, chủ trương và chính sách lớn. Tính tới năm 2011 đã năm lần ban hành cương lĩnh. Đường lối chung, xuyên suốt: độc lập dân tộc gắn liền với chủ nghĩa xã hội.",
      lop2: "Cương lĩnh và đường lối khác nhau chỗ nào? Đường lối là sự cụ thể hóa cương lĩnh, nghị quyết: hệ thống quan điểm chính trị về mục tiêu, phương hướng, nhiệm vụ và giải pháp của cách mạng Việt Nam. Đường lối có ba tầng. Tầng chung, xuyên suốt là độc lập dân tộc gắn liền với chủ nghĩa xã hội. Tầng theo từng giai đoạn, ví dụ đường lối đổi mới. Tầng theo từng lĩnh vực, ví dụ đường lối đối ngoại.",
      nguon: [
        { t: "sach", p: [13, 14], m: "0.I" },
        { t: "sach", p: [13], m: "0.I", q: "năm lần ban hành cương lĩnh hoặc những văn bản có tính cương lĩnh" },
        { t: "slide2", p: [7] }
      ]
    },
    {
      id: "b1c3", ten: "Bốn mặt của công tác xây dựng Đảng", moc: "Xây dựng Đảng", trongTam: true,
      lop1: "Chính trị: cương lĩnh, đường lối. Tư tưởng: bảo vệ, phát triển nền tảng tư tưởng. Tổ chức: hệ thống, bộ máy, cán bộ, đảng viên. Đạo đức: rèn luyện chuẩn mực đạo đức cách mạng.",
      lop2: "Bốn mặt này rất hay bị tráo trong câu hỏi, làm sao phân biệt? Hãy hỏi: việc đó đụng tới cái gì. Đụng tới đường đi là chính trị. Đụng tới nền tảng tư tưởng và sự thống nhất nhận thức là tư tưởng. Đụng tới bộ máy và con người trong bộ máy là tổ chức. Đụng tới phẩm chất, lối sống là đạo đức, nhằm ngăn chặn và đẩy lùi sự suy thoái về đạo đức, lối sống của một bộ phận cán bộ, đảng viên.",
      nguon: [
        { t: "sach", p: [15, 16], m: "0.I" },
        { t: "sach", p: [15], m: "0.I", q: "trên các lĩnh vực chính trị, tư tưởng, tổ chức và đạo đức" },
        { t: "slide2", p: [9] }
      ]
    },
    {
      id: "b1c4", ten: "Học để làm gì?", moc: "Chức năng và nhiệm vụ", trongTam: true,
      lop1: "Ba chức năng: nhận thức; giáo dục; dự báo và phê phán. Bốn nhiệm vụ: trình bày cương lĩnh, đường lối; tái hiện tiến trình lịch sử; tổng kết lịch sử; làm rõ vai trò của hệ thống tổ chức đảng.",
      lop2: "Chuyện đã qua thì học lại để làm gì? Để hiểu đúng điều đã diễn ra, đó là nhận thức. Để bồi dưỡng tinh thần yêu nước, ý chí tự lực, tự cường và lý tưởng cách mạng, đó là giáo dục. Để từ quá khứ rút kinh nghiệm mà đoán xu hướng, đồng thời phê phán cái sai, đó là dự báo và phê phán. Khi tổng kết cần phân biệt: kinh nghiệm gắn với một sự kiện hoặc một giai đoạn, còn bài học có tính khái quát cao hơn.",
      nguon: [
        { t: "sach", p: [16, 17, 18, 19], m: "0.II" },
        { t: "sach", p: [18], m: "0.II", q: "còn bài học lịch sử thì có tính khái quát cao hơn" },
        { t: "slide2", p: [11, 12, 13, 14, 15, 16, 17] }
      ]
    },
    {
      id: "b1c5", ten: "Học bằng cách nào?", moc: "Phương pháp", trongTam: true,
      lop1: "Nền tảng: chủ nghĩa duy vật biện chứng và chủ nghĩa duy vật lịch sử. Hai phương pháp chủ yếu: phương pháp lịch sử tái hiện diễn biến, phương pháp logic tìm ra bản chất, quy luật.",
      lop2: "Nhớ hết ngày tháng là giỏi sử? Chưa đủ. Phương pháp lịch sử dựng lại chuyện đã xảy ra, có trước có sau, đủ thời gian, tên đất, tên người. Phương pháp logic bỏ đi cái ngẫu nhiên để thấy bản chất và quy luật. Hai cách này luôn gắn với nhau. Ngoài ra còn có tổng kết thực tiễn, so sánh, làm việc nhóm. Gặp hai nguồn ghi khác nhau thì đối chiếu. Đánh giá một chủ trương thì đặt nó vào hoàn cảnh lúc đó.",
      ghiChu: "Hai câu cuối là AI suy ra từ phần phương pháp so sánh và yêu cầu khách quan trong sách, để giúp làm các câu vận dụng.",
      nguon: [
        { t: "sach", p: [19, 20, 21, 22, 23], m: "0.III" },
        { t: "sach", p: [21], m: "0.III", q: "Cần nắm vững và kết hợp nhuần nhuyễn phương pháp lịch sử và phương pháp logic" },
        { t: "slide2", p: [19, 20, 21, 22] }
      ]
    }
  ]
},
{
  id: 2, chuong: 1, sao: 1,
  ten: "Việt Nam trước khi có Đảng",
  moc: "1858 - 1930",
  cauMo: "Nhiều phong trào yêu nước nổ ra, vì sao không phong trào nào thắng?",
  canh: [
    {
      id: "b2c1", ten: "Thế giới đổi chiều", moc: "1917 - 1919",
      lop1: "Chủ nghĩa tư bản chuyển thành chủ nghĩa đế quốc, xâm chiếm thuộc địa. Năm 1917, Cách mạng Tháng Mười Nga thành công. Tháng 3/1919, Quốc tế Cộng sản (Quốc tế III) ra đời.",
      lop2: "Vì sao chuyện nước Nga lại liên quan tới Việt Nam? Nửa sau thế kỷ XIX, các nước đế quốc vừa bóc lột người lao động trong nước, vừa chiếm các nước nhỏ ở châu Á, châu Phi, Mỹ Latinh làm thuộc địa. Cách mạng Tháng Mười mở ra “thời đại cách mạng chống đế quốc, thời đại giải phóng dân tộc”. Quốc tế Cộng sản, tổ chức lãnh đạo phong trào cách mạng thế giới, giúp phong trào ở thuộc địa phát triển theo khuynh hướng vô sản.",
      thuatNgu: [{ tu: "Khuynh hướng vô sản", nghia: "Đi theo con đường cách mạng do giai cấp công nhân lãnh đạo." }],
      nguon: [
        { t: "sach", p: [30], m: "I.1.1" },
        { t: "sach", p: [31], m: "I.1.1", q: "Giống như Mặt trời chói lọi, Cách mạng Tháng Mười chiếu sáng khắp năm châu, thức tỉnh hàng triệu hàng triệu người bị áp bức, bóc lột trên Trái Đất.", cua: "Chủ tịch Hồ Chí Minh" }
      ]
    },
    {
      id: "b2c2", ten: "Mất nước", moc: "1858 - 1884",
      lop1: "1/9/1858: Pháp nổ súng tấn công Đà Nẵng. 6/6/1884: Hiệp ước Patơnốt, nhà nước phong kiến độc lập sụp đổ. Pháp chia Việt Nam thành ba xứ để phá vỡ khối đoàn kết dân tộc.",
      lop2: "Pháp cai trị bằng cách nào? Về chính trị, tước quyền đối nội, đối ngoại của triều Nguyễn, chia nước ta thành Bắc Kỳ, Trung Kỳ, Nam Kỳ, mỗi nơi một chế độ riêng. Về kinh tế, cướp ruộng đất lập đồn điền, khai thác tài nguyên, đánh thuế nặng, làm kinh tế lệ thuộc tư bản Pháp. Về văn hóa - xã hội là thủ đoạn “ngu dân về giáo dục, đầu độc về văn hóa”: hạn chế quyền học tập, dung túng hủ tục, dùng thuốc phiện, rượu cồn.",
      nguon: [
        { t: "sach", p: [31], m: "I.1.2", q: "Ngày 1/9/1858, thực dân Pháp nổ súng tấn công Đà Nẵng, từng bước xâm lược Việt Nam." },
        { t: "sach", p: [32], m: "I.1.2", q: "chia Việt Nam thành ba xứ: Bắc Kỳ, Trung Kỳ, Nam Kỳ và thực hiện ở mỗi kỳ một chế độ cai trị riêng nhằm phá vỡ khối đoàn kết dân tộc" }
      ]
    },
    {
      id: "b2c3", ten: "Mâu thuẫn nào lớn nhất?", moc: "Thời thuộc Pháp", trongTam: true,
      lop1: "Hai mâu thuẫn cơ bản: nông dân với địa chủ phong kiến; dân tộc Việt Nam với thực dân Pháp (chủ yếu nhất). Vì vậy nhiệm vụ hàng đầu là chống đế quốc, giải phóng dân tộc.",
      lop2: "Trong năm giai tầng, ai có thể dẫn đường? Nông dân đông nhất, hơn 90% dân số, nhưng cần lực lượng tiên phong lãnh đạo. Công nhân ra đời trong cuộc khai thác lần thứ nhất (1897-1914), số lượng ít nhưng sớm tiếp thụ chủ nghĩa Mác - Lênin. Tư sản ra đời trong cuộc khai thác lần thứ hai (1919-1929), thế lực yếu ớt. Tiểu tư sản yêu nước nhưng lập trường thiếu kiên định. Địa chủ thì phân hóa: bộ phận làm tay sai, bộ phận tham gia chống Pháp.",
      thuatNgu: [{ tu: "Giai tầng", nghia: "Cách gọi chung các giai cấp và tầng lớp trong xã hội." }],
      ghiChu: "Sách (PDF 33) ghi xã hội Việt Nam có tính chất thuộc địa, phong kiến. Slide 3 (tr. 16) ghi thuộc địa, nửa phong kiến.",
      nguon: [
        { t: "sach", p: [32, 33], m: "I.1.2" },
        { t: "sach", p: [33], m: "I.1.2", q: "mâu thuẫn chủ yếu nhất là mâu thuẫn giữa dân tộc Việt Nam với thực dân Pháp xâm lược" },
        { t: "sach", p: [34], m: "I.1.2", q: "chống đế quốc, giải phóng dân tộc là nhiệm vụ hàng đầu" },
        { t: "slide3", p: [16] }
      ]
    },
    {
      id: "b2c4", ten: "Những con đường không tới đích", moc: "1884 - 1930",
      lop1: "Cần Vương (1885-1896), Yên Thế (1884-1913), Phan Bội Châu, Phan Chu Trinh, Việt Nam Quốc dân đảng: đều thất bại. Cách mạng khủng hoảng sâu sắc về đường lối và giai cấp lãnh đạo.",
      lop2: "Phong trào nào cũng hướng tới độc lập dân tộc, vậy vì sao đều thất bại? Sách nêu các hạn chế về giai cấp, đường lối, lãnh đạo, tổ chức, tập hợp lực lượng và phương pháp đấu tranh. Dù vậy, các phong trào vẫn có ý nghĩa rất quan trọng: nối tiếp truyền thống yêu nước, cổ vũ nhân dân, thúc đẩy lớp thanh niên trí thức tiên tiến chọn con đường cứu nước mới. Nhiệm vụ đặt ra: tìm con đường mới và tổ chức cách mạng tiên phong.",
      nguon: [
        { t: "sach", p: [34], m: "I.1.2", q: "Cách mạng Việt Nam giai đoạn này rơi vào tình trạng khủng hoảng sâu sắc về đường lối, về giai cấp lãnh đạo." },
        { t: "slide3", p: [21] }
      ]
    }
  ]
},
{
  id: 3, chuong: 1, sao: 3,
  ten: "Nguyễn Ái Quốc chuẩn bị thành lập Đảng",
  moc: "1911 - 1927",
  cauMo: "Làm sao để từ một người ra đi tìm đường thành một tổ chức có báo, có sách, có lớp học?",
  canh: [
    {
      id: "b3c1", ten: "Đi tìm một con đường khác", moc: "1911 - 1919",
      lop1: "1911: Nguyễn Tất Thành ra đi tìm đường cứu nước. Tháng 6/1919: Nguyễn Ái Quốc gửi bản Yêu sách của nhân dân An Nam tới Hội nghị Versailles.",
      lop2: "Khi các con đường cũ đều bế tắc, người đi sau nên làm gì? Năm 1911, Nguyễn Tất Thành chọn ra nước ngoài tìm đường cứu nước. Năm 1919, Người tham gia Đảng Xã hội Pháp, chính đảng tiến bộ nhất ở Pháp lúc đó. Tháng 6/1919, với tên Nguyễn Ái Quốc, Người thay mặt những người Việt Nam yêu nước tại Pháp gửi bản Yêu sách tới Hội nghị Versailles. Câu hỏi lớn vẫn chưa có lời giải: con đường nào giải phóng được dân tộc?",
      ghiChu: "Slide 4 ghi rõ ngày hơn sách: ngày 05/6/1911 ra đi (tr. 5) và ngày 18/6/1919 gửi Yêu sách (tr. 8).",
      nguon: [
        { t: "sach", p: [34], m: "I.2", q: "năm 1911, Nguyễn Tất Thành đã ra đi tìm đường cứu nước" },
        { t: "slide4", p: [4, 5, 8] }
      ]
    },
    {
      id: "b3c2", ten: "1920: tìm thấy lời giải", moc: "1920", trongTam: true,
      lop1: "7/1920: đọc Luận cương của Lênin về vấn đề dân tộc và thuộc địa, tìm thấy con đường giải phóng dân tộc. 12/1920: tán thành gia nhập Quốc tế III, tham gia sáng lập Đảng Cộng sản Pháp.",
      lop2: "Tháng 7/1920, Nguyễn Ái Quốc đọc bản Sơ thảo lần thứ nhất những luận cương của V.I. Lênin về vấn đề dân tộc và thuộc địa. Người tìm thấy ở đó lời giải đáp về con đường giải phóng dân tộc. Đây là bước chuyển từ chủ nghĩa yêu nước đến với chủ nghĩa Mác - Lênin. Tháng 12/1920, Người bỏ phiếu tán thành gia nhập Quốc tế III. Sau đó, Người tham gia sáng lập Đảng Cộng sản Pháp, trở thành người cộng sản đầu tiên của Việt Nam.",
      thuatNgu: [{ tu: "Luận cương", nghia: "Văn bản nêu các luận điểm chính về một vấn đề. Luận cương của Lênin (1920) khác với Luận cương chính trị của Đảng (10/1930)." }],
      nguon: [
        { t: "sach", p: [34, 35], m: "I.2" },
        { t: "sach", p: [35], m: "I.2", q: "Người tìm thấy trong Luận cương của Lênin lời giải đáp về con đường giải phóng dân tộc" },
        { t: "slide4", p: [9], q: "Hỡi đồng bào bị đọa đày đau khổ! Đây là cái cần thiết cho chúng ta, đây là con đường giải phóng chúng ta", cua: "Nguyễn Ái Quốc" }
      ]
    },
    {
      id: "b3c3", ten: "Chuẩn bị tư tưởng và chính trị", moc: "1921 - 1923",
      lop1: "Giữa năm 1921: tham gia thành lập Hội Liên hiệp thuộc địa, báo Le Paria (Người cùng khổ). 30/6/1923: tới Liên Xô, làm việc tại Quốc tế Cộng sản.",
      lop2: "Có con đường rồi, làm sao để nhiều người cùng hiểu và đi theo? Nguyễn Ái Quốc viết báo tố cáo chủ nghĩa thực dân, tuyên truyền con đường cách mạng vô sản. Người khẳng định: “Đảng muốn vững thì phải có chủ nghĩa làm cốt”. Về chính trị, đường lối là giải phóng dân tộc, giải phóng giai cấp. Cách mạng ở thuộc địa là một bộ phận của cách mạng thế giới, quan hệ chặt chẽ nhưng không phụ thuộc vào cách mạng vô sản ở “chính quốc”.",
      thuatNgu: [{ tu: "Chính quốc", nghia: "Nước đi xâm chiếm thuộc địa, ở đây là Pháp." }],
      nguon: [
        { t: "sach", p: [35], m: "I.2", q: "Đảng muốn vững thì phải có chủ nghĩa làm cốt, trong đảng ai cũng phải hiểu, ai cũng phải theo chủ nghĩa ấy.", cua: "Nguyễn Ái Quốc" },
        { t: "sach", p: [35, 36], m: "I.2" }
      ]
    },
    {
      id: "b3c4", ten: "Xây tổ chức ở Quảng Châu", moc: "1925 - 1927", trongTam: true,
      lop1: "2/1925: nhóm Cộng sản đoàn. 6/1925: Hội Việt Nam Cách mạng Thanh niên, tổ chức tiền thân của Đảng, cơ quan ngôn luận là báo Thanh niên. 1927: xuất bản Đường cách mệnh.",
      lop2: "Muốn có đảng thì cần tổ chức và con người. Tháng 2/1925, từ nòng cốt là Tâm tâm xã, Nguyễn Ái Quốc lập nhóm Cộng sản đoàn. Tháng 6/1925, từ nhóm này, Người lập Hội Việt Nam Cách mạng Thanh niên. Từ giữa năm 1925 đến tháng 4/1927, Người mở trên 10 lớp đào tạo ở Quảng Châu. Bài giảng được tập hợp thành Đường cách mệnh, cuốn sách chính trị đầu tiên của cách mạng Việt Nam. Hội chưa phải đảng cộng sản, nhưng là bước chuẩn bị quan trọng về tổ chức.",
      nguon: [
        { t: "sach", p: [36], m: "I.2", q: "Đảng có vững cách mệnh mới thành công, cũng như người cầm lái có vững thuyền mới chạy", cua: "Nguyễn Ái Quốc" }
      ]
    }
  ]
},
{
  id: 4, chuong: 1, sao: 3,
  ten: "Thành lập Đảng và Cương lĩnh chính trị đầu tiên",
  moc: "1929 - 1930",
  cauMo: "Ba tổ chức cộng sản cùng chung mục tiêu, vì sao vẫn phải hợp lại làm một?",
  canh: [
    {
      id: "b4c1", ten: "1929: ba tổ chức trong một năm", moc: "1929", trongTam: true,
      lop1: "17/6/1929: Đông Dương Cộng sản Đảng (Bắc Kỳ). 9/1929: Đông Dương Cộng sản Liên đoàn (Trung Kỳ, từ Tân Việt). 11/1929: An Nam Cộng sản Đảng (Nam Kỳ).",
      lop2: "Đến năm 1929, phong trào phát triển mạnh, Hội Việt Nam Cách mạng Thanh niên không còn đủ khả năng lãnh đạo. Tháng 3/1929, những người lãnh đạo Kỳ bộ Bắc Kỳ lập chi bộ cộng sản đầu tiên. Rồi ba tổ chức cộng sản nối nhau ra đời. Phong trào đã phát triển về chất. Nhưng mặt trái cũng rõ: lực lượng phân tán, thiếu thống nhất về tổ chức. Cách mạng cần một chính đảng đủ khả năng tập hợp lực lượng và lãnh đạo.",
      nguon: [
        { t: "sach", p: [36, 37], m: "I.3.1" },
        { t: "sach", p: [37], m: "I.3.1", q: "Các tổ chức này đều giương cao ngọn cờ chống đế quốc, chống phong kiến ở Việt Nam, nhưng lại gây phân tán về lực lượng và thiếu thống nhất về tổ chức trên cả nước" }
      ]
    },
    {
      id: "b4c2", ten: "Hội nghị hợp nhất ở Hồng Kông", moc: "6/1 - 24/2/1930", trongTam: true,
      lop1: "6/1 đến 7/2/1930: Nguyễn Ái Quốc chủ trì hội nghị hợp nhất, thành lập Đảng Cộng sản Việt Nam. 24/2/1930: Đông Dương Cộng sản Liên đoàn gia nhập, quá trình hợp nhất hoàn thành.",
      lop2: "Ai sẽ nối các nhóm lại? Ngày 27/10/1929, Quốc tế Cộng sản yêu cầu khắc phục ngay sự chia rẽ. Ngày 23/12/1929, Nguyễn Ái Quốc đến Hồng Kông triệu tập hội nghị. Người dự với tư cách đại biểu của Quốc tế Cộng sản, cùng Trịnh Đình Cửu, Nguyễn Đức Cảnh (Đông Dương Cộng sản Đảng) và Nguyễn Thiệu, Châu Văn Liêm (An Nam Cộng sản Đảng). Hội nghị thông qua các văn kiện quan trọng do Người soạn thảo, có giá trị như một Đại hội Đảng.",
      nguon: [
        { t: "sach", p: [37], m: "I.3.2", q: "Hội nghị diễn ra từ ngày 6/1 đến ngày 7/2/1930." },
        { t: "sach", p: [38], m: "I.3.2", q: "Ngày 24/2/1930, quá trình hợp nhất các tổ chức cộng sản thành một chính đảng duy nhất được hoàn thành với sự gia nhập của Đông Dương Cộng sản Liên đoàn." }
      ]
    },
    {
      id: "b4c3", ten: "Cương lĩnh: đi đâu, làm gì?", moc: "2/1930", trongTam: true,
      lop1: "Cương lĩnh gồm Chánh cương vắn tắt và Sách lược vắn tắt. Mục tiêu: “làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản”. Hàng đầu: chống đế quốc, giành độc lập.",
      lop2: "Trước mắt phải làm gì? Cương lĩnh nêu ba mặt. Về chính trị: đánh đổ đế quốc Pháp và phong kiến, dựng chính phủ công nông binh, tổ chức quân đội công nông. Về kinh tế: thâu sản nghiệp lớn và ruộng đất của đế quốc, bỏ sưu thuế cho dân cày nghèo, thi hành luật ngày làm tám giờ. Về văn hóa - xã hội: dân chúng được tự do tổ chức, nam nữ bình quyền, phổ thông giáo dục. Các nhiệm vụ này gồm cả dân tộc và dân chủ.",
      thuatNgu: [
        { tu: "Tư sản dân quyền cách mạng", nghia: "Cuộc cách mạng ở giai đoạn đầu: đánh đổ đế quốc và phong kiến, giành độc lập và quyền dân chủ." },
        { tu: "Thổ địa cách mạng", nghia: "Cách mạng ruộng đất: lấy ruộng đất của đế quốc, đại địa chủ và phong kiến chia cho dân cày." }
      ],
      nguon: [
        { t: "sach", p: [38], m: "I.3.3", q: "Đánh đổ đế quốc chủ nghĩa Pháp và bọn phong kiến; làm cho nước Nam được hoàn toàn độc lập", cua: "Cương lĩnh chính trị đầu tiên" },
        { t: "sach", p: [38], m: "I.3.3", q: "nổi lên hàng đầu là nhiệm vụ chống đế quốc giành độc lập dân tộc" }
      ]
    },
    {
      id: "b4c4", ten: "Cương lĩnh: đi cùng ai?", moc: "2/1930", trongTam: true,
      lop1: "Dựa vào công nhân, dân cày. Liên lạc tiểu tư sản, trí thức, trung nông. Lợi dụng, trung lập phú nông, trung, tiểu địa chủ, tư bản An Nam chưa rõ mặt phản cách mạng. Đã ra mặt thì đánh đổ.",
      lop2: "Ai là bạn, ai là thù? Cương lĩnh không đẩy hết tầng lớp trên sang phía địch. Bộ phận chưa rõ mặt phản cách mạng thì “phải lợi dụng, ít lâu mới làm cho họ đứng trung lập”. Chỉ bộ phận đã ra mặt phản cách mạng, như Đảng Lập hiến, mới phải đánh đổ. Nhưng mềm dẻo có giới hạn: “không khi nào nhượng một chút lợi ích gì của công nông”. Phương pháp là bạo lực cách mạng của quần chúng. Giai cấp công nhân lãnh đạo, thông qua Đảng.",
      nguon: [
        { t: "sach", p: [38, 39], m: "I.3.3" },
        { t: "sach", p: [39], m: "I.3.3", q: "Bộ phận nào đã ra mặt phản cách mạng (Đảng Lập hiến, v.v.) thì phải đánh đổ", cua: "Cương lĩnh chính trị đầu tiên" }
      ]
    },
    {
      id: "b4c5", ten: "Vì sao gọi là bước ngoặt?", moc: "Đầu năm 1930", trongTam: true,
      lop1: "Đảng ra đời từ sự kết hợp chủ nghĩa Mác - Lênin với phong trào công nhân và phong trào yêu nước. Sự kiện này chấm dứt sự khủng hoảng về đường lối cứu nước.",
      lop2: "Trước đó, cách mạng khủng hoảng về đường lối và giai cấp lãnh đạo; rồi ba tổ chức cộng sản lại phân tán lực lượng. Sau hợp nhất, phong trào cả nước có một đảng duy nhất, thống nhất về tư tưởng, chính trị, tổ chức và hành động. Con đường được chọn là cách mạng vô sản. Sách đánh giá sự ra đời của Đảng là “một bước ngoặt vĩ đại”, là nhân tố hàng đầu quyết định đưa cách mạng Việt Nam đi từ thắng lợi này đến thắng lợi khác.",
      ghiChu: "Câu trích dưới đây dùng tên Đảng Cộng sản Đông Dương. Tên lúc thành lập (2/1930) là Đảng Cộng sản Việt Nam; tên Đông Dương có từ tháng 10/1930.",
      nguon: [
        { t: "sach", p: [39, 40], m: "I.4" },
        { t: "sach", p: [40], m: "I.4", q: "Chủ nghĩa Mác - Lênin kết hợp với phong trào công nhân và phong trào yêu nước đã dẫn tới việc thành lập Đảng Cộng sản Đông Dương vào đầu năm 1930.", cua: "Chủ tịch Hồ Chí Minh" },
        { t: "sach", p: [44], m: "II.1.2" }
      ]
    }
  ]
},
{
  id: 5, chuong: 1, sao: 2,
  ten: "Phong trào 1930 - 1935 và Luận cương 10/1930",
  moc: "1930 - 1935",
  cauMo: "Vừa ra đời, Đảng đã bước ngay vào cao trào rồi bị đàn áp dữ dội. Làm sao gây dựng lại được?",
  canh: [
    {
      id: "b5c1", ten: "Khủng hoảng và khủng bố trắng", moc: "1929 - 4/1930",
      lop1: "Khủng hoảng kinh tế 1929-1933 lan đến Việt Nam, đời sống nhân dân vô cùng khó khăn. Sau khởi nghĩa Yên Bái (2/1930), Pháp khủng bố trắng. Đảng vừa ra đời đã lãnh đạo đấu tranh.",
      lop2: "Khủng hoảng xảy ra ở các nước tư bản, vì sao người Việt Nam phải gánh? Vì Pháp tăng cường vơ vét, bóc lột để bù đắp hậu quả ở chính quốc. Kinh tế Việt Nam sa sút nghiêm trọng. Sau khởi nghĩa Yên Bái, Pháp khủng bố trắng khắp nơi, mâu thuẫn dân tộc càng gay gắt. Từ tháng 1 đến tháng 4/1930, công nhân xi măng Hải Phòng, dầu Nhà Bè, đồn điền Phú Riềng, dệt Nam Định liên tiếp bãi công. Nông dân nhiều nơi cũng đấu tranh.",
      thuatNgu: [{ tu: "Khủng bố trắng", nghia: "Chính quyền thực dân đàn áp đẫm máu, hàng loạt để dập tắt phong trào." }],
      nguon: [
        { t: "sach", p: [40, 41], m: "II.1.1" },
        { t: "sach", p: [41], m: "II.1.1", q: "vừa ra đời Đảng ta đã lãnh đạo ngay cuộc đấu tranh kịch liệt chống thực dân Pháp", cua: "Chủ tịch Hồ Chí Minh" }
      ]
    },
    {
      id: "b5c2", ten: "Cao trào và chính quyền Xô viết", moc: "5 - 9/1930", trongTam: true,
      lop1: "1/5/1930: lần đầu nhân dân Việt Nam kỷ niệm ngày Quốc tế Lao động. Tháng 9/1930: phong trào lên đến đỉnh cao; ở Nghệ An, Hà Tĩnh xuất hiện chính quyền cách mạng kiểu Xô viết.",
      lop2: "Từ tháng 6 đến tháng 8/1930, cả nước có 121 cuộc đấu tranh. Ngày 1/9/1930, 20.000 nông dân Thanh Chương biểu tình. Ngày 12/9/1930, địch dùng máy bay ném bom cuộc biểu tình của 8.000 nông dân Hưng Nguyên, giết chết 171 người. Phong trào càng bùng lên. Chính quyền thực dân và tay sai tê liệt ở nhiều huyện, tan rã ở nhiều xã. Nông hội đứng ra quản lý đời sống, làm nhiệm vụ một chính quyền cách mạng dưới hình thức ủy ban tự quản theo kiểu Xô viết.",
      thuatNgu: [{ tu: "Xô viết", nghia: "Hình thức chính quyền của công nông, gọi theo tên chính quyền cách mạng ở Nga." }],
      nguon: [
        { t: "sach", p: [41], m: "II.1.1" },
        { t: "sach", p: [42], m: "II.1.1", q: "làm chức năng, nhiệm vụ một chính quyền cách mạng dưới hình thức các ủy ban tự quản theo kiểu Xô viết" }
      ]
    },
    {
      id: "b5c3", ten: "Tổn thất và những gì còn lại", moc: "9/1930 - 4/1931",
      lop1: "Cuối năm 1930 đầu năm 1931, Pháp đàn áp khốc liệt. 4/1931: toàn bộ Ban Chấp hành Trung ương bị bắt. Phong trào đã khẳng định trong thực tế quyền và năng lực lãnh đạo của giai cấp công nhân.",
      lop2: "Tháng 9/1930, Ban Thường vụ Trung ương chỉ ra bạo động riêng lẻ trong vài địa phương là quá sớm, nhưng phải duy trì ảnh hưởng của Đảng, của Xô viết. Cuộc đàn áp sau đó làm phần lớn cơ sở tổ chức tan vỡ; hàng ngàn chiến sĩ cộng sản, hàng vạn người yêu nước bị bắt, bị giết hoặc bị tù đày. Phong trào để lại niềm tin của công nông vào sức mạnh của mình, đội ngũ được rèn luyện và kinh nghiệm quý báu về liên minh công nông.",
      nguon: [
        { t: "sach", p: [42, 43], m: "II.1.1" },
        { t: "sach", p: [43], m: "II.1.1", q: "Xô viết Nghệ An bị thất bại, nhưng đã có ảnh hưởng lớn. Tinh thần anh dũng của nó luôn luôn nồng nàn trong tâm hồn quần chúng, và nó mở đường cho thắng lợi về sau", cua: "Chủ tịch Hồ Chí Minh" }
      ]
    },
    {
      id: "b5c4", ten: "Tháng 10/1930: Đảng đổi tên", moc: "14 - 31/10/1930", trongTam: true,
      lop1: "14 đến 31/10/1930: Hội nghị Trung ương lần thứ nhất tại Hương Cảng, Trần Phú chủ trì. Thảo luận Luận cương chính trị, đổi tên thành Đảng Cộng sản Đông Dương, cử Trần Phú làm Tổng Bí thư.",
      lop2: "Người chủ trì hội nghị là ai? Trần Phú từng học ở Liên Xô, được Quốc tế Cộng sản cử về nước tháng 4/1930. Tháng 7/1930, Trần Phú được bổ sung vào Ban Chấp hành Trung ương và tham gia nhóm soạn thảo Luận cương. Hội nghị thông qua Nghị quyết về tình hình và nhiệm vụ cần kíp của Đảng, thảo luận Luận cương. Văn kiện này xác định cách mạng Đông Dương lúc đầu là “một cuộc cách mạng tư sản dân quyền”, có tính chất thổ địa và phản đế.",
      thuatNgu: [{ tu: "Thổ địa và phản đế", nghia: "Thổ địa là giải quyết vấn đề ruộng đất; phản đế là chống đế quốc." }],
      ghiChu: "Slide 6 (tr. 12) ghi Luận cương do Trần Phú soạn thảo và được thông qua tại hội nghị này. Sách ghi Trần Phú tham gia nhóm soạn thảo, hội nghị thảo luận Luận cương.",
      nguon: [
        { t: "sach", p: [42, 43, 44], m: "II.1.2" },
        { t: "sach", p: [44], m: "II.1.2", q: "Hội nghị đổi tên Đảng thành Đảng Cộng sản Đông Dương, cử ra Ban Chấp hành Trung ương chính thức và cử đồng chí Trần Phú làm Tổng Bí thư." },
        { t: "slide6", p: [12] }
      ]
    },
    {
      id: "b5c5", ten: "Luận cương: giống gì, thiếu gì?", moc: "10/1930", trongTam: true,
      lop1: "Luận cương khẳng định lại nhiều vấn đề cơ bản của Cương lĩnh. Hạn chế: không nêu mâu thuẫn dân tộc là chủ yếu, nặng về đấu tranh giai cấp và ruộng đất, không đề ra liên minh rộng rãi.",
      lop2: "Vì sao hai văn kiện trong cùng một năm lại khác nhau? Luận cương nhấn mạnh “Vấn đề thổ địa là cái cốt của cách mạng tư sản dân quyền”, đánh giá không đúng tiểu tư sản, phủ nhận mặt tích cực của tư sản dân tộc. Nguyên nhân: chưa nhận thức đầy đủ thực tiễn cách mạng thuộc địa và chịu ảnh hưởng tư tưởng “tả khuynh” trong Quốc tế Cộng sản. Đến Hội nghị Trung ương lần thứ 8 (5/1941), Đảng đã khắc phục được những hạn chế đó.",
      thuatNgu: [{ tu: "Tả khuynh", nghia: "Ở đây là nhấn mạnh một chiều đấu tranh giai cấp." }],
      nguon: [
        { t: "sach", p: [44, 45, 46], m: "II.1.2" },
        { t: "sach", p: [45, 46], m: "II.1.2", q: "không đặt nhiệm vụ giải phóng dân tộc lên hàng đầu mà nặng về đấu tranh giai cấp và cách mạng ruộng đất" }
      ]
    },
    {
      id: "b5c6", ten: "Giữ vững trong nhà tù", moc: "1931",
      lop1: "11/4/1931: Quốc tế Cộng sản công nhận Đảng là chi bộ độc lập. 18/4/1931: Trần Phú bị bắt, hy sinh ngày 6/9/1931. Trong nhà tù, đảng viên bí mật lập chi bộ, tiếp tục đấu tranh.",
      lop2: "Trung ương bị bắt, cuộc chiến đấu có dừng lại không? Trước lúc hy sinh, Trần Phú căn dặn các đồng chí “hãy giữ vững chí khí chiến đấu”. Mang án chém trong xà lim, Nguyễn Đức Cảnh viết bản tổng kết công tác vận động công nhân. Lý Tự Trọng khẳng định “con đường của thanh niên chỉ có thể là con đường cách mạng”. Các chi bộ trong tù lãnh đạo đấu tranh, huấn luyện lý luận, ra báo bí mật. Kẻ địch buộc phải thay đổi ít nhiều chế độ lao tù.",
      thuatNgu: [{ tu: "Chi bộ độc lập", nghia: "Ở đây là Quốc tế Cộng sản công nhận Đảng Cộng sản Đông Dương là một bộ phận riêng của mình." }],
      nguon: [
        { t: "sach", p: [43], m: "II.1.1" },
        { t: "sach", p: [46, 47], m: "II.1.3" },
        { t: "sach", p: [47], m: "II.1.3", q: "Trước sau tôi chỉ mong anh chị em hãy giữ vững chí khí chiến đấu", cua: "Tổng Bí thư Trần Phú" },
        { t: "slide6", p: [21, 22] }
      ]
    },
    {
      id: "b5c7", ten: "Gây dựng lại từng bước", moc: "1932 - đầu 1935", trongTam: true,
      lop1: "6/1932: công bố Chương trình hành động. Đầu năm 1934: lập Ban Chỉ huy ở ngoài, Lê Hồng Phong đứng đầu. Cuối năm 1934 đầu năm 1935: các xứ ủy được lập lại, hệ thống tổ chức khôi phục.",
      lop2: "Mất cả Ban Chấp hành Trung ương, bắt đầu lại từ đâu? Đầu năm 1932, Lê Hồng Phong cùng một số đồng chí tổ chức ra Ban lãnh đạo Trung ương. Tháng 6/1932, Ban công bố Chương trình hành động, yêu cầu gây dựng một đoàn thể bí mật, “cứng như sắt, vững như đồng”. Đầu năm 1934, Ban Chỉ huy ở ngoài tập hợp các cơ sở đảng mới xây dựng lại thành hệ thống. Số đảng viên chưa bằng năm 1930, nhưng cơ sở đã lan rộng thêm nhiều nơi.",
      thuatNgu: [{ tu: "Xứ ủy", nghia: "Cơ quan lãnh đạo của Đảng ở một xứ, như Bắc Kỳ, Trung Kỳ, Nam Kỳ." }],
      ghiChu: "Slide 6 ghi Chương trình hành động ngày 15/6/1932 (tr. 23) và gọi tổ chức lập năm 1934 là Ban lãnh đạo hải ngoại, tháng 6/1934 (tr. 24). Sách ghi là Ban Chỉ huy ở ngoài, đầu năm 1934.",
      nguon: [
        { t: "sach", p: [43], m: "II.1.1" },
        { t: "sach", p: [47, 48], m: "II.1.3" },
        { t: "sach", p: [48], m: "II.1.3", q: "gây dựng một đoàn thể bí mật, có kỷ luật nghiêm ngặt, cứng như sắt, vững như đồng", cua: "Chương trình hành động của Đảng Cộng sản Đông Dương" },
        { t: "slide6", p: [23, 24] }
      ]
    },
    {
      id: "b5c8", ten: "Đại hội I ở Ma Cao", moc: "3/1935", trongTam: true,
      lop1: "3/1935: Đại hội đại biểu lần thứ I họp tại Ma Cao (Trung Quốc), Lê Hồng Phong làm Tổng Bí thư. Đại hội đánh dấu Đảng phục hồi, nhưng chưa đặt giải phóng dân tộc lên hàng đầu.",
      lop2: "Đại hội làm được gì, còn thiếu gì? 13 đại biểu đề ra ba nhiệm vụ trước mắt: “Củng cố và phát triển Đảng; Thâu phục quảng đại quần chúng lao động; Chống đế quốc chiến tranh”. Đại hội bầu Ban Chấp hành Trung ương gồm 9 ủy viên chính thức và 4 ủy viên dự khuyết. Hạn chế là chưa có chủ trương chiến lược phù hợp, chưa tập hợp lực lượng toàn dân tộc. Đại hội vẫn cho rằng cách mạng phản đế và cách mạng điền địa phải “cùng đi với nhau”.",
      thuatNgu: [
        { tu: "Thâu phục", nghia: "Thu hút, vận động để quần chúng đi theo mình." },
        { tu: "Điền địa", nghia: "Ruộng đất. Cách mạng điền địa là giải quyết vấn đề ruộng đất." }
      ],
      ghiChu: "Slide 6 (tr. 25) ghi Đại hội họp từ ngày 27 đến 31/3/1935 và Ban Chấp hành Trung ương có 13 đồng chí. Sách ghi 9 ủy viên chính thức và 4 ủy viên dự khuyết, cộng lại cũng là 13.",
      nguon: [
        { t: "sach", p: [46], m: "II.1.2" },
        { t: "sach", p: [49], m: "II.1.3", q: "đánh dấu sự phục hồi hệ thống tổ chức đảng và phong trào cách mạng quần chúng" },
        { t: "sach", p: [49], m: "II.1.3", q: "Chính sách Đại hội Ma Cao vạch ra không sát với phong trào cách mạng thế giới và trong nước lúc bấy giờ", cua: "Chủ tịch Hồ Chí Minh" },
        { t: "slide6", p: [25, 26] }
      ]
    }
  ]
},
{
  id: 6, chuong: 1, sao: 2,
  ten: "Phong trào dân chủ 1936 - 1939",
  moc: "1935 - 1939",
  cauMo: "Tạm chưa nêu khẩu hiệu đánh đổ đế quốc Pháp, Đảng chọn cách đấu tranh nào?",
  canh: [
    {
      id: "b6c1", ten: "Thế giới đổi hướng", moc: "7/1935 - 1936",
      lop1: "7/1935: Đại hội VII Quốc tế Cộng sản xác định kẻ thù trước mắt là chủ nghĩa phát xít, cần lập mặt trận nhân dân. 1936: Mặt trận nhân dân Pháp thắng cử, nhiều tù chính trị được trả tự do.",
      lop2: "Vì sao một cuộc bầu cử ở Pháp lại ảnh hưởng tới Đông Dương? Phát xít Đức, Italia, Nhật Bản liên kết thành khối “Trục”, ráo riết chuẩn bị chiến tranh. Lê Hồng Phong dẫn đầu đoàn Đảng Cộng sản Đông Dương dự Đại hội VII ở Mátxcơva. Chính phủ Mặt trận nhân dân Pháp ban bố nhiều quyền tự do dân chủ, có những quyền được áp dụng ở thuộc địa. Trong nước, hậu quả khủng hoảng kinh tế còn kéo dài, mọi tầng lớp đều mong muốn có những cải cách dân chủ.",
      thuatNgu: [{ tu: "Chủ nghĩa phát xít", nghia: "Chế độ độc tài, hiếu chiến, lúc đó cầm quyền ở Đức, Italia, Nhật Bản." }],
      nguon: [
        { t: "sach", p: [50, 51], m: "II.2.1" },
        { t: "sach", p: [50], m: "II.2.1", q: "kẻ thù nguy hiểm trước mắt của nhân dân thế giới chưa phải là chủ nghĩa đế quốc nói chung mà là chủ nghĩa phát xít" },
        { t: "slide7", p: [4, 5] }
      ]
    },
    {
      id: "b6c2", ten: "Hội nghị 26/7/1936: đổi mục tiêu trước mắt", moc: "26/7/1936", trongTam: true,
      lop1: "Hội nghị họp tại Thượng Hải, Lê Hồng Phong chủ trì. Nhiệm vụ trước mắt: chống phát xít, chống chiến tranh đế quốc, chống phản động thuộc địa và tay sai, đòi tự do, dân chủ, cơm áo và hòa bình.",
      lop2: "Đảng có bỏ mục tiêu đánh đổ đế quốc không? Không. Nhiệm vụ chiến lược vẫn giữ, nhưng cuộc vận động quần chúng chưa tới trình độ trực tiếp đánh đổ đế quốc Pháp. Vì vậy Hội nghị tạm thời chưa nêu khẩu hiệu “Đánh đổ đế quốc Pháp”, mà nêu “Tự do, dân chủ, cơm áo và hòa bình”. Đảng chủ trương lập Mặt trận Thống nhất nhân dân phản đế Đông Dương, chuyển sang các hình thức công khai, hợp pháp và nửa hợp pháp, vẫn giữ vững hoạt động bí mật.",
      thuatNgu: [
        { tu: "Phản động thuộc địa", nghia: "Bọn cầm quyền ở Đông Dương ra sức vơ vét, khủng bố phong trào đấu tranh." },
        { tu: "Hợp pháp, nửa hợp pháp", nghia: "Đấu tranh trong phạm vi luật lúc đó cho phép, hoặc tận dụng những kẽ hở của luật." }
      ],
      ghiChu: "Slide 7 (tr. 6) ghi tên mặt trận gọn là Mặt trận nhân dân phản đế.",
      nguon: [
        { t: "sach", p: [51, 52], m: "II.2.1" },
        { t: "sach", p: [51], m: "II.2.1", q: "chống phát xít, chống chiến tranh đế quốc, chống bọn phản động thuộc địa và tay sai, đòi tự do, dân chủ, cơm áo và hòa bình" },
        { t: "slide7", p: [6] }
      ]
    },
    {
      id: "b6c3", ten: "Chọn việc nào làm trước?", moc: "10/1936", trongTam: true,
      lop1: "Văn kiện Chung quanh vấn đề chiến sách mới nêu nhận thức mới: giải phóng dân tộc không nhất định phải gắn chặt với cách mạng ruộng đất. Việc nào quan trọng hơn thì giải quyết trước.",
      lop2: "Đánh đế quốc và chia ruộng đất, có bắt buộc phải làm cùng lúc không? Luận cương 10/1930 coi ruộng đất là cái cốt của cách mạng tư sản dân quyền. Nay Đảng viết: nếu việc chia đất ngăn trở cuộc đấu tranh phản đế thì phải lựa chọn, “Nghĩa là chọn địch nhân chính, nguy hiểm nhất, để tập trung lực lượng của một dân tộc mà đánh cho được toàn thắng”. Nhận thức này phù hợp với tinh thần Cương lĩnh đầu tiên, bước đầu khắc phục hạn chế của Luận cương.",
      thuatNgu: [
        { tu: "Phản đế", nghia: "Chống đế quốc." },
        { tu: "Điền địa", nghia: "Ruộng đất. Cách mạng điền địa là giải quyết vấn đề ruộng đất." }
      ],
      nguon: [
        { t: "sach", p: [44], m: "II.1.2" },
        { t: "sach", p: [52, 53], m: "II.2.1" },
        { t: "sach", p: [52], m: "II.2.1", q: "Cuộc dân tộc giải phóng không nhất định phải kết chặt với cuộc cách mạng điền địa.", cua: "Chung quanh vấn đề chiến sách mới" },
        { t: "slide7", p: [6] }
      ]
    },
    {
      id: "b6c4", ten: "Đông Dương Đại hội", moc: "1936 - 1937", trongTam: true,
      lop1: "Đảng vận động lập “Ủy ban trù bị Đông Dương Đại hội”. Khắp nơi lập các “Ủy ban hành động”, riêng Nam Kỳ có 600, tổ chức mít tinh, hội họp để thu thập dân nguyện.",
      lop2: "Muốn đòi quyền lợi, trước hết phải gom được tiếng nói của dân. Nhân việc Chính phủ Mặt trận nhân dân Pháp cử phái đoàn điều tra thuộc địa, Đảng phát động nhân dân thu thập nguyện vọng gửi tới phái đoàn. Ngày 15/9/1936, Bộ trưởng Bộ Thuộc địa Pháp cho phép dùng mọi biện pháp để ngăn chặn. Đông Dương Đại hội bị cấm. Đầu năm 1937, quần chúng lại biểu dương lực lượng dưới danh nghĩa “đón rước” phái viên Gôđa và Toàn quyền Brêviê, đưa đơn “dân nguyện”.",
      thuatNgu: [{ tu: "Dân nguyện", nghia: "Nguyện vọng của nhân dân, được ghi lại để gửi tới chính quyền." }],
      nguon: [
        { t: "sach", p: [55, 56], m: "II.2.2" },
        { t: "sach", p: [55], m: "II.2.2", q: "quần chúng sôi nổi tổ chức các cuộc mít tinh, hội họp để tập hợp “dân nguyện”" },
        { t: "slide7", p: [7] }
      ]
    },
    {
      id: "b6c5", ten: "Từ Mặt trận Dân chủ đến Tự chỉ trích", moc: "3/1938 - 7/1939",
      lop1: "29 - 30/3/1938: Hội nghị Trung ương quyết định lập Mặt trận Dân chủ Đông Dương, bầu Nguyễn Văn Cừ làm Tổng Bí thư. 7/1939: phát hành tác phẩm Tự chỉ trích của Nguyễn Văn Cừ.",
      lop2: "Đấu tranh công khai thì làm những gì? Báo chí của Đảng và Mặt trận ra đời. Trường Chinh và Võ Nguyên Giáp viết Vấn đề dân cày. Theo sáng kiến của Đảng, Hội truyền bá quốc ngữ được lập. Mặt trận Dân chủ vận động tranh cử vào các Viện dân biểu và Hội đồng quản hạt Nam Kỳ. Còn Tự chỉ trích chống cả tả khuynh và hữu khuynh, là “một công cụ sắc bén trong cuộc đấu tranh phê bình và tự phê bình trong Đảng”.",
      thuatNgu: [{ tu: "Hữu khuynh", nghia: "Ở đây là quên mục đích cuối cùng của cách mạng, ngại để quần chúng đấu tranh." }],
      ghiChu: "Slide 7 (tr. 6) ghi Hội nghị 3/1938 xác định 4 nhiệm vụ trước mắt. Sách trình bày nhiệm vụ của hội nghị này theo từng mặt công tác, không gọi là 4 nhiệm vụ.",
      nguon: [
        { t: "sach", p: [53, 54, 55], m: "II.2.1" },
        { t: "sach", p: [56, 57], m: "II.2.2" },
        { t: "sach", p: [57], m: "II.2.2", q: "một công cụ sắc bén trong cuộc đấu tranh phê bình và tự phê bình trong Đảng" },
        { t: "slide7", p: [6, 8, 9] }
      ]
    },
    {
      id: "b6c6", ten: "Cuộc vận động để lại gì?", moc: "1936 - 1939", trongTam: true,
      lop1: "Đội quân chính trị quần chúng hàng triệu người được tập hợp, giác ngộ và rèn luyện. Uy tín của Đảng được mở rộng. Phong trào là một bước chuẩn bị cho thắng lợi của Cách mạng Tháng Tám.",
      lop2: "Đòi cải cách có phải là đích đến? Đảng nhận thức rõ “những yêu sách đó tự nó không phải là mục đích cuối cùng”, mà là một chặng đường. Đến 4/1938, Đảng có 1.597 đảng viên hoạt động bí mật và hơn 200 hoạt động công khai. Đảng có thêm kinh nghiệm về gắn mục tiêu trước mắt với mục tiêu chiến lược, về mặt trận rộng rãi, về kết hợp bí mật và công khai. Chiến tranh thế giới thứ hai bùng nổ (9/1939), thời kỳ vận động dân chủ kết thúc.",
      nguon: [
        { t: "sach", p: [57, 58], m: "II.2.2" },
        { t: "sach", p: [58], m: "II.2.2", q: "Đội quân chính trị quần chúng gồm hàng triệu người được tập hợp, giác ngộ và rèn luyện." },
        { t: "slide7", p: [10] }
      ]
    }
  ]
},
{
  id: 7, chuong: 1, sao: 3,
  ten: "Đặt giải phóng dân tộc lên hàng đầu",
  moc: "9/1939 - 1944",
  cauMo: "Ba hội nghị trong chưa đầy hai năm, Đảng đổi hướng ra sao để mở đường cho Cách mạng Tháng Tám?",
  canh: [
    {
      id: "b7c1", ten: "Một cổ hai tròng", moc: "9/1939 - 9/1940",
      lop1: "1/9/1939: Đức tấn công Ba Lan, chiến tranh thế giới thứ hai bùng nổ. 23/9/1940: quân Nhật vượt biên giới, đánh chiếm Lạng Sơn. Pháp đầu hàng rồi câu kết với Nhật, nhân dân chịu cảnh “một cổ hai tròng”.",
      lop2: "Những quyền vừa giành được có còn giữ được không? Ngày 28/9/1939, Toàn quyền Đông Dương ra nghị định cấm tuyên truyền cộng sản. Hội ái hữu, nghiệp đoàn bị giải tán, báo chí bị đóng cửa. Hơn 7 vạn lính Việt Nam bị bắt sang Pháp. Chính sách “kinh tế chỉ huy” vơ vét sức người, sức của cho chiến tranh. Đảng nhanh chóng rút vào hoạt động bí mật. Ngày 29/9/1939, Thông cáo của Trung ương nêu hướng mới: “Hoàn cảnh Đông Dương sẽ bước đến vấn đề dân tộc giải phóng…”.",
      thuatNgu: [{ tu: "Một cổ hai tròng", nghia: "Cùng lúc chịu hai ách thống trị, của Pháp và của Nhật." }],
      nguon: [
        { t: "sach", p: [59, 60, 61], m: "II.3.1" },
        { t: "sach", p: [60], m: "II.3.1", q: "Pháp và Nhật câu kết với nhau để thống trị và bóc lột nhân dân Đông Dương" },
        { t: "slide8", p: [4, 5] }
      ]
    },
    {
      id: "b7c2", ten: "Hội nghị 11/1939: bước đổi hướng đầu tiên", moc: "6 - 8/11/1939", trongTam: true,
      lop1: "Họp ở Bà Điểm (Gia Định), Nguyễn Văn Cừ chủ trì. Đặt đánh đổ đế quốc, giải phóng dân tộc lên trước. Tạm gác khẩu hiệu “cách mạng ruộng đất”, lập Mặt trận thống nhất dân tộc phản đế Đông Dương.",
      lop2: "Đổi hướng có phải là bỏ nông dân? Không. Hội nghị “lấy quyền lợi dân tộc làm tối cao”, cả vấn đề ruộng đất cũng phải nhằm mục đích ấy. Khẩu hiệu mới là chống địa tô cao, chống cho vay nặng lãi, tịch thu ruộng đất của đế quốc và địa chủ phản bội quyền lợi dân tộc chia cho dân cày. Đảng chuyển từ đòi dân sinh, dân chủ sang trực tiếp đánh đổ chính quyền đế quốc và tay sai, từ hợp pháp sang bí mật và bất hợp pháp.",
      thuatNgu: [{ tu: "Phản phong", nghia: "Chống phong kiến. Đi cặp với phản đế là chống đế quốc." }],
      nguon: [
        { t: "sach", p: [61, 62, 63], m: "II.3.1" },
        { t: "sach", p: [62], m: "II.3.1", q: "đứng trên lập trường giải phóng dân tộc, lấy quyền lợi dân tộc làm tối cao", cua: "Nghị quyết Hội nghị Trung ương 11/1939" },
        { t: "slide8", p: [6, 7] }
      ]
    },
    {
      id: "b7c3", ten: "Những tiếng súng báo hiệu", moc: "9/1940 - 1/1941",
      lop1: "Khởi nghĩa Bắc Sơn (27/9/1940), khởi nghĩa Nam Kỳ (đêm 22 rạng 23/11/1940), binh biến Đô Lương (13/1/1941) đều thất bại: thời cơ chưa chín muồi, kẻ thù còn mạnh, lực lượng chưa được chuẩn bị đầy đủ.",
      lop2: "Vì sao lệnh hoãn không kịp tới Nam Kỳ? Trung ương họp tháng 11/1940 đã quyết định đình chỉ khởi nghĩa. Nhưng Phan Đăng Lưu bị địch bắt khi về Sài Gòn truyền đạt chỉ thị, còn lệnh khởi nghĩa đã về đến các địa phương. Kế hoạch bị lộ, cuộc khởi nghĩa bị đàn áp khốc liệt. Dù thất bại, ba cuộc nổi dậy là “những tiếng súng báo hiệu cho cuộc khởi nghĩa toàn quốc”. Đội du kích Bắc Sơn được duy trì, sau đó phát triển thành Cứu quốc quân.",
      thuatNgu: [{ tu: "Binh biến", nghia: "Binh lính nổi dậy chống lại chỉ huy của mình. Ở Đô Lương là binh lính người Việt trong quân đội Pháp." }],
      ghiChu: "Slide 8 (tr. 12) ghi Khởi nghĩa Nam Kỳ nổ ra ngày 23/11/1940.",
      nguon: [
        { t: "sach", p: [68, 69, 70, 72], m: "II.3.2" },
        { t: "sach", p: [70], m: "II.3.2", q: "là bước đầu đấu tranh bằng võ lực của các dân tộc ở một nước Đông Dương" },
        { t: "slide8", p: [12] }
      ]
    },
    {
      id: "b7c4", ten: "Hội nghị 11/1940: chưa thật dứt khoát", moc: "6 - 9/11/1940",
      lop1: "Họp ở Đình Bảng (Bắc Ninh), Trường Chinh làm quyền Tổng Bí thư. Duy trì lực lượng vũ trang Bắc Sơn, đình chỉ khởi nghĩa Nam Kỳ. Chưa thật sự dứt khoát đặt giải phóng dân tộc lên hàng đầu.",
      lop2: "Vì sao sách nói là chưa thật dứt khoát? Hội nghị xác định đúng kẻ thù chính là đế quốc phát xít Pháp - Nhật. Nhưng nghị quyết vẫn cho rằng “Cách mạng phản đế và cách mạng thổ địa phải đồng thời tiến, không thể cái làm trước cái làm sau”. Câu trả lời dứt khoát phải chờ tới Hội nghị 5/1941. Trước đó, ngày 28/1/1941, sau 30 năm hoạt động ở nước ngoài, Nguyễn Ái Quốc về nước, ở và làm việc tại hang Cốc Bó (Cao Bằng), trực tiếp lãnh đạo phong trào.",
      thuatNgu: [{ tu: "Thổ địa", nghia: "Ruộng đất. Cách mạng thổ địa và cách mạng điền địa là một." }],
      nguon: [
        { t: "sach", p: [64, 65, 66], m: "II.3.1" },
        { t: "sach", p: [65], m: "II.3.1", q: "chưa thật sự dứt khoát với chủ trương đặt nhiệm vụ giải phóng dân tộc lên hàng đầu" },
        { t: "slide8", p: [8, 9] }
      ]
    },
    {
      id: "b7c5", ten: "Hội nghị 5/1941: “phải thay đổi chiến lược”", moc: "10 - 19/5/1941", trongTam: true,
      lop1: "Hội nghị Trung ương lần thứ tám họp ở Pác Bó (Cao Bằng), Nguyễn Ái Quốc chủ trì. Cách mạng chỉ giải quyết một vấn đề cần kíp: dân tộc giải phóng. Hội nghị hoàn chỉnh chủ trương đề ra từ 11/1939.",
      lop2: "Lần này Đảng nói dứt khoát thế nào? Hội nghị khẳng định: “Chưa chủ trương làm cách mạng tư sản dân quyền mà chủ trương làm cách mạng giải phóng dân tộc”. Khẩu hiệu đánh đổ địa chủ tiếp tục tạm gác, thay bằng chia lại ruộng đất công, giảm tô, giảm tức. Vấn đề dân tộc được giải quyết trong khuôn khổ từng nước, theo chính sách “dân tộc tự quyết”. Trường Chinh làm Tổng Bí thư. Những hạn chế của Luận cương 10/1930 được khắc phục triệt để.",
      thuatNgu: [{ tu: "Dân tộc tự quyết", nghia: "Mỗi dân tộc tự quyết định vận mệnh của mình. Ở đây là từng nước Đông Dương." }],
      nguon: [
        { t: "sach", p: [65, 66, 67, 68], m: "II.3.1" },
        { t: "sach", p: [68], m: "II.3.1", q: "khắc phục triệt để những hạn chế của Luận cương chính trị tháng 10/1930" },
        { t: "slide8", p: [10, 11] }
      ]
    },
    {
      id: "b7c6", ten: "Việt Minh: ai yêu nước đều có chỗ", moc: "5 - 10/1941", trongTam: true,
      lop1: "Hội nghị 5/1941 lập Mặt trận Việt Minh, các tổ chức quần chúng đều mang tên Hội Cứu quốc. Nhiệm vụ trung tâm: chuẩn bị khởi nghĩa vũ trang, đi từ khởi nghĩa từng phần tới tổng khởi nghĩa.",
      lop2: "Muốn vào Hội Cứu quốc có phải hiểu chủ nghĩa cộng sản không? Nghị quyết trả lời: “điều cốt yếu hơn hết là họ có tinh thần cứu quốc và muốn tranh đấu cứu quốc”. Thợ thuyền, dân cày, phú nông, địa chủ, tư bản bản xứ, ai yêu nước cũng có thể cùng đứng trong mặt trận. Cách mạng thành công sẽ lập nước Việt Nam Dân chủ Cộng hòa, nhà nước “của chung cả toàn thể dân tộc”. Ngày 25/10/1941, Việt Minh công bố Tuyên ngôn, Chương trình và Điều lệ.",
      thuatNgu: [
        { tu: "Việt Minh", nghia: "Tên gọi tắt của Việt Nam độc lập đồng minh." },
        { tu: "Khởi nghĩa từng phần", nghia: "Nổi dậy giành chính quyền ở từng địa phương trước, khi nơi đó có đủ điều kiện." }
      ],
      nguon: [
        { t: "sach", p: [67, 68], m: "II.3.1" },
        { t: "sach", p: [71], m: "II.3.2" },
        { t: "sach", p: [67], m: "II.3.1", q: "ai có lòng yêu nước thương nòi sẽ cùng nhau thống nhất mặt trận" },
        { t: "slide8", p: [10, 14] }
      ]
    },
    {
      id: "b7c7", ten: "Chuẩn bị trên mọi mặt trận", moc: "1941 - 1944", trongTam: true,
      lop1: "1943: Đề cương về văn hóa Việt Nam nêu ba nguyên tắc dân tộc, khoa học, đại chúng. 6/1944: Đảng Dân chủ Việt Nam tham gia Việt Minh. Cuối năm 1944: lập Hội Văn hóa cứu quốc.",
      lop2: "Muốn khởi nghĩa, có phải chỉ lo vũ khí? Đảng xác định văn hóa là một trong ba mặt trận cách mạng. Việt Minh ra nhiều tờ báo, ngay trong nhà tù cũng có báo bí mật. Tháng 8/1943, hai căn cứ Bắc Sơn - Võ Nhai và Cao Bằng được nối liền. Cuộc đấu tranh có nhiều mất mát: ngày 26/8/1941, Pháp xử bắn Nguyễn Văn Cừ, Phan Đăng Lưu, Võ Văn Tần, Hà Huy Tập, Nguyễn Thị Minh Khai; ngày 6/9/1942, Lê Hồng Phong hy sinh trong nhà tù Côn Đảo.",
      thuatNgu: [{ tu: "Đại chúng", nghia: "Của đông đảo nhân dân, phục vụ nhân dân." }],
      nguon: [
        { t: "sach", p: [70, 71, 72, 73], m: "II.3.2" },
        { t: "sach", p: [72], m: "II.3.2", q: "chủ trương xây dựng một nền văn hóa mới theo ba nguyên tắc: dân tộc, khoa học và đại chúng" },
        { t: "slide8", p: [15, 16] }
      ]
    },
    {
      id: "b7c8", ten: "Ba mươi tư đội viên", moc: "22/12/1944", trongTam: true,
      lop1: "22/12/1944: Đội Việt Nam tuyên truyền giải phóng quân ra đời ở Nguyên Bình (Cao Bằng) với 34 đội viên. Đội đẩy mạnh vũ trang tuyên truyền, kết hợp chính trị và quân sự, xây dựng cơ sở cách mạng.",
      lop2: "Vì sao tên đội có chữ “tuyên truyền”? Cuối năm 1944, Cao - Bắc - Lạng gấp rút chuẩn bị phát động chiến tranh du kích. Hồ Chí Minh ra lệnh đình lại, vì thời kỳ toàn dân khởi nghĩa chưa tới và “nay chính trị còn trọng hơn quân sự”. Người chỉ thị lập Đội, giao cho Võ Nguyên Giáp thi hành. Ba ngày sau khi ra đời, Đội thắng liên tiếp hai trận Phai Khắt (25/12/1944) và Nà Ngần (26/12/1944). Đây là đội quân chủ lực đầu tiên của cách mạng Việt Nam.",
      thuatNgu: [{ tu: "Vũ trang tuyên truyền", nghia: "Đơn vị có vũ khí nhưng lấy vận động nhân dân, xây dựng cơ sở làm việc chính." }],
      nguon: [
        { t: "sach", p: [73, 74], m: "II.3.2" },
        { t: "sach", p: [74], m: "II.3.2", q: "Đội đẩy mạnh vũ trang tuyên truyền, kết hợp chính trị và quân sự, xây dựng cơ sở cách mạng" },
        { t: "slide8", p: [16] }
      ]
    }
  ]
},
{
  id: 8, chuong: 1, sao: 3,
  ten: "Cao trào kháng Nhật và Tổng khởi nghĩa Tháng Tám",
  moc: "3 - 9/1945",
  cauMo: "Sáu tháng của năm 1945, từ đêm Nhật đảo chính Pháp tới ngày Tuyên ngôn Độc lập.",
  canh: [
    {
      id: "b8c1", ten: "Nhật, Pháp bắn nhau", moc: "9 - 12/3/1945", trongTam: true,
      lop1: "Tối 9/3/1945, Nhật đảo chính Pháp. Chỉ thị 12/3/1945 xác định Nhật là kẻ thù chính trước mắt, đổi khẩu hiệu thành “Đánh đuổi phát xít Nhật!”, phát động cao trào kháng Nhật làm tiền đề cho tổng khởi nghĩa.",
      lop2: "Nhật vừa lật Pháp, đã tổng khởi nghĩa ngay được chưa? Chưa. Ban Thường vụ Trung ương mở rộng họp từ chập tối 9/3 ở chùa Đồng Kỵ, rồi chuyển sang Đình Bảng (Bắc Ninh), do Trường Chinh chủ trì. Chỉ thị nhận định khủng hoảng chính trị sâu sắc nhưng điều kiện khởi nghĩa “chưa thực sự chín muồi”. Vì vậy phải phát động cao trào kháng Nhật cứu nước, đi từ hình thức thấp đến hình thức cao, “Sẵn sàng chuyển qua hình thức tổng khởi nghĩa một khi đã đủ điều kiện”.",
      thuatNgu: [{ tu: "Đảo chính", nghia: "Dùng sức mạnh lật đổ chính quyền đang có. Ở đây là Nhật lật đổ Pháp để một mình chiếm Đông Dương." }],
      nguon: [
        { t: "sach", p: [75, 76, 77], m: "II.3.3" },
        { t: "sach", p: [76], m: "II.3.3", q: "đế quốc phát xít Nhật là kẻ thù chính - kẻ thù cụ thể trước mắt - duy nhất của nhân dân Đông Dương", cua: "Chỉ thị Nhật, Pháp bắn nhau và hành động của chúng ta" },
        { t: "slide8", p: [18, 19, 20] }
      ]
    },
    {
      id: "b8c2", ten: "Cao trào kháng Nhật, cứu nước", moc: "3 - 8/1945", trongTam: true,
      lop1: "Khởi nghĩa từng phần nổ ra ở nhiều nơi. 15/5/1945: quyết định thống nhất các lực lượng thành Việt Nam giải phóng quân. 4/6/1945: lập Khu giải phóng. Phong trào “phá kho thóc, giải quyết nạn đói” lan rộng.",
      lop2: "Vì sao một khẩu hiệu cứu đói lại thành trọng tâm công tác? Từ cuối năm 1944 đến đầu năm 1945, nạn đói trầm trọng diễn ra ở Bắc Kỳ và Bắc Trung Kỳ. Phá kho thóc của Nhật vừa cứu đói, vừa biến lòng căm thù thành hành động cứu nước. Khởi nghĩa Ba Tơ (Quảng Ngãi) thắng lợi. Hội nghị quân sự cách mạng Bắc Kỳ quyết định xây dựng bảy chiến khu chống Nhật. Khu giải phóng Việt Bắc trở thành căn cứ địa chính của cách mạng cả nước.",
      nguon: [
        { t: "sach", p: [77, 78, 79], m: "II.3.3" },
        { t: "sach", p: [79], m: "II.3.3", q: "Cao trào kháng Nhật cứu nước là một cuộc khởi nghĩa từng phần và chiến tranh du kích cục bộ, giành chính quyền ở những nơi có điều kiện." },
        { t: "slide8", p: [21, 22, 23, 24] }
      ]
    },
    {
      id: "b8c3", ten: "Chạy đua với thời gian", moc: "12 - 15/8/1945", trongTam: true,
      lop1: "15/8/1945: Nhật đầu hàng Đồng minh. Quân Nhật ở Đông Dương hoang mang, chính phủ Trần Trọng Kim rệu rã, quân Đồng minh chưa vào. Thời cơ xuất hiện, phải giành chính quyền trước khi quân Đồng minh tới.",
      lop2: "Thời cơ có thể kéo dài bao lâu? Sách ví việc giành chính quyền “như một cuộc chạy đua nước rút với quân Đồng minh”. Đảng không đợi đến ngày Nhật tuyên bố đầu hàng. Ngày 12/8/1945, vừa nhận tin Nhật đề nghị ngừng bắn, Thường vụ Trung ương và Hồ Chí Minh đã quyết định Tổng khởi nghĩa. Ngày 13/8/1945, Ủy ban Khởi nghĩa toàn quốc được thành lập do Trường Chinh trực tiếp phụ trách. 23 giờ cùng ngày, Ủy ban ra Quân lệnh số I, hạ lệnh Tổng khởi nghĩa.",
      nguon: [
        { t: "sach", p: [79, 80], m: "II.3.4" },
        { t: "sach", p: [80], m: "II.3.4", q: "Cơ hội có một cho quân dân Việt Nam vùng dậy giành lấy quyền độc lập của nước nhà", cua: "Quân lệnh số I" },
        { t: "slide8", p: [25, 26] }
      ]
    },
    {
      id: "b8c4", ten: "Ba ngày ở Tân Trào", moc: "14 - 16/8/1945", trongTam: true,
      lop1: "14 - 15/8/1945: Hội nghị toàn quốc của Đảng nêu ba nguyên tắc: tập trung, thống nhất, kịp thời. 16/8/1945: Đại hội Quốc dân tán thành Tổng khởi nghĩa, lập Ủy ban Giải phóng dân tộc, Hồ Chí Minh làm Chủ tịch.",
      lop2: "Ba nguyên tắc nghĩa là gì? Tập trung lực lượng vào những việc chính; thống nhất về quân sự, chính trị, hành động và chỉ huy; kịp thời hành động, không bỏ lỡ cơ hội. Phải đánh chiếm ngay những nơi chắc thắng, không kể thành phố hay thôn quê. Hơn 60 đại biểu dự Đại hội Quốc dân, thông qua 10 chính sách của Việt Minh. Ngay sau Đại hội, Hồ Chí Minh gửi thư kêu gọi: “Toàn quốc đồng bào hãy đứng dậy đem sức ta mà tự giải phóng cho ta…”.",
      nguon: [
        { t: "sach", p: [80, 81], m: "II.3.4" },
        { t: "sach", p: [80], m: "II.3.4", q: "Tập trung - tập trung lực lượng vào những việc chính; Thống nhất - thống nhất về mọi phương diện quân sự, chính trị, hành động và chỉ huy; Kịp thời - kịp thời hành động, không bỏ lỡ cơ hội" },
        { t: "slide8", p: [27, 28, 29, 30] }
      ]
    },
    {
      id: "b8c5", ten: "Mười lăm ngày", moc: "14 - 28/8/1945", trongTam: true,
      lop1: "Bốn tỉnh giành chính quyền sớm nhất: Hải Dương, Bắc Giang, Hà Tĩnh, Quảng Nam. Thắng lợi ở Hà Nội (19/8), Huế (23/8), Sài Gòn (25/8) có ý nghĩa quyết định. Trong 15 ngày, chính quyền về tay nhân dân.",
      lop2: "Chưa nhận được lệnh, các địa phương có chờ không? Từ ngày 14 đến ngày 18/8/1945, nhiều đảng bộ nắm vững các chỉ thị trước đó đã chủ động lãnh đạo nhân dân nổi dậy. Ở Hà Nội, cuộc mít tinh chiều 17/8 ủng hộ chính phủ Trần Trọng Kim trở thành cuộc tuần hành ủng hộ Việt Minh. Ngày 19/8, hơn một vạn quân Nhật ở Hà Nội không dám chống cự. Huế thắng lợi nhanh chóng và không đổ máu. Sáng 25/8, hơn 1 triệu người biểu tình tuần hành ở Sài Gòn.",
      ghiChu: "Con số 15 ngày (14 - 28/8/1945) lấy từ slide 8 (tr. 31).",
      nguon: [
        { t: "sach", p: [82, 83, 84], m: "II.3.4" },
        { t: "sach", p: [84], m: "II.3.4", q: "đập tan các cơ quan đầu não của kẻ thù có ý nghĩa quyết định thắng lợi của cuộc Tổng khởi nghĩa trong cả nước" },
        { t: "slide8", p: [31] }
      ]
    },
    {
      id: "b8c6", ten: "Tuyên ngôn Độc lập", moc: "25/8 - 2/9/1945", trongTam: true,
      lop1: "30/8/1945: Bảo Đại thoái vị. 2/9/1945: Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập, nước Việt Nam Dân chủ Cộng hòa ra đời. Nhân dân từ thân phận nô lệ bước lên địa vị người chủ đất nước.",
      lop2: "Vì sao phải khẩn trương? Phải xác lập vị thế người chủ đất nước trước khi quân Đồng minh đến. Ngày 25/8/1945, Hồ Chí Minh từ Tân Trào về Hà Nội. Ủy ban Giải phóng dân tộc được cải tổ thành Chính phủ Cách mạng lâm thời gồm 15 thành viên. Một số ủy viên Việt Minh tự nguyện rút để mời nhân sĩ ngoài Việt Minh. Tại nhà số 48 phố Hàng Ngang, Hồ Chí Minh soạn thảo bản Tuyên ngôn, khẳng định “Nước Việt Nam có quyền hưởng tự do và độc lập”.",
      thuatNgu: [{ tu: "Thoái vị", nghia: "Vua rời bỏ ngôi." }],
      nguon: [
        { t: "sach", p: [83, 84, 85, 86, 87], m: "II.3.4" },
        { t: "sach", p: [89, 90], m: "II.4" },
        { t: "sach", p: [87], m: "II.3.4", q: "Nước Việt Nam có quyền hưởng tự do và độc lập, và sự thực đã trở thành một nước tự do và độc lập.", cua: "Tuyên ngôn Độc lập" },
        { t: "slide8", p: [32] }
      ]
    },
    {
      id: "b8c7", ten: "Vì sao thắng, để lại gì?", moc: "1930 - 1945", trongTam: true,
      lop1: "Sự lãnh đạo của Đảng là nhân tố chủ yếu nhất. Cách mạng Tháng Tám là cách mạng giải phóng dân tộc điển hình, mở ra kỷ nguyên độc lập tự do. Đảng trở thành đảng cầm quyền.",
      lop2: "Có phải chỉ nhờ thời cơ? Hoàn cảnh khách quan rất thuận lợi, nhưng thắng lợi còn là kết quả của 15 năm đấu tranh, qua ba cao trào 1930-1931, 1936-1939 và 1939-1945. Bốn bài học: đặt giải phóng dân tộc lên hàng đầu; tập hợp mọi lực lượng yêu nước trên cơ sở liên minh công nông; kết hợp đấu tranh chính trị với vũ trang, chớp đúng thời cơ; xây dựng Đảng vững mạnh. Vì chưa làm cách mạng ruộng đất nên tính chất dân chủ “chưa được đầy đủ và sâu sắc”.",
      nguon: [
        { t: "sach", p: [87, 88], m: "II.3.4" },
        { t: "sach", p: [88, 89, 90, 91], m: "II.4" },
        { t: "sach", p: [88], m: "II.3.4", q: "Sự lãnh đạo của Đảng là nhân tố chủ yếu nhất, quyết định thắng lợi của Cách mạng Tháng Tám năm 1945." }
      ]
    }
  ]
},
{
  id: 9, chuong: 2, sao: 3,
  ten: "Giữ chính quyền non trẻ",
  moc: "1945 - 1946",
  cauMo: "Vừa độc lập đã phải lo nạn đói, nạn dốt và giặc ngoại xâm. Chính quyền non trẻ đứng vững bằng cách nào?",
  canh: [
    {
      id: "b9c1", ten: "Ngàn cân treo sợi tóc", moc: "Cuối năm 1945", trongTam: true,
      lop1: "Thuận lợi: nước độc lập, nhân dân làm chủ, Đảng cầm quyền. Khó khăn: nạn đói, gần 95% dân số mù chữ, kho bạc trống rỗng, hơn 20 vạn quân Tưởng ở miền Bắc, quân Anh và quân Pháp ở miền Nam.",
      lop2: "Vì sao gọi là “ngàn cân treo sợi tóc”? 50% ruộng đất bị bỏ hoang, kho bạc chỉ có 1,2 triệu đồng Đông Dương. Từ vĩ tuyến 16 trở ra Bắc, hơn 20 vạn quân Tưởng kéo vào, theo chân là Việt Quốc, Việt Cách đòi tham gia chính quyền. Ở miền Nam, 2 vạn quân Anh - Ấn đổ bộ, núp sau là quân Pháp. Không nước lớn nào công nhận Nhà nước Việt Nam Dân chủ Cộng hòa. Rạng sáng 23/9/1945, Pháp nổ súng ở Sài Gòn.",
      thuatNgu: [{ tu: "Quân Tưởng", nghia: "Quân của Tưởng Giới Thạch, tức Trung Hoa Dân quốc, vào miền Bắc để tước vũ khí quân Nhật." }],
      nguon: [
        { t: "sach", p: [104, 105, 106], m: "2.I.1.1" },
        { t: "sach", p: [106], m: "2.I.1.1", q: "vận mệnh chính quyền cách mạng non trẻ của Việt Nam như “ngàn cân treo sợi tóc”" },
        { t: "sach", p: [110], m: "2.I.1.2" },
        { t: "slide9", p: [7, 8, 9] }
      ]
    },
    {
      id: "b9c2", ten: "Vừa kháng chiến, vừa kiến quốc", moc: "25/11/1945", trongTam: true,
      lop1: "Chỉ thị Kháng chiến kiến quốc: kẻ thù chính là thực dân Pháp xâm lược. Bốn nhiệm vụ: củng cố chính quyền, chống Pháp, bài trừ nội phản, cải thiện đời sống. Khẩu hiệu: “Dân tộc trên hết”, “Tổ quốc trên hết”.",
      lop2: "Giành được chính quyền rồi, cách mạng đã xong chưa? Chỉ thị trả lời: vẫn là cách mạng dân tộc giải phóng, đang tiếp diễn vì nước ta chưa hoàn toàn độc lập. Trước đó, ngày 3/9/1945, Hồ Chí Minh nêu ba nhiệm vụ lớn nhất: chống giặc đói, giặc dốt, giặc ngoại xâm. Về ngoại giao, nguyên tắc là thêm bạn, bớt thù: với Tưởng là “Hoa - Việt thân thiện”, với Pháp là độc lập về chính trị, nhân nhượng kinh tế. Về quân sự, chuẩn bị kháng chiến lâu dài.",
      thuatNgu: [{ tu: "Kiến quốc", nghia: "Xây dựng đất nước." }, { tu: "Nội phản", nghia: "Kẻ phản bội ở trong nước." }],
      nguon: [
        { t: "sach", p: [106, 107], m: "2.I.1.2" },
        { t: "sach", p: [106], m: "2.I.1.2", q: "Kẻ thù chính của cách mạng Việt Nam lúc này là thực dân Pháp xâm lược, phải tập trung ngọn lửa đấu tranh vào chúng." },
        { t: "slide9", p: [10, 11] }
      ]
    },
    {
      id: "b9c3", ten: "Diệt giặc đói, giặc dốt", moc: "1945 - 1946", trongTam: true,
      lop1: "Giặc đói: tăng gia sản xuất, hũ gạo tiết kiệm, Tuần lễ vàng, giảm tô 25%. Đầu năm 1946, nạn đói cơ bản được đẩy lùi. Giặc dốt: Bình dân học vụ, cuối năm 1946 thêm hơn 2,5 triệu người biết chữ.",
      lop2: "Kho bạc trống rỗng, lấy gì để chống đói? Chính quyền dựa vào dân. Toàn dân tăng gia sản xuất, lập hũ gạo tiết kiệm, góp Tuần lễ vàng, Quỹ độc lập, Quỹ Nam bộ kháng chiến. Nhiều thứ thuế vô lý của chế độ cũ bị xóa bỏ, đồng giấy bạc Việt Nam được phát hành. Cùng lúc, phong trào Bình dân học vụ dạy chữ quốc ngữ cho toàn dân, vận động xây dựng nếp sống mới. Ngày 15/11/1945, nền đại học dưới chế độ mới khai giảng năm học đầu tiên.",
      nguon: [
        { t: "sach", p: [107, 108], m: "2.I.1.2" },
        { t: "sach", p: [107], m: "2.I.1.2", q: "Kết quả là đến đầu năm 1946, nạn đói cơ bản được đẩy lùi, đời sống nhân dân ổn định" },
        { t: "slide9", p: [12, 13] }
      ]
    },
    {
      id: "b9c4", ten: "Lá phiếu đầu tiên", moc: "6/1 - 9/11/1946", trongTam: true,
      lop1: "6/1/1946: Tổng tuyển cử, bầu 333 đại biểu Quốc hội. 2/3/1946: Quốc hội họp kỳ đầu tiên, bầu Chính phủ chính thức do Hồ Chí Minh làm Chủ tịch. 9/11/1946: Quốc hội thông qua bản Hiến pháp đầu tiên.",
      lop2: "Một chính quyền cần gì để thật sự là của dân? Cần lá phiếu của dân. Ngày 6/1/1946, cả nước đi bầu Quốc hội đầu tiên. Slide ghi hơn 89% cử tri đi bỏ phiếu. Chính phủ chính thức gồm 10 bộ. Các địa phương cũng bầu Hội đồng nhân dân, kiện toàn Ủy ban hành chính. Ngày 29/5/1946, Hội Liên hiệp Quốc dân Việt Nam (Liên Việt) ra đời, Huỳnh Thúc Kháng làm Hội trưởng, đoàn kết các đảng phái yêu nước và đồng bào yêu nước vô đảng phái.",
      nguon: [
        { t: "sach", p: [108], m: "2.I.1.2" },
        { t: "sach", p: [108], m: "2.I.1.2", q: "Ngày 9/11/1946, Quốc hội thông qua bản Hiến pháp dân chủ đầu tiên của nước Việt Nam Dân chủ Cộng hòa" },
        { t: "slide9", p: [14, 15] }
      ]
    },
    {
      id: "b9c5", ten: "Nam Bộ đi trước", moc: "Từ 23/9/1945", trongTam: true,
      lop1: "23/9/1945: Pháp nổ súng ở Sài Gòn, nhân dân Nam Bộ đứng lên kháng chiến. Ủy ban kháng chiến lập bốn mặt trận, ngăn không cho địch đánh ra ngoại thành. Cả nước chi viện sức người, sức của cho Nam Bộ.",
      lop2: "Kháng chiến chống Pháp bắt đầu từ bao giờ? Ở Nam Bộ là từ 23/9/1945. Sáng hôm đó, Xứ ủy và Ủy ban nhân dân Nam Bộ họp tại số nhà 629 đường Cây Mai, Chợ Lớn, quyết định phát động nhân dân kháng chiến. Ngày 26/9, Hồ Chí Minh gửi thư cho đồng bào Nam Bộ. Từ tháng 10/1945, Pháp có thêm viện binh, đánh rộng ra các tỉnh. Lực lượng ta lui về nông thôn, lập các căn cứ như Chiến khu Đ, Đồng Tháp Mười, U Minh.",
      nguon: [
        { t: "sach", p: [105], m: "2.I.1.1" },
        { t: "sach", p: [108, 109], m: "2.I.1.2" },
        { t: "sach", p: [109], m: "2.I.1.2", q: "Chính phủ và toàn quốc đồng bào sẽ hết sức giúp những chiến sĩ và nhân dân hiện đang hy sinh tranh đấu để giữ vững nền độc lập của nước nhà", cua: "Thư của Chủ tịch Hồ Chí Minh gửi đồng bào Nam bộ" },
        { t: "slide9", p: [18, 19] }
      ]
    },
    {
      id: "b9c6", ten: "Hòa với Tưởng", moc: "9/1945 - 3/1946", trongTam: true,
      lop1: "Muốn tập trung chống Pháp thì phải tránh đối đầu nhiều kẻ thù một lúc. Sách lược với quân Tưởng: “triệt để lợi dụng mâu thuẫn kẻ thù, hòa hoãn, nhân nhượng có nguyên tắc”.",
      lop2: "Nhân nhượng những gì? Chính phủ lâm thời được cải tổ thành Chính phủ liên hiệp, gồm Việt Minh, Việt Cách và Việt Quốc. Nguyễn Hải Thần, thủ lĩnh Việt Cách, giữ chức Phó Chủ tịch nước. Quân Tưởng được cấp một phần lương thực, được dùng đồng Quan kim, Quốc tệ. Ngày 25/11/1945, Đảng ra thông cáo “tự giải tán”, thực chất là rút vào hoạt động bí mật, chỉ để lại một bộ phận công khai mang tên “Hội nghiên cứu chủ nghĩa Mác ở Đông Dương”.",
      nguon: [
        { t: "sach", p: [110], m: "2.I.1.2" },
        { t: "sach", p: [110], m: "2.I.1.2", q: "Muốn tập trung chống Pháp, cần phải tránh một lúc đối đầu với nhiều kẻ thù." },
        { t: "slide9", p: [20] }
      ]
    },
    {
      id: "b9c7", ten: "Hòa để tiến", moc: "28/2 - 9/3/1946", trongTam: true,
      lop1: "6/3/1946, Hiệp định Sơ bộ: Pháp công nhận Việt Nam là một quốc gia tự do, ta đồng ý để 15.000 quân Pháp ra miền Bắc thay quân Tưởng. 9/3/1946: Chỉ thị Hòa để tiến giải thích vì sao phải hòa.",
      lop2: "Vì sao lại ký với kẻ thù chính? Ngày 28/2/1946, theo Hiệp ước Trùng Khánh, Pháp được ra Bắc thay quân Tưởng. Nếu đánh, ta phải đối phó nhiều kẻ thù cùng lúc. Chỉ thị Tình hình và chủ trương (3/3/1946) chọn tạm hòa hoãn với Pháp, đẩy nhanh quân Tưởng về nước. Ba ngày sau, Hồ Chí Minh ký Hiệp định Sơ bộ với Jean Sainteny tại Hà Nội. Quân Pháp sẽ rút dần trong 5 năm. Chỉ thị Hòa để tiến giải thích: hòa để bảo toàn lực lượng, chuẩn bị kháng chiến.",
      nguon: [
        { t: "sach", p: [110, 111], m: "2.I.1.2" },
        { t: "sach", p: [111], m: "2.I.1.2", q: "Chính phủ Pháp công nhận Việt Nam là một quốc gia tự do, có chính phủ, nghị viện, tài chính và quân đội riêng nằm trong Liên bang Đông Dương thuộc khối Liên hiệp Pháp" },
        { t: "slide9", p: [20] }
      ]
    },
    {
      id: "b9c8", ten: "Đi tới Fontainebleau", moc: "4 - 9/1946", trongTam: true,
      lop1: "Họp trù bị ở Đà Lạt. 31/5/1946: Phạm Văn Đồng dẫn đầu phái đoàn sang Paris. 6/7/1946: Hội nghị Fontainebleau khai mạc, không có kết quả. Tạm ước 14/9/1946 nhân nhượng thêm để có thời gian chuẩn bị.",
      lop2: "Đàm phán không thành, còn cách nào giữ hòa bình? Pháp không từ bỏ thái độ thực dân, Hội nghị Fontainebleau không đạt kết quả. Hồ Chí Minh, lúc đó sang thăm Pháp theo lời mời của Chính phủ Bidault, trực tiếp gặp Bộ trưởng Moutet. Hai bên ký bản Tạm ước: ta nhượng thêm một số quyền lợi kinh tế, văn hóa; cả hai cam kết đình chỉ chiến sự ở Nam Bộ và tiếp tục đàm phán. Đảng tranh thủ thời gian này để xây dựng lực lượng về mọi mặt.",
      ghiChu: "Sách (trang PDF 112) ghi bản Tạm ước 14/9/1946 được ký ngày 15/9/1946 tại nhà riêng của Bộ trưởng Moutet. Đề cương ghi ký ngày 14/9/1946. Web gọi theo tên văn kiện: Tạm ước 14/9/1946.",
      nguon: [
        { t: "sach", p: [112], m: "2.I.1.2" },
        { t: "sach", p: [112], m: "2.I.1.2", q: "phái đoàn Chính phủ Việt Nam Dân chủ Cộng hòa do Thủ tướng Phạm Văn Đồng dẫn đầu đã lên đường sang Paris" },
        { t: "decuong", p: [12] }
      ]
    }
  ]
},
{
  id: 10, chuong: 2, sao: 2,
  ten: "Toàn quốc kháng chiến",
  moc: "1946 - 1950",
  cauMo: "Càng nhân nhượng, Pháp càng lấn tới. Cả nước đứng lên, và đánh theo cách nào để thắng?",
  canh: [
    {
      id: "b10c1", ten: "Đêm 19 tháng 12", moc: "11 - 12/1946", trongTam: true,
      lop1: "18/12/1946: Pháp gửi tối hậu thư. Ban Thường vụ Trung ương Đảng họp ở làng Vạn Phúc (Hà Đông), quyết định phát động cả nước kháng chiến. 20 giờ ngày 19/12/1946, Hà Nội và các đô thị đồng loạt nổ súng.",
      lop2: "Còn nhân nhượng được nữa không? Cuối tháng 11/1946, Pháp đánh chiếm Hải Phòng, Lạng Sơn. Tối hậu thư đòi ta phá bỏ công sự, giải giáp lực lượng vũ trang, giao quyền giữ an ninh thủ đô cho chúng. Trưa 19/12, Ban Thường vụ điện cho các mặt trận: “Tất cả hãy sẵn sàng!”. Trong đêm, Hồ Chí Minh ra Lời kêu gọi toàn quốc kháng chiến. Quân dân Hà Nội giành giật với địch từng khu nhà, khu phố đến 17/2/1947. Các cơ quan Trung ương chuyển lên Việt Bắc.",
      ghiChu: "Sách không ghi ngày họp ở Vạn Phúc. Slide 10 (tr. 4) ghi hội nghị Ban Thường vụ ngày 19/12/1946.",
      nguon: [
        { t: "sach", p: [112, 113], m: "2.I.2.1" },
        { t: "sach", p: [113], m: "2.I.2.1", q: "Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ.", cua: "Lời kêu gọi toàn quốc kháng chiến, Chủ tịch Hồ Chí Minh" },
        { t: "slide10", p: [4] }
      ]
    },
    {
      id: "b10c2", ten: "Sáu văn kiện, một đường lối", moc: "1945 - 1947", trongTam: true,
      lop1: "Đường lối kháng chiến hình thành dần từ 1945 đến 1947. Ba văn kiện sau cùng: Chỉ thị Toàn dân kháng chiến (12/12/1946), Lời kêu gọi toàn quốc kháng chiến (19/12/1946), Kháng chiến nhất định thắng lợi của Trường Chinh (8/1947).",
      lop2: "Đường lối có phải viết xong trong một đêm? Không, nó được bổ sung qua sáu văn kiện. Ba văn kiện đầu ra đời khi ta còn tìm cách giữ hòa bình: Kháng chiến kiến quốc (25/11/1945), Tình hình và chủ trương (3/3/1946), Hòa để tiến (9/3/1946). Ba văn kiện sau gắn với cuộc kháng chiến toàn quốc. Mục tiêu: đánh đổ thực dân Pháp xâm lược, bảo vệ độc lập, tự do, thống nhất hoàn toàn. Đây là cuộc chiến tranh chính nghĩa, có tính chất dân tộc giải phóng và dân chủ mới.",
      nguon: [
        { t: "sach", p: [113, 114], m: "2.I.2.1" },
        { t: "sach", p: [114], m: "2.I.2.1", q: "Cuộc kháng chiến của dân tộc ta là một cuộc chiến tranh cách mạng của nhân dân, chiến tranh chính nghĩa. Nó có tính chất toàn dân, toàn diện và lâu dài", cua: "Trường Chinh" },
        { t: "slide10", p: [5] }
      ]
    },
    {
      id: "b10c3", ten: "Đánh thế nào để thắng?", moc: "1946 - 1947", trongTam: true,
      lop1: "Phương châm: kháng chiến toàn dân, toàn diện, lâu dài, dựa vào sức mình là chính. Quân đội nhân dân làm nòng cốt. Đánh địch trên mọi mặt trận, trong đó đấu tranh vũ trang là mũi nhọn, mang tính quyết định.",
      lop2: "Mỗi chữ nghĩa là gì? Toàn dân: động viên cả nước tích cực tham gia. Toàn diện: đánh cả về quân sự, chính trị, kinh tế, văn hóa, tư tưởng, ngoại giao. Lâu dài: vừa tiêu hao địch vừa xây dựng lực lượng ta. Dựa vào sức mình là chính: lấy nội lực dân tộc làm chỗ dựa chủ yếu, rồi tranh thủ quốc tế khi có điều kiện. Triển vọng: lâu dài, gian khổ, song nhất định thắng lợi.",
      nguon: [
        { t: "sach", p: [114, 115], m: "2.I.2.1" },
        { t: "sach", p: [114], m: "2.I.2.1", q: "Tiến hành cuộc chiến tranh nhân dân, thực hiện kháng chiến toàn dân, toàn diện, lâu dài, dựa vào sức mình là chính." },
        { t: "slide10", p: [6, 7] }
      ]
    },
    {
      id: "b10c4", ten: "Việt Bắc 1947", moc: "Thu đông 1947", trongTam: true,
      lop1: "Pháp huy động khoảng 15.000 quân, chia ba mũi đánh lên Việt Bắc. Sau 75 ngày đêm, ta bẻ gãy tất cả các mũi tiến công, bảo toàn cơ quan đầu não, đánh bại kế hoạch đánh nhanh, thắng nhanh của Pháp.",
      lop2: "Vì sao Pháp nhắm vào Việt Bắc? Đây là an toàn khu, nơi đóng của các cơ quan lãnh đạo kháng chiến. Ngày 15/10/1947, Ban Thường vụ ra Chỉ thị phải phá tan cuộc tấn công mùa đông của giặc Pháp. Những năm 1947-1950, thực lực kháng chiến lớn dần: lập Ủy ban kháng chiến hành chính các cấp, xây dựng nền văn hóa mới có tính chất dân tộc, khoa học, đại chúng, phát triển ba thứ quân gồm bộ đội chủ lực, bộ đội địa phương và dân quân du kích.",
      thuatNgu: [{ tu: "An toàn khu (ATK)", nghia: "Khu vực trong căn cứ địa được giữ bí mật, an toàn cho cơ quan lãnh đạo đóng." }],
      nguon: [
        { t: "sach", p: [115, 116], m: "2.I.2.1" },
        { t: "sach", p: [116], m: "2.I.2.1", q: "đánh bại âm mưu, kế hoạch đánh nhanh, thắng nhanh của thực dân Pháp" },
        { t: "slide10", p: [8, 9] }
      ]
    },
    {
      id: "b10c5", ten: "Biên giới 1950", moc: "1950", trongTam: true,
      lop1: "Đầu năm 1950, Trung Quốc, Liên Xô lần lượt đặt quan hệ ngoại giao với ta. Chiến dịch Biên giới (16/9 - 17/10/1950) thắng lớn, ta giành thế chủ động trên chiến trường chính Bắc Bộ.",
      lop2: "Làm sao mở được đường ra thế giới? Tháng 6/1950, Ban Thường vụ quyết định đánh dọc biên giới Việt - Trung, thuộc Cao Bằng và Lạng Sơn. Ba mục đích: tiêu diệt một bộ phận quan trọng sinh lực địch, mở rộng căn cứ địa Việt Bắc, tạo hành lang thông thương với Trung Quốc và các nước xã hội chủ nghĩa. Trước đó, ta đã phối hợp chiến đấu với quân dân Lào, Campuchia và Trung Quốc. Sau 30 ngày đêm, kháng chiến chuyển sang giai đoạn phát triển cao hơn.",
      nguon: [
        { t: "sach", p: [115, 116], m: "2.I.2.1" },
        { t: "sach", p: [116], m: "2.I.2.1", q: "chuyển từ thế bị động phòng ngự sang thế chủ động trên chiến trường chính Bắc bộ" },
        { t: "slide10", p: [9, 10, 11] }
      ]
    }
  ]
},
{
  id: 11, chuong: 2, sao: 3,
  ten: "Đại hội II và chiến thắng Điện Biên Phủ",
  moc: "1951 - 1954",
  cauMo: "Đảng ra hoạt động công khai, hậu phương lớn mạnh dần. Rồi tới 56 ngày đêm ở một thung lũng Tây Bắc.",
  canh: [
    {
      id: "b11c1", ten: "Đảng trở lại công khai", moc: "2/1951", trongTam: true,
      lop1: "Đại hội II, ngày 19/2/1951, ở Chiêm Hóa (Tuyên Quang). Đảng ra hoạt động công khai, lấy tên Đảng Lao động Việt Nam. Hồ Chí Minh làm Chủ tịch Đảng, Trường Chinh được bầu lại làm Tổng Bí thư.",
      lop2: "Đảng rút vào bí mật từ 25/11/1945, tới Đại hội II mới trở lại công khai. 158 đại biểu chính thức và 53 đại biểu dự khuyết thay mặt hơn 766.000 đảng viên. Hồ Chí Minh trình bày Báo cáo chính trị, rút ra bài học trong 21 năm hoạt động của Đảng. Trường Chinh trình bày đường lối cách mạng. Lê Văn Lương báo cáo về Điều lệ Đảng. Đại hội quyết định mỗi nước Đông Dương lập một đảng riêng. Ngày 11/3/1951, khối liên minh nhân dân Việt Nam - Lào - Campuchia ra đời.",
      ghiChu: "Slide 11 (tr. 4) ghi Đại hội họp từ ngày 11 đến ngày 19/2/1951. Web ghi theo sách.",
      nguon: [
        { t: "sach", p: [117], m: "2.I.3.1" },
        { t: "sach", p: [117], m: "2.I.3.1", q: "Đại hội quyết định thành lập ở mỗi nước Đông Dương một Đảng Cộng sản riêng." },
        { t: "sach", p: [119], m: "2.I.3.2" },
        { t: "slide11", p: [4, 6] }
      ]
    },
    {
      id: "b11c2", ten: "Chính cương 1951", moc: "2/1951", trongTam: true,
      lop1: "Xã hội Việt Nam có 3 tính chất: dân chủ nhân dân, một phần thuộc địa và nửa phong kiến. Đối tượng chính là đế quốc xâm lược. Nhiệm vụ chính trước mắt là hoàn thành giải phóng dân tộc.",
      lop2: "Ba nhiệm vụ là gì? Đánh đuổi đế quốc xâm lược, giành độc lập và thống nhất; xóa bỏ di tích phong kiến, làm cho người cày có ruộng; phát triển chế độ dân chủ nhân dân, gây cơ sở cho chủ nghĩa xã hội. Đối tượng phụ là phong kiến phản động. Động lực gồm bốn giai cấp: công nhân, nông dân, tiểu tư sản, tư sản dân tộc, ngoài ra còn những thân sĩ yêu nước và tiến bộ. Giai cấp công nhân lãnh đạo. Chính cương đưa ra 15 chính sách.",
      nguon: [
        { t: "sach", p: [118], m: "2.I.3.1" },
        { t: "sach", p: [118], m: "2.I.3.1", q: "Ba nhiệm vụ này khăng khít với nhau nhưng Đảng xác định nhiệm vụ chính trước mắt là hoàn thành giải phóng dân tộc." },
        { t: "slide11", p: [5] }
      ]
    },
    {
      id: "b11c3", ten: "Hậu phương vững lên", moc: "1951 - 1953", trongTam: true,
      lop1: "7/3/1951: Việt Minh và Liên Việt thống nhất thành Mặt trận Liên hiệp quốc dân Việt Nam. 4/1952: Hội nghị Trung ương lần thứ ba đề ra chỉnh Đảng, chỉnh quân. 4/12/1953: Quốc hội thông qua Luật cải cách ruộng đất.",
      lop2: "Tiền tuyến muốn thắng thì phía sau phải vững. Về kinh tế, ta tiếp tục tăng gia sản xuất, thực hành tiết kiệm, chấn chỉnh thuế khóa, tài chính. Từ đầu năm 1953, phát động nông dân triệt để giảm tô, giảm tức để tiến tới cải cách ruộng đất, thực hiện mục tiêu người cày có ruộng. Ngày 19/12/1953, Hồ Chí Minh ký ban hành Luật cải cách ruộng đất. Chỉnh Đảng, chỉnh quân được coi là nhiệm vụ trọng tâm của xây dựng Đảng, xây dựng quân đội.",
      nguon: [
        { t: "sach", p: [119], m: "2.I.3.2" },
        { t: "sach", p: [119], m: "2.I.3.2", q: "Đại hội toàn quốc thống nhất Việt Minh và Liên Việt để thành lập Mặt trận Liên hiệp quốc dân Việt Nam (Liên Việt)" },
        { t: "slide11", p: [8] }
      ]
    },
    {
      id: "b11c4", ten: "Những chiến dịch nối nhau", moc: "1951 - 1953", trongTam: true,
      lop1: "Ta mở Chiến dịch Hòa Bình (12/1951), Tây Bắc (10 - 12/1952), rồi cùng cách mạng Lào mở chiến dịch Thượng Lào. Tháng 5/1953, Pháp cử tướng H. Navarre sang làm Tổng chỉ huy, tìm lối thoát trong danh dự.",
      lop2: "Pháp gặp khó, Navarre làm gì? Tháng 7/1953, ông vạch kế hoạch mang tên mình: tập trung binh lực, hình thành những “quả đấm thép” để quyết chiến với chủ lực của ta. Điện Biên Phủ, một thung lũng vùng Tây Bắc, dần trở thành tập đoàn cứ điểm mạnh nhất Đông Dương. Cuối tháng 9/1953, Bộ Chính trị chủ trương mở cuộc tiến công chiến lược Đông Xuân 1953-1954, buộc địch phải phân tán lực lượng để đối phó. Một bên muốn gom quân lại, một bên buộc phải chia quân ra.",
      nguon: [
        { t: "sach", p: [118, 119], m: "2.I.3.2" },
        { t: "sach", p: [120], m: "2.I.3.3" },
        { t: "sach", p: [120], m: "2.I.3.3", q: "nhằm tiêu diệt sinh lực địch, bồi dưỡng lực lượng của ta, giữ vững thế chủ động, buộc địch phải phân tán lực lượng để đối phó" },
        { t: "slide11", p: [7] }
      ]
    },
    {
      id: "b11c5", ten: "Điện Biên Phủ", moc: "13/3 - 7/5/1954", trongTam: true,
      lop1: "6/12/1953: Bộ Chính trị quyết định mở Chiến dịch Điện Biên Phủ. 13/3/1954: nổ súng. Sau 56 ngày đêm, 3 đợt tiến công lớn, 17 giờ 30 phút ngày 7/5/1954, ta chiếm hầm chỉ huy, bắt sống tướng De Castries.",
      lop2: "Pháp - Mỹ gọi nơi này là “pháo đài khổng lồ không thể công phá”. Làm sao đánh được? Trước hết là kéo dãn lực lượng địch: từ tháng 11/1953, ta mở hàng loạt chiến dịch ở Lai Châu, Trung Lào, Hạ Lào và Đông Bắc Campuchia, Tây Nguyên, Thượng Lào. Hậu phương dồn sức, lập Ủy ban chi viện tiền tuyến và các Hội đồng cung cấp mặt trận. Chiến thắng làm xoay chuyển cục diện chiến tranh, tạo cơ sở cho cuộc đấu tranh ngoại giao ở Genève.",
      ghiChu: "Slide 11 (tr. 9) ghi quyết định mở chiến dịch ngày 6/12/1954. Chiến dịch kết thúc từ tháng 5/1954 nên slide gõ nhầm năm. Web ghi theo sách.",
      nguon: [
        { t: "sach", p: [120, 121], m: "2.I.3.3" },
        { t: "sach", p: [120], m: "2.I.3.3", q: "Ngày 6/12/1953, Bộ Chính trị đã quyết định mở Chiến dịch Điện Biên Phủ." },
        { t: "slide11", p: [9, 10] }
      ]
    },
    {
      id: "b11c6", ten: "Genève và năm bài học", moc: "8/5 - 21/7/1954", trongTam: true,
      lop1: "8/5/1954: Hội nghị Genève khai mạc. 21/7/1954: thỏa thuận. Đây là văn bản pháp lý quốc tế đầu tiên công nhận các quyền dân tộc cơ bản của Việt Nam, Lào, Campuchia. Vĩ tuyến 17 là giới tuyến quân sự tạm thời.",
      lop2: "Sau 75 ngày đàm phán, ta được gì? Pháp phải rút quân khỏi ba nước Đông Dương. Tháng 7/1956, hai miền sẽ Tổng tuyển cử để thống nhất đất nước. Mỹ không ký, nhưng cam kết tôn trọng Hiệp định. Miền Bắc được giải phóng hoàn toàn. Năm bài học: đường lối đúng đắn, sáng tạo; vừa kháng chiến vừa kiến quốc, chống đế quốc và chống phong kiến; kết hợp chiến tranh chính quy với chiến tranh du kích; xây dựng ba thứ quân; coi trọng xây dựng, chỉnh đốn Đảng.",
      nguon: [
        { t: "sach", p: [121], m: "2.I.3.3" },
        { t: "sach", p: [121], m: "2.I.3.3", q: "Đây là văn bản pháp lý quốc tế đầu tiên công nhận các quyền dân tộc cơ bản của nhân dân Việt Nam, Lào, Campuchia" },
        { t: "sach", p: [121, 122, 123], m: "2.I.4" },
        { t: "slide11", p: [11, 12] }
      ]
    }
  ]
},
{
  id: 12, chuong: 2, sao: 2,
  ten: "Hai miền, hai nhiệm vụ",
  moc: "1954 - 1960",
  cauMo: "Miền Bắc được giải phóng, miền Nam thì chưa. Đảng dẫn hai miền đi thế nào khi đất nước tạm chia đôi?",
  canh: [
    {
      id: "b12c1", ten: "Đất nước tạm chia hai miền", moc: "1954 - 1955", trongTam: true,
      lop1: "Sau Genève, miền Bắc hoàn toàn giải phóng, đi theo con đường xã hội chủ nghĩa. Miền Nam trở thành thuộc địa kiểu mới của đế quốc Mỹ. Đất nước tạm chia hai miền, hai chế độ chính trị.",
      lop2: "Có chờ được tới Tổng tuyển cử không? Mỹ nhảy vào thay chân Pháp, hậu thuẫn Ngô Đình Diệm. Ngày 17/7/1955, Diệm tuyên bố không có hiệp thương Tổng tuyển cử, rồi liên tiếp mở các cuộc càn quét, bắt bớ người yêu nước, cán bộ kháng chiến cũ. Thực chất, đây là cuộc chiến tranh đơn phương chống lại nhân dân miền Nam trong tay không có vũ khí. Từ ngày 5/9/1954, Bộ Chính trị đã nhận định kẻ thù cụ thể, trước mắt là đế quốc Mỹ, hiếu chiến Pháp và tay sai.",
      thuatNgu: [{ tu: "Hiệp thương", nghia: "Hai bên gặp nhau bàn bạc để đi tới thỏa thuận." }],
      nguon: [
        { t: "sach", p: [123, 124, 125, 126], m: "2.II.1.1" },
        { t: "sach", p: [124], m: "2.II.1.1", q: "miền Nam do chính quyền đối phương quản lý, trở thành thuộc địa kiểu mới của đế quốc Mỹ" },
        { t: "slide12", p: [6, 7, 17] }
      ]
    },
    {
      id: "b12c2", ten: "Miền Bắc: chia ruộng và sửa sai", moc: "1954 - 1956", trongTam: true,
      lop1: "7/1956: cải cách ruộng đất về cơ bản hoàn thành, chế độ chiếm hữu ruộng đất phong kiến bị xóa bỏ. Nhưng Đảng đã phạm những sai lầm nghiêm trọng. 9/1956: Trung ương công khai tự phê bình trước nhân dân.",
      lop2: "Phạm sai lầm rồi, Đảng xử lý thế nào? Hơn 2 triệu hộ nông dân được chia hơn 810.000 ha ruộng đất. Nhưng trong quá trình đó, Đảng đã phạm những sai lầm nghiêm trọng, phổ biến và kéo dài. Hội nghị Trung ương lần thứ 10 (9/1956) nghiêm khắc kiểm điểm, thi hành kỷ luật đối với một số Ủy viên Bộ Chính trị và Ủy viên Trung ương Đảng. Trước đó, tháng 9/1954, Bộ Chính trị nêu việc trước mắt: hàn gắn vết thương chiến tranh, phục hồi kinh tế.",
      nguon: [
        { t: "sach", p: [124, 125], m: "2.II.1.1" },
        { t: "sach", p: [125], m: "2.II.1.1", q: "công khai tự phê bình trước nhân dân, thi hành kỷ luật đối với một số Ủy viên Bộ Chính trị và Ủy viên Trung ương Đảng" },
        { t: "slide12", p: [9] }
      ]
    },
    {
      id: "b12c3", ten: "Kế hoạch ba năm", moc: "1957 - 1960", trongTam: true,
      lop1: "Kế hoạch ba năm 1958 - 1960: phát triển kinh tế, văn hóa, cải tạo xã hội chủ nghĩa đối với kinh tế cá thể, kinh tế tư bản tư doanh. 4/1959: hai nghị quyết riêng về việc cải tạo.",
      lop2: "Cải tạo ai, cải tạo cái gì? Là kinh tế cá thể và tư bản tư doanh. Hội nghị Trung ương 13 (12/1957) đánh giá thắng lợi khôi phục kinh tế. Hội nghị 14 (11/1958) đề ra kế hoạch ba năm. Hội nghị 16 (4/1959) thông qua hai nghị quyết về hợp tác hóa nông nghiệp và cải tạo công thương nghiệp tư bản tư doanh. Slide nêu ba nguyên tắc xây dựng hợp tác xã: tự nguyện, cùng có lợi, quản lý dân chủ. Miền Bắc trở thành hậu phương ổn định, vững mạnh.",
      thuatNgu: [{ tu: "Tư bản tư doanh", nghia: "Kinh tế do nhà tư sản tự bỏ vốn kinh doanh." }, { tu: "Kinh tế cá thể", nghia: "Từng hộ, từng người tự làm ăn bằng công cụ của mình." }],
      nguon: [
        { t: "sach", p: [125], m: "2.II.1.1" },
        { t: "sach", p: [125], m: "2.II.1.1", q: "đề ra kế hoạch ba năm phát triển kinh tế, văn hóa và cải tạo xã hội chủ nghĩa đối với kinh tế cá thể và kinh tế tư bản tư doanh (1958-1960)" },
        { t: "slide12", p: [14, 15] }
      ]
    },
    {
      id: "b12c4", ten: "Con đường của miền Nam", moc: "1954 - 1959", trongTam: true,
      lop1: "8/1956: Lê Duẩn viết dự thảo Đường lối cách mạng miền Nam: chỉ có con đường cách mạng. 1/1959: Hội nghị Trung ương 15 quyết định sử dụng bạo lực cách mạng, tiến tới khởi nghĩa vũ trang.",
      lop2: "Đấu tranh chính trị hay cầm súng? Sau Genève, lực lượng ở miền Nam rút vào bí mật, đấu tranh đòi hiệp thương tổng tuyển cử. Tháng 6/1956, Bộ Chính trị chấp nhận đấu tranh chính trị có vũ trang hỗ trợ trong hoàn cảnh nhất định. Đến Nghị quyết 15, hướng đi đã rõ: dùng hai lực lượng chính trị và vũ trang, kết hợp đấu tranh chính trị với đấu tranh quân sự, tiến tới khởi nghĩa vũ trang giành chính quyền. Nghị quyết tạo đà cho khởi nghĩa từng phần.",
      thuatNgu: [{ tu: "Bạo lực cách mạng", nghia: "Dùng sức mạnh của quần chúng, cả chính trị và vũ trang, để giành chính quyền." }],
      nguon: [
        { t: "sach", p: [126, 127, 128], m: "2.II.1.1" },
        { t: "sach", p: [127], m: "2.II.1.1", q: "muốn cứu nước và tự cứu mình, nhân dân miền Nam không có con đường nào khác ngoài con đường cách mạng" },
        { t: "slide12", p: [20, 21] }
      ]
    },
    {
      id: "b12c5", ten: "Đồng khởi", moc: "1959 - 1960", trongTam: true,
      lop1: "Phong trào Đồng khởi, tiêu biểu là Bến Tre, đưa cách mạng miền Nam từ thế giữ gìn lực lượng sang thế tiến công. 20/12/1960: Mặt trận Dân tộc giải phóng miền Nam ra đời.",
      lop2: "Miền Bắc đẩy mạnh chi viện theo đường Hồ Chí Minh: trên bộ là đường 559, trên biển là đường 759. Từ giữa năm 1959, khởi nghĩa nổ ra ở Nam Trung Bộ rồi lan khắp Nam Bộ, Tây Nguyên. Cuối năm 1960, nhân dân 1.383 xã lập chính quyền tự quản. Chiến tranh đơn phương của Mỹ thất bại. Tại xã Tân Lập (Tây Ninh), Mặt trận Dân tộc giải phóng miền Nam Việt Nam được thành lập, luật sư Nguyễn Hữu Thọ làm Chủ tịch.",
      nguon: [
        { t: "sach", p: [128], m: "2.II.1.1" },
        { t: "sach", p: [128], m: "2.II.1.1", q: "chuyển từ thế giữ gìn lực lượng sang thế tiến công" },
        { t: "slide12", p: [22] }
      ]
    }
  ]
},
{
  id: 13, chuong: 2, sao: 2,
  ten: "Đại hội III và cuộc đấu với Chiến tranh đặc biệt",
  moc: "1960 - 1965",
  cauMo: "Một đảng, một mục tiêu, nhưng hai miền làm hai cuộc cách mạng khác nhau cùng lúc.",
  canh: [
    {
      id: "b13c1", ten: "Hai chiến lược, một mục tiêu", moc: "5 - 10/9/1960", trongTam: true,
      lop1: "Đại hội III thực hiện đồng thời hai chiến lược: cách mạng xã hội chủ nghĩa ở miền Bắc và cách mạng dân tộc dân chủ nhân dân ở miền Nam. Lê Duẩn là Bí thư Thứ nhất.",
      lop2: "Hai miền làm hai việc khác nhau, sao vẫn là một đường lối? Vì trước mắt đều hướng vào một mục tiêu chung: giải phóng miền Nam, hòa bình, thống nhất đất nước. Đại hội kiên quyết giữ đường lối hòa bình để thống nhất, song luôn đề cao cảnh giác, sẵn sàng đối phó với mọi tình thế. Đó chính là đường lối giương cao ngọn cờ độc lập dân tộc và chủ nghĩa xã hội. Đại hội cũng thông qua báo cáo về kế hoạch 5 năm lần thứ nhất ở miền Bắc.",
      nguon: [
        { t: "sach", p: [128, 129, 130], m: "2.II.1.2" },
        { t: "sach", p: [129], m: "2.II.1.2", q: "thực hiện đồng thời hai chiến lược cách mạng khác nhau ở hai miền" },
        { t: "slide13", p: [4, 5, 6] }
      ]
    },
    {
      id: "b13c2", ten: "Quyết định nhất, quyết định trực tiếp", moc: "9/1960", trongTam: true,
      lop1: "Miền Bắc quyết định nhất đối với sự phát triển của toàn bộ cách mạng Việt Nam và sự nghiệp thống nhất nước nhà. Miền Nam quyết định trực tiếp đối với sự nghiệp giải phóng miền Nam.",
      lop2: "Hai chữ “quyết định” có trùng nhau không? Không. Miền Bắc xây dựng tiềm lực, bảo vệ căn cứ địa của cả nước, hậu thuẫn cho cách mạng miền Nam, chuẩn bị cho cả nước đi lên chủ nghĩa xã hội về sau. Vì thế miền Bắc giữ vai trò quyết định nhất. Miền Nam trực tiếp đánh đổ ách thống trị của đế quốc Mỹ và tay sai, nên giữ vai trò quyết định trực tiếp. Củng cố miền Bắc là tạo cơ sở vững mạnh cho đấu tranh thống nhất.",
      nguon: [
        { t: "sach", p: [129, 130], m: "2.II.1.2" },
        { t: "sach", p: [129], m: "2.II.1.2", q: "giữ vai trò quyết định nhất đối với sự phát triển của toàn bộ cách mạng Việt Nam và đối với sự nghiệp thống nhất nước nhà" },
        { t: "slide13", p: [8] }
      ]
    },
    {
      id: "b13c3", ten: "Miền Bắc thi đua", moc: "1961 - 1965", trongTam: true,
      lop1: "Các điển hình của kế hoạch 5 năm lần thứ nhất: Đại Phong (nông nghiệp, Quảng Bình), Duyên Hải (công nghiệp, Hải Phòng), Thành Công (thủ công nghiệp, Thanh Hóa), Bắc Lý (giáo dục, Hà Nam), Ba nhất (quân đội).",
      lop2: "Thi đua để làm gì? Để xây dựng bước đầu cơ sở vật chất - kỹ thuật của chủ nghĩa xã hội và làm hậu thuẫn cho miền Nam. Phong trào “Mỗi người làm việc bằng hai để đền đáp lại cho đồng bào miền Nam ruột thịt” lan rộng. Năm 1965, so với năm 1961, số bộ đội đưa vào miền Nam tăng 9 lần, số vật chất tăng 10 lần. Kế hoạch mới thực hiện được hơn bốn năm thì phải chuyển hướng để đối phó với chiến tranh phá hoại của Mỹ.",
      nguon: [
        { t: "sach", p: [130, 131], m: "2.II.1.2" },
        { t: "sach", p: [131], m: "2.II.1.2", q: "năm 1965 số bộ đội từ miền Bắc được đưa vào miền Nam tăng 9 lần, số vật chất tăng 10 lần so với năm 1961" }
      ]
    },
    {
      id: "b13c4", ten: "Chiến tranh đặc biệt", moc: "Từ năm 1961", trongTam: true,
      lop1: "Mỹ thực hiện “chiến tranh đặc biệt” theo công thức: cố vấn, vũ khí Mỹ và quân chủ lực Việt Nam Cộng hòa. Dự định bình định miền Nam trong 18 tháng, lập 17.000 ấp chiến lược, coi là “quốc sách”.",
      lop2: "Chiến tranh đơn phương thất bại, Mỹ đổi cách nào? Từ năm 1961, Mỹ chuyển sang “chiến tranh đặc biệt” với hai kế hoạch: Staley - Taylor (1961-1963) và Johnson - McNamara (1964-1965). Chiến thuật là “trực thăng vận” và “thiết xa vận”. Phía ta cũng tổ chức lại. Ngày 15/2/1961, các lực lượng vũ trang miền Nam thống nhất thành Quân giải phóng miền Nam Việt Nam. Trung ương Cục miền Nam được thành lập để chỉ đạo, Nguyễn Văn Linh làm Bí thư.",
      thuatNgu: [{ tu: "Trực thăng vận, thiết xa vận", nghia: "Đưa quân đi càn quét bằng máy bay lên thẳng, bằng xe bọc thép." }],
      ghiChu: "Về ngày lập Trung ương Cục, sách (trang PDF 132) ghi hai mốc: tháng 10/1961 trong bài và ngày 23/1/1961 ở chú thích. Chưa rõ mốc nào đúng nên web không hỏi về ngày này.",
      nguon: [
        { t: "sach", p: [131, 132], m: "2.II.1.2" },
        { t: "sach", p: [131], m: "2.II.1.2", q: "thực hiện công thức “cố vấn, vũ khí Mỹ và quân chủ lực Việt Nam Cộng hòa”" },
        { t: "slide13", p: [16] }
      ]
    },
    {
      id: "b13c5", ten: "Ba vùng, ba mũi", moc: "1/1961 và 2/1962", trongTam: true,
      lop1: "Đấu tranh vũ trang song song với đấu tranh chính trị. Tiến công trên ba vùng chiến lược: đô thị, nông thôn đồng bằng, nông thôn rừng núi, bằng ba mũi giáp công: quân sự, chính trị, binh vận.",
      lop2: "Mỗi vùng đánh một cách. Theo slide, vùng rừng núi lấy đấu tranh vũ trang là chủ yếu, đô thị lấy đấu tranh chính trị là chủ yếu, nông thôn đồng bằng kết hợp cả hai. Đây là quyết định chuyển từ khởi nghĩa từng phần sang chiến tranh cách mạng. Nhiệm vụ cụ thể là tiêu hao, tiêu diệt lực lượng quân đội Sài Gòn và làm phá sản quốc sách “ấp chiến lược”. Mặt trận Dân tộc giải phóng miền Nam Việt Nam làm thêm chức năng của chính quyền cách mạng.",
      thuatNgu: [{ tu: "Binh vận", nghia: "Vận động binh lính, sĩ quan bên phía đối phương." }],
      nguon: [
        { t: "sach", p: [131, 132], m: "2.II.1.2" },
        { t: "sach", p: [131], m: "2.II.1.2", q: "tiến công địch trên cả ba vùng chiến lược: đô thị, nông thôn đồng bằng và nông thôn rừng núi, bằng ba mũi giáp công: quân sự, chính trị và binh vận" },
        { t: "slide13", p: [15, 16, 17] }
      ]
    },
    {
      id: "b13c6", ten: "Ấp Bắc và sau đó", moc: "1963 - 1965", trongTam: true,
      lop1: "2/1/1963: chiến thắng Ấp Bắc (Mỹ Tho). Phong trào phá ấp chiến lược phát triển mạnh với phương châm “bám đất, bám làng”. Đầu năm 1965, chiến lược “Chiến tranh đặc biệt” hoàn toàn bị phá sản.",
      lop2: "Trận Ấp Bắc cho thấy điều gì? Sức mạnh của đấu tranh vũ trang kết hợp với đấu tranh chính trị và binh vận. Ở đô thị, từ năm 1963, học sinh, sinh viên, đồng bào Phật giáo đấu tranh sôi động. Được miền Bắc chi viện, quân giải phóng thắng ở Bình Giã (12/1964), Ba Gia (5/1965), Đồng Xoài (7/1965). Hệ thống ấp chiến lược bị phá trên 85%. Nửa triệu quân Sài Gòn cùng 2,5 vạn sĩ quan Mỹ không đủ sức làm “xương sống” của chiến lược này.",
      nguon: [
        { t: "sach", p: [132, 133], m: "2.II.1.2" },
        { t: "sach", p: [132], m: "2.II.1.2", q: "Tiêu biểu trong phong trào phá “ấp chiến lược” là chiến thắng vang dội ở Ấp Bắc (Mỹ Tho) vào ngày 2/1/1963" },
        { t: "slide13", p: [18] }
      ]
    }
  ]
},
{
  id: 14, chuong: 2, sao: 3,
  ten: "Cả nước chống Mỹ, giải phóng miền Nam",
  moc: "1965 - 1975",
  cauMo: "Quân Mỹ ồ ạt vào miền Nam, bom rơi xuống miền Bắc. Mười năm sau, đất nước thống nhất.",
  canh: [
    {
      id: "b14c1", ten: "Cả nước có chiến tranh", moc: "1965", trongTam: true,
      lop1: "Mỹ làm “Chiến tranh cục bộ”: đưa quân viễn chinh vào miền Nam, đánh phá miền Bắc. Trung ương phát động kháng chiến trong toàn quốc: miền Nam là tiền tuyến lớn, miền Bắc là hậu phương lớn.",
      lop2: "Trước hàng chục vạn quân Mỹ, Trung ương nhìn thế nào? So sánh lực lượng giữa ta và địch vẫn không thay đổi lớn; cuộc chiến tranh đó được đề ra trong thế thua, thế thất bại và bị động. Phương châm: đánh lâu dài, dựa vào sức mình là chính, càng đánh càng mạnh, tranh thủ thời cơ giành thắng lợi quyết định trong thời gian tương đối ngắn trên chiến trường miền Nam. Khẩu hiệu chung của nhân dân cả nước: “Tất cả để đánh thắng giặc Mỹ xâm lược”.",
      nguon: [
        { t: "sach", p: [133], m: "2.II.2.1" },
        { t: "sach", p: [133, 134, 135], m: "2.II.2.2" },
        { t: "sach", p: [135], m: "2.II.2.2", q: "miền Nam là tiền tuyến lớn, miền Bắc là hậu phương lớn" },
        { t: "slide14", p: [4, 5, 6, 9] }
      ]
    },
    {
      id: "b14c2", ten: "Hậu phương lớn", moc: "1964 - 1968", trongTam: true,
      lop1: "Từ 5/8/1964, Mỹ lấy cớ “sự kiện vịnh Bắc bộ” đánh phá miền Bắc. Miền Bắc vừa sản xuất vừa chiến đấu: “Ba sẵn sàng” của thanh niên, “Ba đảm đang” của phụ nữ, thâm canh tăng vụ.",
      lop2: "Mỹ đánh miền Bắc để làm gì? Để phá công cuộc xây dựng, ngăn miền Bắc chi viện miền Nam, đè bẹp ý chí chống Mỹ của cả dân tộc. Nhà máy sơ tán hoặc phân nhỏ để tiếp tục sản xuất. Nông dân “Tay cày tay súng”, công nhân “Tay búa, tay súng”. Với tiền tuyến thì “Thóc không thiếu một cân, quân không thiếu một người”. Quân dân miền Bắc bắn rơi 3.200 máy bay, bắn cháy 140 tàu chiến. Năm 1968, hơn 14 vạn cán bộ, chiến sĩ vào Nam.",
      nguon: [
        { t: "sach", p: [135, 136], m: "2.II.2.3" },
        { t: "sach", p: [135], m: "2.II.2.3", q: "Thanh niên có phong trào “Ba sẵn sàng”, phụ nữ có phong trào “Ba đảm đang”" },
        { t: "slide14", p: [11, 12, 14] }
      ]
    },
    {
      id: "b14c3", ten: "Vạn Tường và hai mùa khô", moc: "1965 - 1967", trongTam: true,
      lop1: "Năm 1965, ta thắng quân Mỹ ở Núi Thành (tháng 5), Vạn Tường (tháng 8), Plâyme (tháng 11). Sau Vạn Tường, cao trào “đánh Mỹ, diệt ngụy” dâng lên khắp miền Nam. Hai mùa khô 1965-1966, 1966-1967, Mỹ đều thất bại.",
      lop2: "Mỹ định làm gì? Dùng hai gọng kìm: “tìm diệt” quân giải phóng và “bình định” nông thôn. Lần thứ nhất, Mỹ huy động 70 vạn quân, trong đó gần 20 vạn quân Mỹ. Nông thôn kiên trì “bốn bám”: cấp trên bám cấp dưới, Đảng bám dân, dân bám đất, bộ đội du kích bám địch, cùng “ba mũi giáp công”. Cuối năm 1967, quân viễn chinh đã lên 48 vạn mà vẫn không đạt mục tiêu. Ngày 28/1/1967, Hội nghị Trung ương 13 quyết định mở thêm mặt trận ngoại giao.",
      nguon: [
        { t: "sach", p: [136, 137, 138], m: "2.II.2.3" },
        { t: "sach", p: [137], m: "2.II.2.3", q: "Sau chiến thắng Vạn Tường, một cao trào “đánh Mỹ, diệt ngụy” dâng lên mạnh mẽ khắp chiến trường miền Nam." },
        { t: "slide14", p: [16, 17, 18] }
      ]
    },
    {
      id: "b14c4", ten: "Mậu Thân 1968", moc: "1968", trongTam: true,
      lop1: "Đêm 30 rạng 31/1/1968: Tổng tiến công và nổi dậy Tết Mậu Thân. “Chiến tranh cục bộ” phá sản. Mỹ phải đàm phán ở Paris từ 13/5/1968 và ngừng hoàn toàn ném bom miền Bắc từ 1/11/1968.",
      lop2: "Đây là đòn tiến công chiến lược đánh vào tận hang ổ kẻ thù. Mỹ lùi từng bước: ném bom hạn chế từ vĩ tuyến 20 trở ra (31/3), sau đó ngừng hoàn toàn. Nhưng ta đã phạm sai lầm chủ quan trong đánh giá tình hình. Sau đợt Tết, ta không rút kinh nghiệm kịp thời, vẫn mở tiếp các đợt tiến công vào đô thị khi không còn yếu tố bất ngờ. Địch phản kích quyết liệt, cách mạng miền Nam tổn thất lớn, lâm vào thời kỳ khó khăn nghiêm trọng.",
      nguon: [
        { t: "sach", p: [138, 139], m: "2.II.2.3" },
        { t: "sach", p: [139], m: "2.II.2.3", q: "chúng ta đã phạm sai lầm chủ quan trong việc đánh giá tình hình, đề ra yêu cầu chưa sát với thực tế" },
        { t: "slide14", p: [18, 19] }
      ]
    },
    {
      id: "b14c5", ten: "Việt Nam hóa chiến tranh", moc: "1969 - 1972", trongTam: true,
      lop1: "Mỹ rút dần quân, đưa quân Sài Gòn vào thay: “dùng người Việt Nam đánh người Việt Nam”. Ta lấy nông thôn làm hướng tiến công chính, phối hợp với quân dân Lào, Campuchia, đánh bại “Lam Sơn 719” (1971).",
      lop2: "Đầu năm 1970, Mỹ và quân Vàng Pao lấn chiếm Cánh đồng Chum (Xiêng Khoảng, Lào). Tháng 3/1970, Mỹ dựng chính quyền tay sai ở Campuchia. Liên quân Lào - Việt Nam phản công, bảo vệ căn cứ địa chủ yếu của Lào. Năm 1971, ta cùng quân dân Lào đánh bại cuộc hành quân “Lam Sơn 719” ở Đường 9 - Nam Lào. Xuân - Hè năm 1972, ta tiến công chiến lược, bắt đầu từ hướng chủ yếu là Trị - Thiên, phá vỡ ba tuyến phòng ngự mạnh nhất của địch.",
      nguon: [
        { t: "sach", p: [140, 141, 142], m: "2.II.2.4" },
        { t: "sach", p: [141], m: "2.II.2.4", q: "quân Mỹ và đồng minh rút đến đâu, quân Việt Nam Cộng hòa thay thế đến đó" },
        { t: "slide14", p: [22] }
      ]
    },
    {
      id: "b14c6", ten: "Từ Hà Nội 12 ngày đêm tới Paris", moc: "1972 - 1973", trongTam: true,
      lop1: "Cuối năm 1972, miền Bắc đánh bại cuộc rải bom B.52 trong 12 ngày đêm, lập nên trận “Điện Biên Phủ trên không”. 27/1/1973: Mỹ phải ký Hiệp định Paris, chấp nhận rút quân khỏi Việt Nam.",
      lop2: "Ký rồi, đã hết chiến tranh chưa? Chưa. Ngay đêm 27/1/1973, quân đội Sài Gòn chiếm cảng Cửa Việt (Quảng Trị), rồi liên tiếp lấn chiếm vùng giải phóng. Hội nghị Trung ương 21 (7/1973) nêu rõ: con đường của miền Nam là bạo lực cách mạng, phải nắm vững thời cơ, giữ vững chiến lược tiến công. Từ tháng 10/1973, Trung ương Đảng chỉ đạo thành lập các quân đoàn chủ lực để tiêu diệt quân chủ lực của địch. Đường ống dẫn xăng dầu được nối từ miền Bắc vào tới Nam Bộ.",
      ghiChu: "Slide 14 (tr. 21) ghi Hiệp định Paris ký ngày 21/1/1973. Sách ghi 27/1/1973 ở nhiều trang, web theo sách.",
      nguon: [
        { t: "sach", p: [140, 142, 143], m: "2.II.2.4" },
        { t: "sach", p: [142], m: "2.II.2.4", q: "từ “đánh cho Mỹ cút” tiến lên “đánh cho ngụy nhào”" },
        { t: "slide14", p: [21] }
      ]
    },
    {
      id: "b14c7", ten: "Mùa Xuân 1975", moc: "10/3 - 30/4/1975", trongTam: true,
      lop1: "Chiến dịch Tây Nguyên mở đầu (10/3/1975), tiếp đến Huế, Đà Nẵng, cuối cùng là Chiến dịch Hồ Chí Minh (26/4 - 30/4/1975). 11 giờ 30 phút ngày 30/4/1975, lá cờ chiến thắng được cắm trên dinh Độc Lập.",
      lop2: "Kế hoạch là hai năm, vì sao xong ngay năm đầu? Bộ Chính trị đề ra kế hoạch hai năm 1975-1976, nhưng dự kiến sẵn: nếu thời cơ đến thì lập tức giải phóng miền Nam ngay trong năm 1975. Thắng lớn ở Tây Nguyên, ngày 18/3/1975, Bộ Chính trị quyết định giải phóng miền Nam trong năm 1975. Ngày 25/3, Bộ Chính trị xác định phải xong trước mùa mưa. Huế được giải phóng ngày 26/3, Đà Nẵng ngày 29/3. Ngày 2/5/1975, các địa phương còn lại cũng được giải phóng.",
      nguon: [
        { t: "sach", p: [143, 144], m: "2.II.2.4" },
        { t: "sach", p: [144], m: "2.II.2.4", q: "nếu thời cơ đến, vào đầu hoặc cuối năm 1975 thì lập tức giải phóng miền Nam ngay trong năm 1975" },
        { t: "slide14", p: [24] }
      ]
    },
    {
      id: "b14c8", ten: "Nhìn lại cả chặng đường", moc: "1954 - 1975", trongTam: true,
      lop1: "Thắng lợi chấm dứt ách thống trị hơn một thế kỷ của chủ nghĩa thực dân, mở ra kỷ nguyên cả nước hòa bình, thống nhất. Miền Bắc bảo đảm 80% bộ đội chủ lực cho miền Nam.",
      lop2: "Bài học: giương cao ngọn cờ độc lập dân tộc và chủ nghĩa xã hội; phương pháp đấu tranh đúng đắn, sáng tạo, cách mạng tổng hợp; tổ chức chiến đấu giỏi, thắng từng bước; coi trọng xây dựng Đảng, xây dựng lực lượng, tranh thủ sự ủng hộ quốc tế. Đảng cũng có hạn chế: có thời điểm đánh giá so sánh lực lượng ở miền Nam chưa thật đầy đủ, còn biểu hiện nóng vội, chủ quan, duy ý chí trong xây dựng chủ nghĩa xã hội ở miền Bắc.",
      nguon: [
        { t: "sach", p: [140], m: "2.II.2.4" },
        { t: "sach", p: [144, 145], m: "2.II.3" },
        { t: "sach", p: [145], m: "2.II.3", q: "kỷ nguyên cả nước hòa bình, thống nhất, cùng chung một nhiệm vụ chiến lược, đi lên chủ nghĩa xã hội" }
      ]
    }
  ]
},
{
  id: 15, chuong: 3, sao: 3,
  ten: "Thống nhất đất nước và tìm đường đổi mới",
  moc: "1975 - 1986",
  cauMo: "Nước nhà thống nhất, nhưng kinh tế khủng hoảng. Ba lần đột phá đã mở đường cho đổi mới.",
  canh: [
    {
      id: "b15c1", ten: "Một đất nước, hai chính phủ", moc: "9 - 11/1975", trongTam: true,
      lop1: "Miền Nam đã giải phóng nhưng hai miền vẫn còn hai nhà nước, hai chính phủ. 9/1975: Hội nghị Trung ương 24 chủ trương hoàn thành thống nhất nước nhà. 15 - 21/11/1975: Hiệp thương chính trị tại Sài Gòn.",
      lop2: "Non sông đã về một mối, vậy còn thiếu điều gì? Miền Bắc có Chính phủ Việt Nam Dân chủ Cộng hòa, miền Nam có Chính phủ Cách mạng lâm thời Cộng hòa miền Nam Việt Nam. Việc cấp bách là thống nhất nước nhà về mặt Nhà nước, vì thống nhất càng sớm thì càng phát huy nhanh sức mạnh của đất nước. Hội nghị Hiệp thương chính trị nhất trí: cần sớm tổ chức Tổng tuyển cử trên toàn lãnh thổ để bầu ra Quốc hội chung cho cả nước.",
      ghiChu: "Slide 15, trang 4 ghi Hội nghị Trung ương 24 họp tháng 8-1975. Sách và đề cương đều ghi 9/1975, nên web dùng 9/1975.",
      nguon: [
        { t: "sach", p: [157, 158], m: "3.I.1.1" },
        { t: "sach", p: [158], m: "3.I.1.1", q: "vừa là nguyện vọng tha thiết bậc nhất của đồng bào cả nước, vừa là quy luật khách quan của sự phát triển cách mạng Việt Nam" },
        { t: "decuong", p: [23] },
        { t: "slide15", p: [3, 4, 5] }
      ]
    },
    {
      id: "b15c2", ten: "Trên 23 triệu cử tri đi bầu", moc: "25/4/1976", trongTam: true,
      lop1: "Chỉ thị 228 (3/1/1976) nêu nguyên tắc: phổ thông, bình đẳng, trực tiếp và bỏ phiếu kín. 25/4/1976: cả nước đi bầu Quốc hội chung, tỷ lệ cử tri đi bầu đạt 98,77%.",
      lop2: "Hai miền đang có hai chính phủ, làm sao tổ chức chung một cuộc bầu cử? Hội đồng bầu cử toàn quốc có 22 đại biểu, mỗi miền cử 11 người, ngang nhau. Trường Chinh làm Chủ tịch, Phạm Hùng làm Phó Chủ tịch. Chỉ thị của Bộ Chính trị yêu cầu cả nước bầu trong cùng một ngày, và vận dụng cho hợp với điều kiện miền Nam. Đây là bước thắng lợi quyết định trên con đường thống nhất nước nhà về mặt Nhà nước.",
      nguon: [
        { t: "sach", p: [159, 160], m: "3.I.1.1" },
        { t: "sach", p: [159], m: "3.I.1.1", q: "phổ thông, bình đẳng, trực tiếp và bỏ phiếu kín" },
        { t: "slide15", p: [6, 8] }
      ]
    },
    {
      id: "b15c3", ten: "Tên nước mới", moc: "2/7/1976", trongTam: true,
      lop1: "24/6 - 3/7/1976: Quốc hội khóa VI họp kỳ đầu tiên. 2/7/1976: đặt tên nước là Cộng hòa Xã hội chủ nghĩa Việt Nam, Sài Gòn đổi tên thành Thành phố Hồ Chí Minh.",
      lop2: "Kỳ họp này quyết những gì? Tên nước, quốc kỳ, quốc huy, quốc ca, thủ đô là Hà Nội. Quốc hội bầu Tôn Đức Thắng làm Chủ tịch nước, Trường Chinh làm Chủ tịch Quốc hội, Phạm Văn Đồng làm Thủ tướng Chính phủ, và lập Ủy ban dự thảo Hiến pháp mới. Nước nhà đã thống nhất về mặt Nhà nước. Đó là cơ sở để thống nhất các lĩnh vực khác, là điều kiện tiên quyết để đưa cả nước quá độ lên chủ nghĩa xã hội.",
      nguon: [
        { t: "sach", p: [160, 161, 162], m: "3.I.1.1" },
        { t: "sach", p: [161], m: "3.I.1.1", q: "Quốc hội đã quyết định đặt tên nước ta là nước Cộng hòa Xã hội chủ nghĩa Việt Nam" },
        { t: "slide15", p: [6] }
      ]
    },
    {
      id: "b15c4", ten: "Đại hội IV: cả nước đi lên chủ nghĩa xã hội", moc: "14 - 20/12/1976", trongTam: true,
      lop1: "Đại hội IV đổi tên Đảng thành Đảng Cộng sản Việt Nam, bầu Lê Duẩn làm Tổng Bí thư. Chủ trương ưu tiên phát triển công nghiệp nặng hợp lý trên cơ sở phát triển nông nghiệp và công nghiệp nhẹ.",
      lop2: "Từ sản xuất nhỏ đi lên bằng cách nào? Đại hội chủ trương bỏ qua giai đoạn phát triển tư bản chủ nghĩa, đẩy mạnh công nghiệp hóa, gắn phát triển lực lượng sản xuất với xác lập và hoàn thiện quan hệ sản xuất mới. Sách cũng nêu hạn chế: chưa phát hiện những khuyết tật của mô hình chủ nghĩa xã hội đã bộc lộ rõ sau chiến tranh, đề ra chỉ tiêu vượt quá khả năng thực tế. Đó là những chủ trương nóng vội, thực tế đã không thực hiện được.",
      thuatNgu: [{ tu: "Quan hệ sản xuất", nghia: "Quan hệ giữa người với người khi làm ăn: ai sở hữu, ai quản lý, chia sản phẩm thế nào." }],
      nguon: [
        { t: "sach", p: [162, 163, 164], m: "3.I.1.2" },
        { t: "sach", p: [162], m: "3.I.1.2", q: "quyết định đổi tên Đảng Lao động Việt Nam thành Đảng Cộng sản Việt Nam" },
        { t: "slide15", p: [9, 11, 12] }
      ]
    },
    {
      id: "b15c5", ten: "Giữ hai đầu biên giới", moc: "1978 - 1979", trongTam: true,
      lop1: "Tây Nam: quân và dân ta đánh đuổi quân Pôn Pốt, 7/1/1979 cùng quân dân Campuchia giải phóng Phnôm Pênh. Phía Bắc: từ 17/2/1979, chiến đấu bảo vệ biên giới, tới 18/3/1979 Trung Quốc rút hết quân.",
      lop2: "Vừa hết chiến tranh, sao lại phải cầm súng? Từ năm 1975, tập đoàn Pôn Pốt thi hành chính sách diệt chủng ở Campuchia và nhiều lần tấn công đất ta. Cuối tháng 12/1978, chúng tiến công quy mô lớn trên toàn tuyến biên giới Tây Nam. Theo yêu cầu của Mặt trận Đoàn kết Dân tộc Cứu nước Campuchia, quân tình nguyện Việt Nam phối hợp giải phóng Phnôm Pênh. Ngày 17/2/1979, Trung Quốc huy động hơn 60 vạn quân tấn công toàn tuyến biên giới từ Lai Châu đến Quảng Ninh.",
      nguon: [
        { t: "sach", p: [166, 167], m: "3.I.1.2" },
        { t: "sach", p: [167], m: "3.I.1.2", q: "xóa bỏ tập đoàn diệt chủng Pôn Pốt" }
      ]
    },
    {
      id: "b15c6", ten: "Đột phá thứ nhất: cho sản xuất bung ra", moc: "8/1979 - 1/1981", trongTam: true,
      lop1: "8/1979: Hội nghị Trung ương 6 phá bỏ rào cản để “sản xuất bung ra”, bước đột phá đầu tiên. 1/1981: Chỉ thị 100 khoán sản phẩm đến nhóm và người lao động. Công nghiệp có Quyết định 25-CP và 26-CP.",
      lop2: "Làm tốt hay làm kém đều hưởng như nhau thì lấy đâu động lực? Kế hoạch tập trung quan liêu, thiếu căn cứ thực tế, nên nhiều nơi phải “khoán chui”, “xé rào”. Ban Bí thư cho thí điểm rồi ra Chỉ thị 100: khoán sản phẩm cuối cùng, người lao động gắn bó với kết quả. Xí nghiệp tự chủ hơn nhờ Quyết định 25-CP, còn 26-CP mở rộng trả lương khoán, lương sản phẩm. Thương mại thí điểm “mua cao, bán cao”, bù giá vào lương, thay cho “mua cung, bán cấp”.",
      thuatNgu: [{ tu: "Khoán sản phẩm", nghia: "Giao ruộng kèm mức sản phẩm phải nộp. Làm vượt mức thì được hưởng phần vượt." }],
      nguon: [
        { t: "sach", p: [164, 165, 166], m: "3.I.1.2" },
        { t: "sach", p: [165], m: "3.I.1.2", q: "khoán sản phẩm cuối cùng đến nhóm lao động và người lao động" },
        { t: "slide15", p: [14, 15, 18] }
      ]
    },
    {
      id: "b15c7", ten: "Đại hội V: đưa nông nghiệp lên trước", moc: "27 - 31/3/1982", trongTam: true,
      lop1: "Đại hội V coi nông nghiệp là mặt trận hàng đầu, đẩy mạnh sản xuất hàng tiêu dùng, tiếp tục xây dựng một số ngành công nghiệp nặng quan trọng. Lê Duẩn được bầu lại làm Tổng Bí thư.",
      lop2: "Khủng hoảng kinh tế - xã hội ngày càng trầm trọng, Mỹ vẫn bao vây cấm vận. Có nên dồn sức cho công nghiệp nặng nữa không? Đại hội nhận thức lại một số vấn đề, xác định mục tiêu, nhiệm vụ của chặng đường đầu tiên của thời kỳ quá độ. Nhiệm vụ trung tâm vẫn là công nghiệp hóa xã hội chủ nghĩa, nhưng thứ tự được sắp lại, coi trọng sản xuất nông nghiệp và hàng tiêu dùng hơn trước đó. Đây là điểm khác cần nhớ khi so với Đại hội IV.",
      nguon: [
        { t: "sach", p: [167, 168], m: "3.I.2.1" },
        { t: "sach", p: [168], m: "3.I.2.1", q: "coi nông nghiệp là mặt trận hàng đầu" },
        { t: "sach", p: [163], m: "3.I.1.2" },
        { t: "slide15", p: [16] }
      ]
    },
    {
      id: "b15c8", ten: "Hai bước đột phá cuối trước đổi mới", moc: "6/1985 - 8/1986", trongTam: true,
      lop1: "Đột phá thứ hai, 6/1985: Hội nghị Trung ương 8 khóa V xóa bao cấp, lấy giá - lương - tiền làm khâu đột phá. Đột phá thứ ba, 8/1986: Bộ Chính trị kết luận về quan điểm kinh tế, mở đường đổi mới.",
      lop2: "Mua thấp, bán thấp rồi bù lỗ thì kéo dài được bao lâu? Trung ương chủ trương cơ chế một giá, tính đủ chi phí hợp lý, trả lương bằng tiền có hàng hóa bảo đảm, chuyển sang hạch toán kinh doanh. Nhưng khi tổ chức thực hiện lại mắc sai lầm. Tháng 8/1986, Bộ Chính trị kết luận ba điểm: điều chỉnh cơ cấu sản xuất, thừa nhận kinh tế nhiều thành phần, đổi mới cơ chế quản lý. Ngày 10/7/1986, Lê Duẩn qua đời, Trường Chinh được bầu làm Tổng Bí thư.",
      thuatNgu: [{ tu: "Hạch toán kinh doanh", nghia: "Tự tính thu chi, lấy thu bù chi và có lãi, không chờ Nhà nước bù lỗ." }],
      nguon: [
        { t: "sach", p: [164, 165], m: "3.I.1.2" },
        { t: "sach", p: [168, 169], m: "3.I.2.2" },
        { t: "sach", p: [169], m: "3.I.2.2", q: "lấy giá - lương - tiền làm khâu đột phá để chuyển sang cơ chế hạch toán, kinh doanh xã hội chủ nghĩa" },
        { t: "slide15", p: [17, 18, 19] }
      ]
    }
  ]
},
{
  id: 16, chuong: 3, sao: 3,
  ten: "Đổi mới, ra khỏi khủng hoảng",
  moc: "1986 - 1996",
  cauMo: "Nhìn thẳng vào sự thật, rồi đổi mới. Mười năm sau, đất nước ra khỏi khủng hoảng.",
  canh: [
    {
      id: "b16c1", ten: "Nhìn thẳng vào sự thật", moc: "15 - 18/12/1986", trongTam: true,
      lop1: "Đại hội VI khởi xướng đường lối đổi mới toàn diện, bầu Nguyễn Văn Linh làm Tổng Bí thư. Bốn bài học, bài đầu tiên: trong toàn bộ hoạt động, Đảng phải quán triệt tư tưởng “lấy dân làm gốc”.",
      lop2: "Một đảng cầm quyền kiểm điểm mình thì nói những gì? Đại hội chỉ rõ các sai lầm nghiêm trọng và kéo dài về chủ trương, chính sách lớn, về chỉ đạo chiến lược và tổ chức thực hiện trong thời kỳ 1975 - 1986. Từ đó rút ra bốn bài học: lấy dân làm gốc; xuất phát từ thực tế, tôn trọng và hành động theo quy luật khách quan; kết hợp sức mạnh dân tộc với sức mạnh thời đại; chăm lo xây dựng Đảng ngang tầm một đảng cầm quyền.",
      nguon: [
        { t: "sach", p: [170, 171], m: "3.II.1.1" },
        { t: "sach", p: [170], m: "3.II.1.1", q: "nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật" },
        { t: "slide16", p: [3, 4] }
      ]
    },
    {
      id: "b16c2", ten: "Đổi mới những gì?", moc: "Đại hội VI", trongTam: true,
      lop1: "Đổi mới toàn diện: kinh tế, xã hội, quốc phòng, đối ngoại, xây dựng Đảng. Đổi mới tư duy, trước hết là tư duy kinh tế. Ba chương trình kinh tế lớn: lương thực - thực phẩm, hàng tiêu dùng, hàng xuất khẩu.",
      lop2: "Đổi mới bắt đầu từ đâu? Từ cách nghĩ về kinh tế. Đại hội thực hiện nhất quán chính sách phát triển nhiều thành phần kinh tế, xóa bỏ cơ chế tập trung quan liêu, hành chính, bao cấp, chuyển sang hạch toán, kinh doanh, kết hợp kế hoạch với thị trường. Mục tiêu trước mắt rất gần đời sống: sản xuất đủ tiêu dùng và có tích lũy. Hạn chế của Đại hội là chưa tìm ra giải pháp hiệu quả tháo gỡ tình trạng rối ren trong phân phối lưu thông.",
      nguon: [
        { t: "sach", p: [170, 171], m: "3.II.1.1" },
        { t: "sach", p: [170], m: "3.II.1.1", q: "kết hợp kế hoạch với thị trường" },
        { t: "slide16", p: [5] }
      ]
    },
    {
      id: "b16c3", ten: "Từ nhập gạo đến xuất khẩu gạo", moc: "1987 - 1989", trongTam: true,
      lop1: "1/1/1988: Luật Đầu tư nước ngoài có hiệu lực. 4/1988: Khoán 10 khoán đến nhóm hộ và hộ xã viên. Cuối 1988: xóa bỏ phân phối theo tem phiếu. 1989: xuất khẩu 1,2 triệu tấn gạo.",
      lop2: "Năm 1988 còn phải nhập hơn 45 vạn tấn gạo, vậy mà năm 1989 đã có dự trữ và xuất khẩu. Điều gì đã xảy ra? Tháng 4/1987, Hội nghị Trung ương 2 chuyển sang thu mua nông sản theo giá thỏa thuận. Tháng 11/1987, Quyết định 217 trao quyền tự chủ cho các doanh nghiệp. Rồi Khoán 10 coi hợp tác xã là đơn vị kinh tế tự chủ, tự quản, hộ gia đình xã viên là đơn vị nhận khoán. Các thành phần kinh tế bình đẳng trước pháp luật.",
      nguon: [
        { t: "sach", p: [171, 172], m: "3.II.1.1" },
        { t: "sach", p: [172], m: "3.II.1.1", q: "về khoán sản phẩm cuối cùng đến nhóm hộ và hộ xã viên (gọi tắt là Khoán 10)" },
        { t: "slide16", p: [12] }
      ]
    },
    {
      id: "b16c4", ten: "Giữ vững khi thế giới đảo lộn", moc: "1989 - 1991",
      lop1: "3/1989: Hội nghị Trung ương 6 chính thức dùng khái niệm hệ thống chính trị. 3/1990: Nghị quyết 8A về tình hình các nước xã hội chủ nghĩa, 8B về công tác quần chúng. Đối ngoại: thêm bạn, bớt thù.",
      lop2: "Các nước bạn lớn biến động, Đảng ứng phó ra sao? Biến động ở Liên Xô và Đông Âu khiến quan hệ kinh tế của các nước này với ta bị thu hẹp, trong khi Mỹ vẫn cấm vận. Trung ương xác định các nguyên tắc chỉ đạo đổi mới, tăng cường quan hệ giữa Đảng và nhân dân. Ngày 8/12/1991, chủ nghĩa xã hội ở Liên Xô sụp đổ. Đất nước đứng trước những thách thức hết sức nghiêm trọng, đòi hỏi tìm tòi giải pháp để tiếp tục đổi mới.",
      nguon: [
        { t: "sach", p: [171, 172, 173], m: "3.II.1.1" },
        { t: "sach", p: [172], m: "3.II.1.1", q: "mở rộng quan hệ đối ngoại theo phương châm thêm bạn bớt thù" },
        { t: "sach", p: [175], m: "3.II.1.2" }
      ]
    },
    {
      id: "b16c5", ten: "Cương lĩnh năm 1991", moc: "24 - 27/6/1991", trongTam: true,
      lop1: "Đại hội VII thông qua Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên chủ nghĩa xã hội, bầu Đỗ Mười làm Tổng Bí thư. Cương lĩnh có 5 bài học, 6 đặc trưng, 7 phương hướng.",
      lop2: "Xã hội ta xây dựng ra sao? Cương lĩnh nêu sáu đặc trưng: do nhân dân lao động làm chủ; kinh tế phát triển cao dựa trên lực lượng sản xuất hiện đại và chế độ công hữu về các tư liệu sản xuất chủ yếu; văn hóa tiên tiến, đậm đà bản sắc dân tộc; con người được giải phóng; các dân tộc bình đẳng, đoàn kết; quan hệ hữu nghị với nhân dân các nước. Quá độ lên chủ nghĩa xã hội là một quá trình lâu dài, trải qua nhiều chặng đường.",
      nguon: [
        { t: "sach", p: [173, 174], m: "3.II.1.2" },
        { t: "sach", p: [173], m: "3.II.1.2", q: "là một xã hội có 6 đặc trưng cơ bản" },
        { t: "sach", p: [188], m: "3.II.2.4" },
        { t: "slide16", p: [14, 16, 17] }
      ]
    },
    {
      id: "b16c6", ten: "Lần đầu có chiến lược mười năm", moc: "Đại hội VII", trongTam: true,
      lop1: "Chiến lược đến năm 2000: tổng sản phẩm trong nước năm 2000 gấp đôi năm 1990. Lần đầu tiên Đảng giương cao ngọn cờ tư tưởng Hồ Chí Minh, cùng chủ nghĩa Mác - Lênin làm nền tảng tư tưởng.",
      lop2: "Đang khủng hoảng mà vẫn tính chuyện mười năm sau? Đại hội VII là đại hội đầu tiên thông qua văn kiện có tầm nhìn 10 năm. Mục tiêu tổng quát: đưa đất nước ra khỏi khủng hoảng kinh tế - xã hội, tạo điều kiện phát triển nhanh hơn vào đầu thế kỷ XXI. Cùng lúc, Đảng khẳng định lấy chủ nghĩa Mác - Lênin và tư tưởng Hồ Chí Minh làm nền tảng tư tưởng và kim chỉ nam cho hành động. Tháng 4/1992, Quốc hội thông qua Hiến pháp năm 1992.",
      nguon: [
        { t: "sach", p: [173, 174, 175], m: "3.II.1.2" },
        { t: "sach", p: [174], m: "3.II.1.2", q: "tăng tổng sản phẩm trong nước đến năm 2000 gấp đôi so với năm 1990" },
        { t: "slide16", p: [15, 18] }
      ]
    },
    {
      id: "b16c7", ten: "Mở rộng quan hệ, kéo lạm phát xuống", moc: "1991 - 1995", trongTam: true,
      lop1: "11/1991: bình thường hóa quan hệ với Trung Quốc. 7/1995: bình thường hóa quan hệ với Hoa Kỳ. Việt Nam là thành viên đầy đủ của ASEAN. Lạm phát giảm từ 67,1% (1991) xuống 12,7% (1995).",
      lop2: "Thị trường Liên Xô và Đông Âu bị đảo lộn, Việt Nam mở cửa ra đâu? Ra láng giềng, khu vực, rồi cả Hoa Kỳ. Đến cuối năm 1995, ta có quan hệ ngoại giao với 160 nước, buôn bán với trên 100 nước. Ở trong nước, Nghị quyết 07 (17/11/1993) về đại đoàn kết dân tộc lấy mục tiêu chung làm điểm tương đồng, vì lợi ích chung của dân tộc. Năm 1994, Việt Nam phê chuẩn tham gia Công ước về Luật biển 1982 của Liên hiệp quốc.",
      nguon: [
        { t: "sach", p: [175, 176, 177], m: "3.II.1.2" },
        { t: "sach", p: [176], m: "3.II.1.2", q: "cùng nhau xóa bỏ định kiến, mặc cảm, hận thù, hướng về tương lai" },
        { t: "slide16", p: [20, 21, 22] }
      ]
    },
    {
      id: "b16c8", ten: "Bốn nguy cơ", moc: "1/1994", trongTam: true,
      lop1: "Hội nghị đại biểu toàn quốc giữa nhiệm kỳ nêu bốn nguy cơ: tụt hậu xa hơn về kinh tế; chệch hướng xã hội chủ nghĩa; tham nhũng và quan liêu; “diễn biến hòa bình”. Các nguy cơ tác động lẫn nhau.",
      lop2: "Đang đi lên, sao lại dừng giữa nhiệm kỳ để nói về nguy cơ? Đây là lần đầu tiên Đảng tổ chức hội nghị giữa nhiệm kỳ, trước sự biến đổi nhanh chóng của thế giới và trong nước. Hội nghị khẳng định đổi mới là sự nghiệp khó khăn, chưa có tiền lệ, song đã giành thắng lợi quan trọng. Một năm sau, Hội nghị Trung ương 8 (1/1995) ra nghị quyết về hoàn thiện Nhà nước, trọng tâm là cải cách một bước nền hành chính.",
      ghiChu: "Slide 16, trang 24 ghi hội nghị chỉ ra ba nguy cơ. Sách và đề cương đều nêu bốn, nên đáp án theo bốn.",
      nguon: [
        { t: "sach", p: [177], m: "3.II.1.3" },
        { t: "sach", p: [177], m: "3.II.1.3", q: "Các nguy cơ đó có liên quan mật thiết với nhau, tác động lẫn nhau." },
        { t: "decuong", p: [19] },
        { t: "slide16", p: [24] }
      ]
    }
  ]
},
{
  id: 17, chuong: 3, sao: 3,
  ten: "Công nghiệp hóa và hội nhập",
  moc: "1996 - 2010",
  cauMo: "Ra khỏi khủng hoảng rồi thì đi tiếp thế nào? Ba đại hội, ba bước đi.",
  canh: [
    {
      id: "b17c1", ten: "Đại hội VIII: sang thời kỳ mới", moc: "28/6 - 1/7/1996", trongTam: true,
      lop1: "Đại hội VIII khẳng định nước ta đã ra khỏi khủng hoảng kinh tế - xã hội, chuyển sang thời kỳ đẩy mạnh công nghiệp hóa, hiện đại hóa. Mục tiêu: dân giàu, nước mạnh, xã hội công bằng, văn minh.",
      lop2: "Mười năm đổi mới đã được gì? Nhiệm vụ của chặng đường đầu của thời kỳ quá độ, tức là chuẩn bị tiền đề cho công nghiệp hóa, về cơ bản đã hoàn thành. Nhờ vậy đất nước chuyển sang thời kỳ mới, phấn đấu đến năm 2020 cơ bản trở thành một nước công nghiệp. Nhưng Đại hội cũng nói rõ: một số mặt còn chưa vững chắc. Đỗ Mười tiếp tục làm Tổng Bí thư. Đến tháng 12/1997, Hội nghị Trung ương 4 bầu Lê Khả Phiêu làm Tổng Bí thư.",
      nguon: [
        { t: "sach", p: [178, 179], m: "3.II.2.1" },
        { t: "sach", p: [178], m: "3.II.2.1", q: "Nước ta đã ra khỏi khủng hoảng kinh tế - xã hội, nhưng một số mặt còn chưa vững chắc." },
        { t: "slide16", p: [25, 26] }
      ]
    },
    {
      id: "b17c2", ten: "Kinh tế trước, chính trị từng bước", moc: "Đại hội VIII", trongTam: true,
      lop1: "Kết hợp ngay từ đầu đổi mới kinh tế với đổi mới chính trị, lấy đổi mới kinh tế làm trọng tâm, từng bước đổi mới chính trị. Về công nghiệp hóa: nguồn lực con người là yếu tố cơ bản.",
      lop2: "Xong kinh tế rồi mới tới chính trị, hay làm cùng lúc? Đại hội VIII trả lời: kết hợp chặt chẽ ngay từ đầu, nhưng kinh tế là trọng tâm, chính trị đi từng bước. Đó là một trong 6 bài học qua 10 năm đổi mới. Đại hội nêu 6 quan điểm về công nghiệp hóa: là sự nghiệp của toàn dân, của mọi thành phần kinh tế, trong đó kinh tế nhà nước giữ vai trò chủ đạo; khoa học và công nghệ là động lực; lấy hiệu quả kinh tế làm chuẩn.",
      nguon: [
        { t: "sach", p: [178, 179], m: "3.II.2.1" },
        { t: "sach", p: [178], m: "3.II.2.1", q: "lấy đổi mới kinh tế làm trọng tâm, đồng thời từng bước đổi mới chính trị" },
        { t: "slide16", p: [27, 28] }
      ]
    },
    {
      id: "b17c3", ten: "Ba nghị quyết về con người, cán bộ, văn hóa", moc: "1996 - 1998", trongTam: true,
      lop1: "12/1996: giáo dục - đào tạo cùng khoa học và công nghệ là quốc sách hàng đầu. 6/1997: Chiến lược cán bộ, phát huy quyền làm chủ của nhân dân. 7/1998: xây dựng văn hóa tiên tiến, đậm đà bản sắc dân tộc.",
      lop2: "Muốn công nghiệp hóa thì lo máy móc hay lo con người? Hội nghị Trung ương 2 chọn giáo dục và khoa học, coi đó là nhân tố quyết định tăng trưởng và phát triển. Từ tháng 7/1997, khủng hoảng tài chính, tiền tệ ở châu Á ảnh hưởng tới nước ta. Trung ương chủ trương phát huy tối đa nội lực; hướng mạnh về xuất khẩu nhưng không coi nhẹ thị trường trong nước. Nghị quyết Trung ương 5 được ví như Tuyên ngôn văn hóa của Đảng trong thời kỳ này.",
      nguon: [
        { t: "sach", p: [179, 180], m: "3.II.2.1" },
        { t: "sach", p: [180], m: "3.II.2.1", q: "là quốc sách hàng đầu, là nhân tố quyết định tăng trưởng kinh tế và phát triển xã hội" },
        { t: "slide16", p: [29, 30] }
      ]
    },
    {
      id: "b17c4", ten: "Đại hội IX: gọi tên mô hình kinh tế", moc: "19 - 22/4/2001", trongTam: true,
      lop1: "Kinh tế thị trường định hướng xã hội chủ nghĩa là mô hình kinh tế tổng quát của thời kỳ quá độ. Động lực chủ yếu: đại đoàn kết trên cơ sở liên minh công nhân, nông dân và trí thức.",
      lop2: "Kinh tế thị trường định hướng xã hội chủ nghĩa là sao? Là nền kinh tế hàng hóa nhiều thành phần, vận động theo cơ chế thị trường, có sự quản lý của Nhà nước. Con đường này bỏ qua chế độ tư bản chủ nghĩa nên rất khó khăn, phức tạp, phải đi qua nhiều chặng đường, nhiều hình thức quá độ. Muốn có sức mạnh thì phải kết hợp hài hòa lợi ích cá nhân, tập thể và xã hội. Đại hội bầu Nông Đức Mạnh làm Tổng Bí thư.",
      nguon: [
        { t: "sach", p: [181, 182], m: "3.II.2.2" },
        { t: "sach", p: [181], m: "3.II.2.2", q: "coi đây là mô hình kinh tế tổng quát của nước ta trong thời kỳ quá độ đi lên chủ nghĩa xã hội" },
        { t: "slide16", p: [32, 34] }
      ]
    },
    {
      id: "b17c5", ten: "Đất đai, kinh tế tư nhân, đoàn kết", moc: "2002 - 2003", trongTam: true,
      lop1: "3/2002: kinh tế tư nhân là bộ phận cấu thành quan trọng của nền kinh tế quốc dân. 3/2003: đất đai thuộc sở hữu toàn dân, quyền sử dụng đất là hàng hóa đặc biệt. 7/2003: Chiến lược Bảo vệ Tổ quốc.",
      lop2: "Đất đai có phải là hàng hóa không? Trung ương phân biệt rất rõ: đất đai là tài nguyên quốc gia, thuộc sở hữu toàn dân, do Nhà nước đại diện chủ sở hữu. Cái được coi là hàng hóa đặc biệt là quyền sử dụng đất. Với kinh tế tập thể, Trung ương chủ trương xác lập môi trường thể chế và tâm lý xã hội thuận lợi. Hội nghị Trung ương 7 cũng ra ba nghị quyết: đại đoàn kết toàn dân tộc, công tác dân tộc, công tác tôn giáo.",
      ghiChu: "Nghị quyết 23 về đại đoàn kết: sách PDF 183 ghi Hội nghị Trung ương 7 (3/2003), PDF 197 ghi ngày 12/3/2002. Web không ra câu hỏi về ngày này.",
      nguon: [
        { t: "sach", p: [182, 183], m: "3.II.2.2" },
        { t: "sach", p: [197], m: "3.II.2.6" },
        { t: "sach", p: [182], m: "3.II.2.2", q: "quyền sử dụng đất là hàng hóa đặc biệt" },
        { t: "slide16", p: [35, 36, 37] }
      ]
    },
    {
      id: "b17c6", ten: "Đại hội X: đảng viên được làm kinh tế tư nhân", moc: "18 - 25/4/2006", trongTam: true,
      lop1: "Điểm mới nổi bật: cho phép đảng viên làm kinh tế tư nhân, kể cả tư bản tư nhân, nhưng phải tuân thủ Điều lệ Đảng và pháp luật. Bổ sung hai đặc trưng của xã hội xã hội chủ nghĩa.",
      lop2: "Sau 20 năm đổi mới, điều gì đã chín để nói rõ hơn? Đại hội X thêm hai đặc trưng so với Cương lĩnh năm 1991: dân giàu, nước mạnh, công bằng, dân chủ, văn minh; có Nhà nước pháp quyền xã hội chủ nghĩa. Về đại đoàn kết, Đại hội chủ trương xóa bỏ mọi mặc cảm, định kiến về quá khứ, thành phần giai cấp, tôn trọng những ý kiến khác nhau không trái với lợi ích của dân tộc. Nông Đức Mạnh tiếp tục làm Tổng Bí thư.",
      nguon: [
        { t: "sach", p: [183, 184], m: "3.II.2.3" },
        { t: "sach", p: [184], m: "3.II.2.3", q: "cho phép đảng viên làm kinh tế tư nhân, kể cả tư bản tư nhân" },
        { t: "slide16", p: [38, 39, 40] }
      ]
    },
    {
      id: "b17c7", ten: "Ra biển, về nông thôn, vào WTO", moc: "2006 - 2008", trongTam: true,
      lop1: "11/2006: Việt Nam là thành viên thứ 150 của WTO. 2/2007: Chiến lược biển Việt Nam đến năm 2020. 2008: ra khỏi tình trạng nước nghèo, vào nhóm các nước có thu nhập trung bình.",
      lop2: "Hội nhập sâu hơn thì chỉ có lợi thôi sao? Không hẳn. Sau hơn 10 năm đàm phán, Việt Nam gia nhập Tổ chức Thương mại Thế giới. Hội nghị Trung ương 4 (2/2007) ra chủ trương phát triển kinh tế sau khi gia nhập. Cũng tại đó, lần đầu tiên Đảng ban hành chiến lược biển. Năm 2008, khủng hoảng tài chính thế giới ảnh hưởng không nhỏ tới nước ta. Cùng năm, Hội nghị Trung ương 7 chủ trương giải quyết đồng thời ba vấn đề nông nghiệp, nông dân, nông thôn.",
      ghiChu: "Hội nghị Trung ương 7 khóa X: sách PDF 185 ghi 8/2008, PDF 186 ghi 7/2008. Web chỉ ghi năm 2008 và không ra câu hỏi về tháng. Về dấu mốc năm 2008, PDF 185 viết ra khỏi tình trạng nước nghèo, PDF 197 viết ra khỏi tình trạng kém phát triển.",
      nguon: [
        { t: "sach", p: [185, 186], m: "3.II.2.3" },
        { t: "sach", p: [197], m: "3.II.3.1" },
        { t: "sach", p: [185], m: "3.II.2.3", q: "giải quyết đồng thời ba vấn đề nông nghiệp, nông dân, nông thôn" },
        { t: "slide16", p: [41, 44] }
      ]
    }
  ]
},
{
  id: 18, chuong: 3, sao: 2,
  ten: "Từ Đại hội XI đến Đại hội XIII",
  moc: "2011 - 2023",
  cauMo: "Cương lĩnh được bổ sung, kinh tế tư nhân lên vai trò mới, và ba mốc 2025, 2030, 2045.",
  canh: [
    {
      id: "b18c1", ten: "Cương lĩnh được bổ sung, phát triển", moc: "12 - 19/1/2011", trongTam: true,
      lop1: "Đại hội XI thông qua Cương lĩnh (bổ sung, phát triển năm 2011), bầu Nguyễn Phú Trọng làm Tổng Bí thư. So với năm 1991: thêm 2 đặc trưng, thêm 1 phương hướng, bài học 5 đổi “bảo đảm” thành “quyết định”.",
      lop2: "Hai mươi năm sau, câu chữ nào cần viết lại? Cương lĩnh năm 2011 vẫn giữ kết cấu bốn phần. Phần nói về các thắng lợi có cách diễn đạt mới, vừa trung thực với lịch sử, vừa cổ vũ niềm tự hào dân tộc, vừa phù hợp với quan hệ đối ngoại trong tình hình mới. Bài học thứ hai được bổ sung lời cảnh báo: quan liêu, tham nhũng, xa rời nhân dân sẽ dẫn đến những tổn thất khôn lường đối với vận mệnh của đất nước.",
      nguon: [
        { t: "sach", p: [187, 188], m: "3.II.2.4" },
        { t: "sach", p: [188], m: "3.II.2.4", q: "sửa đổi hai từ bảo đảm bằng từ quyết định ở bài học thứ 5" },
        { t: "sach", p: [173], m: "3.II.1.2" },
        { t: "slide16", p: [45, 48, 50] }
      ]
    },
    {
      id: "b18c2", ten: "Nhanh phải đi cùng bền vững", moc: "2011 - 2015", trongTam: true,
      lop1: "Chiến lược 2011 - 2020: phát triển nhanh gắn liền với phát triển bền vững là yêu cầu xuyên suốt. Đại hội XI yêu cầu kết hợp chặt chẽ tăng trưởng kinh tế với thực hiện tiến bộ và công bằng xã hội.",
      lop2: "Tăng nhanh thôi đã đủ chưa? Đại hội XI trả lời là chưa: phải coi trọng chất lượng, hiệu quả tăng trưởng và phát triển bền vững. Chiến lược xác định ba đột phá chiến lược. Trong nhiệm kỳ, Hội nghị Trung ương 4 (1/2012) ra nghị quyết về những vấn đề cấp bách trong xây dựng Đảng. Hội nghị Trung ương 5 (5/2012) nhắc lại: quyền sử dụng đất là hàng hóa đặc biệt. Năm 2013 có nghị quyết về đổi mới căn bản, toàn diện giáo dục và đào tạo.",
      nguon: [
        { t: "sach", p: [188, 189, 190], m: "3.II.2.4" },
        { t: "sach", p: [189], m: "3.II.2.4", q: "kết hợp chặt chẽ giữa tăng trưởng kinh tế với thực hiện tiến bộ và công bằng xã hội" },
        { t: "slide16", p: [49, 62, 63, 65] }
      ]
    },
    {
      id: "b18c3", ten: "Đại hội XII: toàn diện và đồng bộ", moc: "21 - 28/1/2016", trongTam: true,
      lop1: "Đại hội XII tổng kết 30 năm đổi mới, chủ trương đẩy mạnh toàn diện, đồng bộ công cuộc đổi mới, phát triển đất nước nhanh, bền vững. Nguyễn Phú Trọng được bầu lại làm Tổng Bí thư.",
      lop2: "Nhiều việc quan trọng cùng lúc, xếp thế nào? Đại hội nêu: phát triển kinh tế - xã hội là trung tâm; xây dựng Đảng là then chốt; phát triển văn hóa là nền tảng tinh thần; bảo đảm quốc phòng và an ninh là nhiệm vụ trọng yếu, thường xuyên. Bài học nhìn thẳng vào sự thật được nhắc lại, gắn với dự báo diễn biến mới để kịp thời điều chỉnh chủ trương. Sách gọi đây là Đại hội “Đoàn kết - Dân chủ - Kỷ cương - Đổi mới”.",
      nguon: [
        { t: "sach", p: [190, 191], m: "3.II.2.5" },
        { t: "sach", p: [191], m: "3.II.2.5", q: "nắm bắt, dự báo những diễn biến mới để kịp thời xác định, điều chỉnh một số chủ trương, nhiệm vụ, giải pháp cho phù hợp" },
        { t: "slide16", p: [67, 68, 69] }
      ]
    },
    {
      id: "b18c4", ten: "Kinh tế tư nhân và đội ngũ cán bộ", moc: "2016 - 2018", trongTam: true,
      lop1: "5/2017: phát triển kinh tế tư nhân trở thành một động lực quan trọng. 5/2018: xây dựng đội ngũ cán bộ đủ phẩm chất, năng lực và uy tín. 10/2018: Chiến lược kinh tế biển đến năm 2030.",
      lop2: "Hội nhập sâu thì cần giữ điều gì? Hội nghị Trung ương 4 (10/2016) trả lời: hội nhập hiệu quả, đồng thời giữ vững ổn định chính trị - xã hội. Cùng hội nghị ấy có nghị quyết ngăn chặn, đẩy lùi suy thoái và những biểu hiện “tự diễn biến”, “tự chuyển hóa” trong nội bộ. Hội nghị Trung ương 7 chú trọng nhất là cán bộ cấp chiến lược. Chiến lược biển có tầm nhìn đến năm 2045: trở thành quốc gia mạnh về biển, giàu từ biển.",
      ghiChu: "Năm 2025, Nghị quyết 68 viết mạnh hơn: kinh tế tư nhân là một động lực quan trọng nhất. Xem bài 19.",
      nguon: [
        { t: "sach", p: [192], m: "3.II.2.5" },
        { t: "sach", p: [192], m: "3.II.2.5", q: "Phát triển kinh tế tư nhân trở thành một động lực quan trọng của nền kinh tế thị trường định hướng xã hội chủ nghĩa." },
        { t: "gt2026", p: [3] },
        { t: "slide16", p: [72, 73] }
      ]
    },
    {
      id: "b18c5", ten: "Ba mốc của Đại hội XIII", moc: "25/1 - 1/2/2021", trongTam: true,
      lop1: "Đến năm 2025: vượt qua mức thu nhập trung bình thấp. Đến năm 2030: nước đang phát triển, có công nghiệp hiện đại, thu nhập trung bình cao. Đến năm 2045: nước phát triển, thu nhập cao.",
      lop2: "Vì sao lại chọn đúng ba năm ấy? Mỗi mốc là một ngày kỷ niệm lớn: 2025 là 50 năm giải phóng miền Nam, thống nhất đất nước; 2030 là 100 năm thành lập Đảng; 2045 là 100 năm thành lập nước Việt Nam Dân chủ Cộng hòa. Đại hội đánh giá 35 năm đổi mới, nêu 6 nhiệm vụ trọng tâm và ba đột phá chiến lược: thể chế phát triển, nguồn nhân lực, kết cấu hạ tầng. Nguyễn Phú Trọng được bầu lại làm Tổng Bí thư.",
      nguon: [
        { t: "sach", p: [193, 194], m: "3.II.2.6" },
        { t: "sach", p: [194], m: "3.II.2.6", q: "Là nước đang phát triển, có công nghiệp hiện đại, thu nhập trung bình cao." }
      ]
    },
    {
      id: "b18c6", ten: "Loạt nghị quyết năm 2022", moc: "2022", trongTam: true,
      lop1: "16/6/2022: Nghị quyết 18 về đất đai, 19 về nông nghiệp, 20 về kinh tế tập thể, 21 về tổ chức cơ sở đảng. 11/2022: 27 về Nhà nước pháp quyền, 28 về phương thức lãnh đạo, 29 về công nghiệp hóa.",
      lop2: "Bảy con số liền nhau, làm sao nhớ? Hãy chia theo hai hội nghị. Sau Hội nghị Trung ương 5 là bốn nghị quyết 18, 19, 20, 21, gắn với ruộng đất, nông thôn và cơ sở đảng. Sau Hội nghị Trung ương 6 là ba nghị quyết 27, 28, 29, gắn với Nhà nước, Đảng và công nghiệp hóa. Một nhiệm vụ trọng tâm khác của Đại hội XIII rất gần đời sống: bảo đảm an ninh xã hội, an ninh con người, nâng cao chỉ số hạnh phúc của con người Việt Nam.",
      nguon: [
        { t: "sach", p: [194, 195, 196, 197], m: "3.II.2.6" },
        { t: "sach", p: [196], m: "3.II.2.6", q: "nâng cao hiệu lực, hiệu quả quản lý và sử dụng đất" }
      ]
    },
    {
      id: "b18c7", ten: "Nhìn lại: hạn chế và nguyên nhân", moc: "Tổng kết đổi mới", trongTam: true,
      lop1: "Hạn chế có cả nguyên nhân khách quan và chủ quan, trong đó nguyên nhân chủ quan là chủ yếu. Ví dụ hạn chế: công nghiệp hóa còn chậm, năng suất, sức cạnh tranh của nền kinh tế chưa cao.",
      lop2: "Còn chậm là do người ta hay do mình? Về khách quan: đổi mới là sự nghiệp chưa có tiền lệ, tình hình thế giới có mặt không thuận lợi, các thế lực thù địch chống phá. Về chủ quan: nghiên cứu lý luận, tổng kết thực tiễn chưa được quan tâm đúng mức; dự báo chậm và thiếu chính xác; đổi mới thiếu đồng bộ, lúng túng trên một số lĩnh vực. Sách kết luận nguyên nhân chủ quan là chủ yếu.",
      ghiChu: "Phần này theo sách 2025. Bản trích giáo trình 2026 chỉ có mục thành tựu và bài học kinh nghiệm, không nhắc hạn chế và nguyên nhân.",
      nguon: [
        { t: "sach", p: [198, 199], m: "3.II.3.2" },
        { t: "sach", p: [199], m: "3.II.3.3", q: "có cả nguyên nhân khách quan và nguyên nhân chủ quan, trong đó nguyên nhân chủ quan là chủ yếu" }
      ]
    }
  ]
},
{
  id: 19, chuong: 3, sao: 3,
  ten: "Đại hội XIV và 40 năm đổi mới",
  moc: "2021 - 2045",
  cauMo: "Bốn mươi năm đổi mới để lại bài học gì cho chặng đường tới 2030 và 2045?",
  canh: [
    {
      id: "b19c1", ten: "Đại hội XIV", moc: "19 - 23/1/2026", trongTam: true, capNhat: true,
      lop1: "Đại hội XIV họp tại Hà Nội, 1.586 đại biểu dự. Tô Lâm được bầu lại làm Tổng Bí thư. Điểm mới: đặc biệt coi trọng hành động, có Chương trình hành động thực hiện Nghị quyết.",
      lop2: "Đại hội lần này có gì khác các lần trước? Ngoài Báo cáo chính trị còn có Báo cáo tổng kết lý luận và thực tiễn về công cuộc đổi mới trong 40 năm, và Chương trình hành động của Ban Chấp hành Trung ương. Đại hội bầu 180 Ủy viên Trung ương chính thức và 20 Ủy viên dự khuyết. Bộ Chính trị gồm 19 người. Trong nhiệm kỳ này sẽ tổng kết 100 năm Đảng lãnh đạo cách mạng (1930 - 2030) và 40 năm thực hiện Cương lĩnh (1991 - 2031).",
      nguon: [
        { t: "gt2026", p: [1, 13] },
        { t: "gt2026", p: [13], q: "đặc biệt coi trọng hành động để hiện thực hóa đường lối và những quyết sách mục tiêu đề ra" }
      ]
    },
    {
      id: "b19c2", ten: "Năm năm nhìn bằng con số", moc: "2021 - 2025", trongTam: true, capNhat: true,
      lop1: "Tăng trưởng bình quân khoảng 6,2%/năm, riêng năm 2025 đạt 8,02%. GDP năm 2025 trên 514 tỉ USD, bình quân 5.026 USD mỗi người. Hộ nghèo đa chiều giảm từ 4,2% (2022) xuống 1,3% (2025).",
      lop2: "Giữa đại dịch, Việt Nam theo mục tiêu kép: vừa kiểm soát dịch Covid-19, vừa phục hồi và phát triển kinh tế. Đời sống được đo bằng nhiều thước khác nhau: chỉ số phát triển con người đạt 0,766; tuổi thọ trung bình 74,8; tỷ lệ bao phủ bảo hiểm y tế 95,2%. Về nhà ở có đề án xây dựng 1 triệu căn hộ nhà ở xã hội và lập Quỹ nhà ở quốc gia. Bộ máy được sắp xếp theo hướng tinh, gọn, mạnh, hiệu năng, hiệu lực, hiệu quả.",
      nguon: [
        { t: "gt2026", p: [2, 3, 5, 6, 10] },
        { t: "gt2026", p: [3], q: "Quy mô GDP năm 2025 đạt trên 514 tỉ USD" }
      ]
    },
    {
      id: "b19c3", ten: "Bốn nghị quyết mở đường", moc: "12/2024 - 9/2025", trongTam: true, capNhat: true,
      lop1: "57: khoa học, công nghệ, đổi mới sáng tạo, chuyển đổi số. 68: kinh tế tư nhân là một động lực quan trọng nhất của nền kinh tế. 71: giáo dục và đào tạo. 72: sức khỏe nhân dân.",
      lop2: "Chỉ trong chưa đầy một năm, bốn nghị quyết nối nhau ra đời. Điểm chung là gì? Đều nhắm tới đột phá ở những lĩnh vực quyết định: khoa học và chuyển đổi số (22/12/2024), kinh tế tư nhân (4/5/2025), giáo dục và đào tạo (22/8/2025), sức khỏe nhân dân (9/9/2025). Đáng nhớ nhất là câu chữ về kinh tế tư nhân. Năm 2002 là bộ phận cấu thành quan trọng, năm 2017 là một động lực quan trọng, đến năm 2025 là một động lực quan trọng nhất.",
      nguon: [
        { t: "gt2026", p: [3, 5, 6] },
        { t: "gt2026", p: [3], q: "kinh tế tư nhân là một động lực quan trọng nhất của nền kinh tế quốc gia" },
        { t: "sach", p: [182], m: "3.II.2.2" },
        { t: "sach", p: [192], m: "3.II.2.5" }
      ]
    },
    {
      id: "b19c4", ten: "Năm bài học của 40 năm đổi mới", moc: "1986 - 2026", trongTam: true, capNhat: true,
      lop1: "Một: kiên định mục tiêu, con đường, nền tảng tư tưởng. Hai: giữ vững vai trò lãnh đạo của Đảng. Ba: “dân là gốc”. Bốn: đổi mới toàn diện, đồng bộ, có trọng tâm. Năm: tôn trọng quy luật khách quan.",
      lop2: "Bốn mươi năm gói lại trong năm bài học, bài nào đo được ở đời sống? Bài thứ ba: phát triển không chỉ đo bằng tốc độ tăng trưởng mà còn bằng chất lượng sống, sự hài lòng và hạnh phúc của người dân. Bài thứ năm cảnh báo: khi áp lực phát triển lớn, dễ nóng vội, duy ý chí hoặc cực đoan hóa mục tiêu tăng trưởng. Thành tựu 40 năm khẳng định tính đúng đắn, sáng tạo của con đường đi lên chủ nghĩa xã hội ở Việt Nam.",
      ghiChu: "Cập nhật 2026. Sách 2025 (PDF 199, 200) cũng nêu 5 bài học nhưng khác nội dung và thứ tự: xây dựng, chỉnh đốn Đảng; “dân là gốc”; hành động quyết liệt; ưu tiên thể chế; chủ động dự báo và hội nhập. Web dùng bản 2026.",
      nguon: [
        { t: "gt2026", p: [14, 15, 16, 17] },
        { t: "gt2026", p: [16], q: "Nhân dân vừa là mục tiêu, vừa là động lực của sự nghiệp đổi mới" },
        { t: "sach", p: [199, 200], m: "3.II.3.4" }
      ]
    },
    {
      id: "b19c5", ten: "Đích đến 2030 và 2045", moc: "2026 - 2045", trongTam: true, capNhat: true,
      lop1: "Giai đoạn 2026 - 2030: GDP tăng bình quân từ 10%/năm trở lên, năm 2030 khoảng 8.500 USD mỗi người. Đến 2030: công nghiệp hiện đại, thu nhập trung bình cao. Đến 2045: nước phát triển, thu nhập cao.",
      lop2: "Muốn tới đích 2045 thì năm năm tới phải đi nhanh cỡ nào? Đại hội XIV đặt chỉ tiêu tăng trưởng từ 10%/năm trở lên, so với khoảng 6,2%/năm của giai đoạn trước. Cùng với đó là các chỉ tiêu về con người: chỉ số phát triển con người khoảng 0,8; tuổi thọ trung bình khoảng 75,5 tuổi; thuộc nhóm 40 quốc gia có chỉ số hạnh phúc cao nhất. Hai mốc 2030 và 2045 giữ như Đại hội XIII đã xác định.",
      nguon: [
        { t: "gt2026", p: [2, 12, 13] },
        { t: "gt2026", p: [13], q: "hiện thực hóa tầm nhìn đến năm 2045 trở thành nước phát triển, thu nhập cao" },
        { t: "sach", p: [193, 194], m: "3.II.2.6" }
      ]
    }
  ]
}
];
