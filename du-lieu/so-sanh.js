// Bảng so sánh. giong: true = hai văn kiện giống nhau, dùng cho nút "Chỉ xem điểm khác".
// Tiêu chí lấy từ Bài giảng 5 (tr. 7) và Bài giảng 6 (tr. 12).
window.LSD = window.LSD || {};

LSD.soSanh = [
{
  id: "ss1", bai: 5,
  ten: "Cương lĩnh chính trị đầu tiên và Luận cương chính trị",
  cot: [
    { ma: "a", ten: "Cương lĩnh chính trị đầu tiên", ngan: "Cương lĩnh", moc: "Đầu năm 1930" },
    { ma: "b", ten: "Luận cương chính trị", ngan: "Luận cương", moc: "10/1930" }
  ],
  nguonTieuChi: [{ t: "slide5", p: [7] }, { t: "slide6", p: [12] }],
  meo: "Cương lĩnh: dân tộc lên trước, bạn rộng. Luận cương: ruộng đất là cốt, bạn hẹp. Hai bên giống nhau ở con đường, công nông, bạo lực cách mạng, Đảng lãnh đạo và đoàn kết quốc tế.",
  nhanMeo: "AI soạn",
  hang: [
    {
      id: "h1", tieuChi: "Hoàn cảnh ra đời", giong: false,
      a: { ngan: "Hội nghị thành lập Đảng, 6/1 - 7/2/1930. Văn kiện do Nguyễn Ái Quốc soạn thảo.",
           them: "Gồm Chánh cương vắn tắt và Sách lược vắn tắt. Lúc này Đảng mang tên Đảng Cộng sản Việt Nam.",
           nguon: [{ t: "sach", p: [37, 38], m: "I.3.3", q: "Chánh cương vắn tắt và Sách lược vắn tắt được thông qua tại Hội nghị thành lập Đảng" }] },
      b: { ngan: "Hội nghị Trung ương lần thứ nhất, 14 - 31/10/1930, Trần Phú chủ trì.",
           them: "Sách ghi Trần Phú tham gia vào nhóm soạn thảo và hội nghị thảo luận Luận cương. Slide 6 (tr. 12) ghi Trần Phú soạn thảo và Luận cương được thông qua. Cũng tại hội nghị này Đảng đổi tên thành Đảng Cộng sản Đông Dương.",
           nguon: [{ t: "sach", p: [43, 44], m: "II.1.2", q: "thảo luận Luận cương chính trị của Đảng" }, { t: "slide6", p: [12] }] },
      chot: "Cách nhau vài tháng, hai hội nghị khác nhau, tên Đảng cũng khác."
    },
    {
      id: "h2", tieuChi: "Phương hướng chiến lược", giong: true,
      a: { ngan: "Làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản.",
           them: "Sách gọi đây là tư tưởng cốt lõi của Cương lĩnh.",
           nguon: [{ t: "sach", p: [38], m: "I.3.3", q: "làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản" }, { t: "sach", p: [39], m: "I.3.3" }] },
      b: { ngan: "Lúc đầu là cách mạng tư sản dân quyền, sau đó đi thẳng lên con đường xã hội chủ nghĩa.",
           them: "Cuộc cách mạng tư sản dân quyền này có tính chất thổ địa và phản đế, tức là giải quyết ruộng đất và chống đế quốc.",
           nguon: [{ t: "sach", p: [44], m: "II.1.2", q: "phát triển, bỏ qua thời kỳ tư bổn mà tranh đấu thẳng lên con đường xã hội chủ nghĩa" }] },
      chot: "Cùng hướng đi: cách mạng tư sản dân quyền trước, rồi tiến lên chủ nghĩa xã hội, chủ nghĩa cộng sản."
    },
    {
      id: "h3", tieuChi: "Mâu thuẫn được nhấn mạnh", giong: false,
      a: { ngan: "Dân tộc Việt Nam với đế quốc Pháp. Thể hiện qua việc đặt chống đế quốc lên hàng đầu.",
           them: "Trong phần Cương lĩnh, sách không có dòng riêng tên là mâu thuẫn. Ý này suy ra từ câu về nhiệm vụ hàng đầu. Phần bối cảnh của sách (PDF 33) cũng nêu mâu thuẫn chủ yếu nhất là mâu thuẫn dân tộc.",
           nguon: [{ t: "sach", p: [38], m: "I.3.3", q: "nổi lên hàng đầu là nhiệm vụ chống đế quốc giành độc lập dân tộc" }, { t: "sach", p: [33], m: "I.1.2" }] },
      b: { ngan: "Mâu thuẫn giai cấp. Không nêu ra được mâu thuẫn dân tộc là chủ yếu.",
           them: "Một bên là thợ thuyền, dân cày và các phần tử lao khổ; một bên là địa chủ, phong kiến, tư bản và đế quốc.",
           nguon: [{ t: "sach", p: [44], m: "II.1.2", q: "một bên thì thợ thuyền, dân cày và các phần tử lao khổ; một bên thì địa chủ, phong kiến, tư bổn và đế quốc chủ nghĩa" }, { t: "sach", p: [45], m: "II.1.2", q: "Luận cương đã không nêu ra được mâu thuẫn chủ yếu là mâu thuẫn giữa dân tộc Việt Nam với thực dân Pháp" }] },
      chot: "Theo sách, vì không nêu được mâu thuẫn dân tộc là chủ yếu nên Luận cương không đặt giải phóng dân tộc lên hàng đầu."
    },
    {
      id: "h4", tieuChi: "Nhiệm vụ hàng đầu", giong: false,
      a: { ngan: "Chống đế quốc, giành độc lập dân tộc.",
           them: "Cương lĩnh có cả nhiệm vụ dân tộc và dân chủ, nhưng chống đế quốc nổi lên hàng đầu.",
           nguon: [{ t: "sach", p: [38], m: "I.3.3", q: "nổi lên hàng đầu là nhiệm vụ chống đế quốc giành độc lập dân tộc" }] },
      b: { ngan: "Không đặt giải phóng dân tộc lên hàng đầu. Ruộng đất là cái cốt của cách mạng tư sản dân quyền.",
           them: "Luận cương vẫn nêu cả hai mặt chống phong kiến và chống đế quốc, coi hai mặt có liên lạc mật thiết với nhau. Đừng hiểu là Luận cương không chống đế quốc.",
           nguon: [{ t: "sach", p: [44], m: "II.1.2", q: "Vấn đề thổ địa là cái cốt của cách mạng tư sản dân quyền" }, { t: "sach", p: [45, 46], m: "II.1.2", q: "không đặt nhiệm vụ giải phóng dân tộc lên hàng đầu" }] },
      chot: "Cả hai đều chống đế quốc và phong kiến. Khác ở chỗ đặt việc nào lên trước."
    },
    {
      id: "h5", tieuChi: "Công nhân và nông dân", giong: true,
      a: { ngan: "Đảng phải thu phục đại bộ phận giai cấp công nhân và đại bộ phận dân cày, dựa vào dân cày nghèo.",
           them: "Dân cày nghèo là chỗ dựa để làm thổ địa cách mạng.",
           nguon: [{ t: "sach", p: [38, 39], m: "I.3.3", q: "phải dựa vào hạng dân cày nghèo làm thổ địa cách mạng" }] },
      b: { ngan: "Công nhân và nông dân là hai động lực chính.",
           them: "Slide 6 (tr. 16) ghi rõ hơn: giai cấp vô sản là động lực chính và rất mạnh, đồng minh là trung và bần nông.",
           nguon: [{ t: "sach", p: [44], m: "II.1.2", q: "giai cấp công nhân và nông dân là hai động lực chính của cách mạng tư sản dân quyền" }, { t: "slide6", p: [16] }] },
      chot: "Cả hai đều lấy công nông làm lực lượng chính."
    },
    {
      id: "h6", tieuChi: "Tiểu tư sản, trí thức", giong: false,
      a: { ngan: "Hết sức liên lạc, kéo họ về phe vô sản giai cấp.",
           them: "Cùng nhóm cần liên lạc còn có trung nông, Thanh Niên, Tân Việt.",
           nguon: [{ t: "sach", p: [39], m: "I.3.3", q: "phải hết sức liên lạc với tiểu tư sản, trí thức, trung nông, Thanh Niên, Tân Việt, v.v. để kéo họ đi vào phe vô sản giai cấp" }] },
      b: { ngan: "Đánh giá không đúng vai trò cách mạng: cho là do dự, không tán thành hoặc chỉ hăng hái lúc đầu.",
           them: "Luận cương chỉ coi các phần tử lao khổ ở thành phố, trong đó có trí thức thất nghiệp, là đều theo cách mạng.",
           nguon: [{ t: "sach", p: [45], m: "II.1.2", q: "chỉ hăng hái tham gia chống đế quốc lúc đầu mà thôi" }, { t: "sach", p: [46], m: "II.1.2", q: "đánh giá không đúng vai trò cách mạng của tầng lớp tiểu tư sản" }] },
      chot: "Cương lĩnh coi là bạn cần kéo về. Luận cương còn nghi ngại."
    },
    {
      id: "h7", tieuChi: "Tư sản dân tộc, phú nông, trung, tiểu địa chủ", giong: false,
      a: { ngan: "Chưa rõ mặt phản cách mạng thì lợi dụng, làm cho trung lập. Đã ra mặt phản cách mạng thì đánh đổ.",
           them: "Cương lĩnh dùng chữ tư bản An Nam. Ví dụ bộ phận đã ra mặt phản cách mạng là Đảng Lập hiến.",
           nguon: [{ t: "sach", p: [39], m: "I.3.3", q: "chưa rõ mặt phản cách mạng thì phải lợi dụng, ít lâu mới làm cho họ đứng trung lập" }] },
      b: { ngan: "Phủ nhận mặt tích cực của tư sản dân tộc. Chưa thấy khả năng lôi kéo bộ phận địa chủ yêu nước.",
           them: "Luận cương cho rằng tư bản thương mại đứng về phe đế quốc, tư bản công nghiệp chỉ theo cải lương.",
           nguon: [{ t: "sach", p: [44, 45], m: "II.1.2" }, { t: "sach", p: [46], m: "II.1.2", q: "phủ nhận mặt tích cực của tư sản dân tộc và chưa thấy được khả năng phân hóa, lôi kéo bộ phận địa chủ yêu nước" }] },
      chot: "Đã có hai câu trắc nghiệm trên lớp hỏi điểm này: Cương lĩnh tìm cách phân hóa tầng lớp trên, Luận cương thì không."
    },
    {
      id: "h8", tieuChi: "Liên minh dân tộc", giong: false,
      a: { ngan: "Tập hợp rộng: công nông là chính, thêm tiểu tư sản, trí thức, trung nông; trung lập bộ phận tầng lớp trên.",
           them: "Nhưng rộng không có nghĩa là thỏa hiệp: không nhượng lợi ích của công nông.",
           nguon: [{ t: "sach", p: [39], m: "I.3.3", q: "không khi nào nhượng một chút lợi ích gì của công nông mà đi vào đường thỏa hiệp" }] },
      b: { ngan: "Không đề ra được chiến lược liên minh dân tộc và giai cấp rộng rãi.",
           them: "Đây là hệ quả của cách nhìn mâu thuẫn và cách đánh giá các giai cấp ở những hàng trên.",
           nguon: [{ t: "sach", p: [46], m: "II.1.2", q: "không đề ra được một chiến lược liên minh dân tộc và giai cấp rộng rãi" }] },
      chot: "Bạn rộng và bạn hẹp."
    },
    {
      id: "h9", tieuChi: "Phương pháp cách mạng", giong: true,
      a: { ngan: "Bạo lực cách mạng của quần chúng.",
           them: "Khi liên lạc với các giai cấp phải rất cẩn thận, không thỏa hiệp.",
           nguon: [{ t: "sach", p: [39], m: "I.3.3", q: "phải bằng con đường bạo lực cách mạng của quần chúng" }] },
      b: { ngan: "Chuẩn bị cho quần chúng về con đường võ trang bạo động.",
           them: "Luận cương lưu ý võ trang bạo động phải theo khuôn phép nhà binh.",
           nguon: [{ t: "sach", p: [45], m: "II.1.2", q: "phải theo khuôn phép nhà binh" }] },
      chot: "Cùng là bạo lực cách mạng, chỉ khác cách dùng chữ."
    },
    {
      id: "h10", tieuChi: "Lãnh đạo cách mạng", giong: true,
      a: { ngan: "Giai cấp công nhân, thông qua Đảng Cộng sản.",
           them: "Đảng là đội tiên phong của giai cấp công nhân.",
           nguon: [{ t: "sach", p: [39], m: "I.3.3", q: "lãnh đạo cách mạng là giai cấp công nhân thông qua đội tiên phong của mình là Đảng Cộng sản" }] },
      b: { ngan: "Đảng Cộng sản, đội tiền phong của giai cấp vô sản.",
           them: "Luận cương coi đây là điều kiện cốt yếu cho thắng lợi của cách mạng Đông Dương.",
           nguon: [{ t: "sach", p: [45], m: "II.1.2", q: "Đảng là đội tiền phong của vô sản giai cấp" }] },
      chot: "Cả hai đều khẳng định vai trò lãnh đạo của giai cấp công nhân thông qua Đảng."
    },
    {
      id: "h11", tieuChi: "Quan hệ quốc tế", giong: true,
      a: { ngan: "Một bộ phận của cách mạng thế giới. Liên lạc nhất là với vô sản Pháp.",
           them: "Liên lạc cả với các dân tộc bị áp bức.",
           nguon: [{ t: "sach", p: [39], m: "I.3.3", q: "thực hành liên lạc với bị áp bức dân tộc và vô sản giai cấp thế giới, nhất là vô sản giai cấp Pháp" }] },
      b: { ngan: "Một bộ phận của cách mạng vô sản thế giới. Liên lạc nhất là với vô sản Pháp, Tàu và Ấn Độ.",
           them: "Luận cương nói cụ thể hơn: liên lạc với cách mạng ở các thuộc địa và bán thuộc địa, với các đảng cộng sản Pháp, Tàu, Ấn Độ.",
           nguon: [{ t: "sach", p: [45], m: "II.1.2", q: "phải liên lạc mật thiết với vô sản thế giới, nhứt là vô sản Pháp" }] },
      chot: "Cùng quan điểm. Luận cương nêu thêm Tàu và Ấn Độ."
    },
    {
      id: "h12", tieuChi: "Đánh giá", giong: false,
      a: { ngan: "Đúng đắn và sáng tạo, phù hợp với yêu cầu của cách mạng Việt Nam.",
           them: "Sách nhận xét Cương lĩnh nhuần nhuyễn quan điểm giai cấp và thấm đượm tinh thần dân tộc.",
           nguon: [{ t: "sach", p: [39], m: "I.3.3", q: "cương lĩnh giải phóng dân tộc, giải phóng giai cấp đúng đắn và sáng tạo" }] },
      b: { ngan: "Khẳng định lại nhiều vấn đề cơ bản của Cương lĩnh nhưng có hạn chế, về sau được khắc phục.",
           them: "Nguyên nhân: chưa nhận thức đầy đủ thực tiễn cách mạng thuộc địa và chịu ảnh hưởng tư tưởng “tả khuynh”. Đến Hội nghị Trung ương lần thứ 8 (5/1941) thì khắc phục được.",
           nguon: [{ t: "sach", p: [45], m: "II.1.2", q: "khẳng định lại nhiều vấn đề cơ bản thuộc về chiến lược và sách lược cách mạng mà Cương lĩnh chính trị đầu tiên đã nêu ra" }, { t: "sach", p: [46], m: "II.1.2" }] },
      chot: "Đừng nghĩ hai văn kiện trái ngược nhau. Hạn chế của Luận cương nằm ở nhiệm vụ hàng đầu và tập hợp lực lượng."
    }
  ]
},
{
  id: "ss2", bai: 7,
  ten: "Phong trào 1936 - 1939 và phong trào 1939 - 1945",
  cot: [
    { ma: "a", ten: "Phong trào dân chủ", ngan: "Dân chủ", moc: "1936 - 1939" },
    { ma: "b", ten: "Phong trào giải phóng dân tộc", ngan: "Giải phóng dân tộc", moc: "1939 - 1945" }
  ],
  nguonTieuChi: [{ t: "slide7", p: [4, 6, 10] }, { t: "slide8", p: [4, 6, 10] }],
  meo: "1936 - 1939: đòi dân sinh, dân chủ, làm công khai. 1939 - 1945: giành độc lập, làm bí mật. Điểm chung: cả hai đều tạm gác chuyện chia ruộng đất của địa chủ.",
  nhanMeo: "AI soạn",
  hang: [
    {
      id: "h1", tieuChi: "Hoàn cảnh", giong: false,
      a: { ngan: "Mặt trận nhân dân Pháp thắng cử, có điều kiện đấu tranh hợp pháp.",
           them: "Chính phủ Mặt trận nhân dân Pháp ban bố nhiều quyền tự do dân chủ, có những quyền được áp dụng ở thuộc địa.",
           nguon: [{ t: "sach", p: [50], m: "II.2.1", q: "tạo không khí chính trị thuận lợi cho cuộc đấu tranh đòi các quyền tự do, dân chủ" }] },
      b: { ngan: "Chiến tranh thế giới thứ hai. Pháp đàn áp, rồi Pháp - Nhật cùng thống trị.",
           them: "Những quyền lợi giành được trong thời kỳ Mặt trận Dân chủ bị thủ tiêu.",
           nguon: [{ t: "sach", p: [59, 60], m: "II.3.1" }, { t: "sach", p: [60], m: "II.3.1", q: "phải chịu cảnh “một cổ hai tròng”" }] },
      chot: "Hoàn cảnh đổi thì cách đấu tranh phải đổi."
    },
    {
      id: "h2", tieuChi: "Mục tiêu trước mắt", giong: false,
      a: { ngan: "Tự do, dân chủ, cơm áo và hòa bình.",
           them: "Đảng tạm thời chưa nêu khẩu hiệu đánh đổ đế quốc Pháp. Đây là mục tiêu trước mắt, không phải mục đích cuối cùng.",
           nguon: [{ t: "sach", p: [51], m: "II.2.1", q: "tạm thời chưa nêu “Đánh đổ đế quốc Pháp”" }, { t: "sach", p: [58], m: "II.2.2" }] },
      b: { ngan: "Đánh đổ đế quốc và tay sai, giải phóng dân tộc, giành độc lập.",
           them: "Nêu từ Hội nghị 11/1939, hoàn chỉnh ở Hội nghị 5/1941.",
           nguon: [{ t: "sach", p: [62], m: "II.3.1", q: "đánh đổ đế quốc và tay sai, giải phóng các dân tộc Đông Dương, làm cho Đông Dương hoàn toàn độc lập" }, { t: "sach", p: [68], m: "II.3.1" }] },
      chot: "Trước đòi dân chủ, sau giành độc lập."
    },
    {
      id: "h3", tieuChi: "Kẻ thù trước mắt", giong: false,
      a: { ngan: "Bọn phản động thuộc địa và bè lũ tay sai.",
           them: "Chưa phải toàn bộ đế quốc Pháp, vì lúc này ở Pháp có Chính phủ Mặt trận nhân dân.",
           nguon: [{ t: "sach", p: [50, 51], m: "II.2.1", q: "bọn phản động thuộc địa và bè lũ tay sai của chúng" }] },
      b: { ngan: "Đế quốc Pháp, rồi Pháp - Nhật. Từ 9/3/1945 là phát xít Nhật.",
           them: "Kẻ thù đổi theo ba mốc: Hội nghị 11/1939, Nhật vào Đông Dương, Nhật đảo chính Pháp.",
           nguon: [{ t: "sach", p: [62, 66], m: "II.3.1" }, { t: "sach", p: [75, 76], m: "II.3.3" }] },
      chot: "Đọc kỹ năm trong câu hỏi trước khi chọn kẻ thù."
    },
    {
      id: "h4", tieuChi: "Ruộng đất", giong: true,
      a: { ngan: "Tạm thời chưa nêu khẩu hiệu tịch thu ruộng đất của địa chủ.",
           them: "Văn kiện 10/1936 nêu rằng giải phóng dân tộc không nhất định phải gắn chặt với cách mạng điền địa.",
           nguon: [{ t: "sach", p: [51, 52], m: "II.2.1" }] },
      b: { ngan: "Tạm gác khẩu hiệu cách mạng ruộng đất. Giảm tô, giảm tức.",
           them: "Chỉ tịch thu ruộng đất của đế quốc và Việt gian, chia lại ruộng đất công.",
           nguon: [{ t: "sach", p: [62, 66], m: "II.3.1" }] },
      chot: "Cả hai giai đoạn đều chưa làm cách mạng ruộng đất."
    },
    {
      id: "h5", tieuChi: "Mặt trận", giong: false,
      a: { ngan: "Mặt trận Dân chủ Đông Dương, 3/1938.",
           them: "Trước đó, Hội nghị 7/1936 chủ trương lập Mặt trận Thống nhất nhân dân phản đế Đông Dương.",
           nguon: [{ t: "sach", p: [51], m: "II.2.1" }, { t: "sach", p: [53, 54], m: "II.2.1" }] },
      b: { ngan: "Mặt trận thống nhất dân tộc phản đế Đông Dương, 11/1939. Việt Minh, 5/1941.",
           them: "Việt Minh là mặt trận của Việt Nam, không phải của cả Đông Dương.",
           nguon: [{ t: "sach", p: [61, 63, 65, 67], m: "II.3.1" }, { t: "sach", p: [71], m: "II.3.2" }] },
      chot: "Dân chủ đi với 1938, dân tộc phản đế đi với 1939, Việt Minh đi với 1941."
    },
    {
      id: "h6", tieuChi: "Hình thức đấu tranh", giong: false,
      a: { ngan: "Công khai, hợp pháp và nửa hợp pháp, kết hợp với bí mật.",
           them: "Mít tinh, dân nguyện, báo chí, vận động tranh cử. Tổ chức bí mật của Đảng vẫn được giữ.",
           nguon: [{ t: "sach", p: [52], m: "II.2.1", q: "phải chuyển hình thức tổ chức bí mật không hợp pháp sang các hình thức tổ chức và đấu tranh công khai, hợp pháp và nửa hợp pháp" }, { t: "sach", p: [55, 56, 57], m: "II.2.2" }] },
      b: { ngan: "Bí mật, bất hợp pháp, chuẩn bị khởi nghĩa vũ trang.",
           them: "Đi từ khởi nghĩa từng phần tới tổng khởi nghĩa.",
           nguon: [{ t: "sach", p: [63], m: "II.3.1", q: "từ hoạt động hợp pháp nửa hợp pháp sang hoạt động bí mật và bất hợp pháp" }, { t: "sach", p: [67, 68], m: "II.3.1" }] },
      chot: "Đã có câu trắc nghiệm trên lớp hỏi đúng điểm này."
    },
    {
      id: "h7", tieuChi: "Vai trò với Cách mạng Tháng Tám", giong: true,
      a: { ngan: "Một bước chuẩn bị: tập hợp đội quân chính trị hàng triệu người.",
           them: "Là một trong ba cao trào dẫn tới Cách mạng Tháng Tám.",
           nguon: [{ t: "sach", p: [58], m: "II.2.2", q: "thực sự là một bước chuẩn bị cho thắng lợi của Cách mạng Tháng Tám sau này" }, { t: "sach", p: [87], m: "II.3.4" }] },
      b: { ngan: "Cao trào trực tiếp dẫn tới Tổng khởi nghĩa giành chính quyền.",
           them: "Cũng là một trong ba cao trào.",
           nguon: [{ t: "sach", p: [87], m: "II.3.4", q: "trực tiếp là cao trào vận động giải phóng dân tộc 1939-1945" }] },
      chot: "Cả hai đều là cao trào chuẩn bị cho Cách mạng Tháng Tám."
    }
  ]
},
{
  id: "ss3", bai: 9,
  ten: "Hòa với Tưởng và hòa với Pháp",
  cot: [
    { ma: "a", ten: "Hòa với quân Tưởng", ngan: "Với Tưởng", moc: "9/1945 - 3/1946" },
    { ma: "b", ten: "Hòa với thực dân Pháp", ngan: "Với Pháp", moc: "3/1946 - 12/1946" }
  ],
  nguonTieuChi: [{ t: "slide9", p: [20] }],
  meo: "Hòa với Tưởng để đánh Pháp ở miền Nam. Hòa với Pháp để đuổi Tưởng khỏi miền Bắc. Cả hai đều nhân nhượng có nguyên tắc, để tránh đối đầu nhiều kẻ thù một lúc.",
  nhanMeo: "AI soạn",
  hang: [
    {
      id: "h1", tieuChi: "Vì sao hòa", giong: false,
      a: { ngan: "Tập trung chống thực dân Pháp ở Nam Bộ.",
           them: "Kẻ thù chính là thực dân Pháp, không phải quân Tưởng.",
           nguon: [{ t: "sach", p: [110], m: "2.I.1.2", q: "kẻ thù chính của nhân dân Việt Nam vẫn là thực dân Pháp chứ không phải quân Tưởng" }] },
      b: { ngan: "Đẩy nhanh quân Tưởng về nước, có thời gian chuẩn bị kháng chiến.",
           them: "Ngày 28/2/1946, Pháp và Trung Hoa Dân quốc đã thỏa thuận để quân Pháp ra Bắc.",
           nguon: [{ t: "sach", p: [111], m: "2.I.1.2", q: "đẩy nhanh quân Tưởng về nước, bớt đi một kẻ thù nguy hiểm" }, { t: "sach", p: [110], m: "2.I.1.2" }] },
      chot: "Mỗi lần hòa là để bớt đi một kẻ thù."
    },
    {
      id: "h2", tieuChi: "Nhân nhượng về chính trị", giong: false,
      a: { ngan: "Cho Việt Quốc, Việt Cách tham gia Chính phủ liên hiệp và Quốc hội.",
           them: "Nguyễn Hải Thần giữ chức Phó Chủ tịch nước. Đảng ra thông cáo “tự giải tán”, thực chất là rút vào bí mật.",
           nguon: [{ t: "sach", p: [110], m: "2.I.1.2", q: "Chính phủ lâm thời được cải tổ thành Chính phủ liên hiệp" }] },
      b: { ngan: "Chấp nhận là quốc gia tự do trong khối Liên hiệp Pháp.",
           them: "Việt Nam có chính phủ, nghị viện, tài chính và quân đội riêng.",
           nguon: [{ t: "sach", p: [111], m: "2.I.1.2", q: "Chính phủ Pháp công nhận Việt Nam là một quốc gia tự do" }] },
      chot: "Với Pháp: quốc gia tự do, chưa phải độc lập."
    },
    {
      id: "h3", tieuChi: "Nhân nhượng về kinh tế", giong: false,
      a: { ngan: "Cấp một phần lương thực, cho dùng đồng Quan kim, Quốc tệ.",
           them: "Đây là các loại tiền quân Tưởng mang theo, đã mất giá.",
           nguon: [{ t: "sach", p: [110], m: "2.I.1.2", q: "cho phép chúng được sử dụng đồng tiền Quan kim, Quốc tệ" }, { t: "sach", p: [105], m: "2.I.1.1" }] },
      b: { ngan: "Nhượng một số quyền lợi kinh tế, văn hóa.",
           them: "Ghi trong Tạm ước 14/9/1946.",
           nguon: [{ t: "sach", p: [112], m: "2.I.1.2", q: "nhân nhượng thêm cho Pháp một số quyền lợi kinh tế, văn hóa ở Việt Nam" }] },
      chot: "Tiền Quan kim, Quốc tệ đi với Tưởng. Tạm ước đi với Pháp."
    },
    {
      id: "h4", tieuChi: "Văn kiện", giong: false,
      a: { ngan: "Chủ trương nêu từ Chỉ thị Kháng chiến kiến quốc: “Hoa - Việt thân thiện”.",
           them: "Sách không nêu hiệp định nào ta ký với quân Tưởng.",
           nguon: [{ t: "sach", p: [106], m: "2.I.1.2", q: "đối với Tưởng Giới Thạch vẫn chủ trương “Hoa - Việt thân thiện”" }] },
      b: { ngan: "Hiệp định Sơ bộ 6/3/1946, Tạm ước 14/9/1946.",
           them: "Trước đó có Chỉ thị Tình hình và chủ trương (3/3), sau đó có Chỉ thị Hòa để tiến (9/3).",
           nguon: [{ t: "sach", p: [111], m: "2.I.1.2", q: "bản Hiệp định sơ bộ" }, { t: "sach", p: [112], m: "2.I.1.2" }] },
      chot: "Thấy tên hiệp định thì đó là hòa với Pháp."
    },
    {
      id: "h5", tieuChi: "Nguyên tắc", giong: true,
      a: { ngan: "Nhân nhượng có nguyên tắc.",
           them: "Lợi dụng mâu thuẫn trong hàng ngũ kẻ thù.",
           nguon: [{ t: "sach", p: [110], m: "2.I.1.2", q: "triệt để lợi dụng mâu thuẫn kẻ thù, hòa hoãn, nhân nhượng có nguyên tắc" }] },
      b: { ngan: "Nhượng kinh tế, nhưng đòi quyền dân tộc tự quyết.",
           them: "Hòa hoãn không có nghĩa là cái gì cũng nhượng bộ.",
           nguon: [{ t: "sach", p: [111], m: "2.I.1.2", q: "nhân nhượng về lợi ích kinh tế, nhưng đòi Pháp phải thừa nhận quyền dân tộc tự quyết của Việt Nam" }] },
      chot: "Cả hai lần đều giữ vững độc lập, giữ vững chính quyền."
    }
  ]
},
{
  id: "ss4", bai: 13,
  ten: "Hai chiến lược cách mạng ở hai miền (Đại hội III)",
  cot: [
    { ma: "a", ten: "Cách mạng ở miền Bắc", ngan: "Miền Bắc", moc: "từ 9/1960" },
    { ma: "b", ten: "Cách mạng ở miền Nam", ngan: "Miền Nam", moc: "từ 9/1960" }
  ],
  nguonTieuChi: [{ t: "slide13", p: [5, 6, 8] }],
  meo: "Bắc là “nhất”, Nam là “trực tiếp”. Miền Bắc quyết định nhất với toàn bộ cách mạng, miền Nam quyết định trực tiếp với việc giải phóng miền Nam.",
  nhanMeo: "AI soạn",
  hang: [
    {
      id: "h1", tieuChi: "Chiến lược", giong: false,
      a: { ngan: "Cách mạng xã hội chủ nghĩa.",
           them: "Miền Bắc đã được giải phóng hoàn toàn sau Hiệp định Genève.",
           nguon: [{ t: "sach", p: [129], m: "2.II.1.2", q: "đẩy mạnh cách mạng xã hội chủ nghĩa ở miền Bắc" }, { t: "sach", p: [124], m: "2.II.1.1" }] },
      b: { ngan: "Cách mạng dân tộc dân chủ nhân dân.",
           them: "Miền Nam còn là thuộc địa kiểu mới của đế quốc Mỹ.",
           nguon: [{ t: "sach", p: [129], m: "2.II.1.2", q: "tiến hành cách mạng dân tộc dân chủ nhân dân ở miền Nam" }, { t: "sach", p: [124], m: "2.II.1.1" }] },
      chot: "Hai câu đề cương hỏi đúng điểm này, dễ bị đảo hai miền."
    },
    {
      id: "h2", tieuChi: "Vai trò", giong: false,
      a: { ngan: "Quyết định nhất.",
           them: "Đối với sự phát triển của toàn bộ cách mạng Việt Nam và sự nghiệp thống nhất nước nhà.",
           nguon: [{ t: "sach", p: [129], m: "2.II.1.2", q: "giữ vai trò quyết định nhất đối với sự phát triển của toàn bộ cách mạng Việt Nam" }] },
      b: { ngan: "Quyết định trực tiếp.",
           them: "Đối với sự nghiệp giải phóng miền Nam.",
           nguon: [{ t: "sach", p: [129], m: "2.II.1.2", q: "giữ vai trò quyết định trực tiếp đối với sự nghiệp giải phóng miền Nam" }] },
      chot: "Nhất là Bắc, trực tiếp là Nam."
    },
    {
      id: "h3", tieuChi: "Nhiệm vụ", giong: false,
      a: { ngan: "Xây dựng tiềm lực, bảo vệ căn cứ địa của cả nước, hậu thuẫn cho miền Nam.",
           them: "Đồng thời chuẩn bị cho cả nước đi lên chủ nghĩa xã hội về sau.",
           nguon: [{ t: "sach", p: [129], m: "2.II.1.2", q: "có nhiệm vụ xây dựng tiềm lực và bảo vệ căn cứ địa của cả nước, hậu thuẫn cho cách mạng miền Nam" }] },
      b: { ngan: "Giải phóng miền Nam khỏi ách thống trị của đế quốc Mỹ và tay sai.",
           them: "Hoàn thành cách mạng dân tộc dân chủ nhân dân trong cả nước.",
           nguon: [{ t: "sach", p: [129], m: "2.II.1.2", q: "khỏi ách thống trị của đế quốc Mỹ và bè lũ tay sai" }] },
      chot: "Sau năm 1965 gọi là hậu phương lớn và tiền tuyến lớn."
    },
    {
      id: "h4", tieuChi: "Mục tiêu chung", giong: true,
      a: { ngan: "Giải phóng miền Nam, hòa bình, thống nhất đất nước.",
           them: "Củng cố miền Bắc là tạo cơ sở vững mạnh cho cuộc đấu tranh thống nhất.",
           nguon: [{ t: "sach", p: [129], m: "2.II.1.2", q: "trước mắt đều hướng vào mục tiêu chung là giải phóng miền Nam, hòa bình, thống nhất đất nước" }, { t: "sach", p: [130], m: "2.II.1.2" }] },
      b: { ngan: "Giải phóng miền Nam, hòa bình, thống nhất đất nước.",
           them: "Hai chiến lược tiến hành đồng thời, kết hợp chặt chẽ.",
           nguon: [{ t: "sach", p: [130], m: "2.II.1.2", q: "nhằm thực hiện mục tiêu chung trước mắt của cả nước là giải phóng miền Nam, hòa bình thống nhất Tổ quốc" }] },
      chot: "Khác chiến lược, chung mục tiêu."
    }
  ]
},
{
  id: "ss5", bai: 14,
  ten: "Chiến tranh đặc biệt và Chiến tranh cục bộ",
  cot: [
    { ma: "a", ten: "Chiến tranh đặc biệt", ngan: "Đặc biệt", moc: "1961 - 1965" },
    { ma: "b", ten: "Chiến tranh cục bộ", ngan: "Cục bộ", moc: "1965 - 1968" }
  ],
  nguonTieuChi: [{ t: "slide13", p: [16] }, { t: "slide14", p: [16] }],
  meo: "Đặc biệt: quân Sài Gòn đánh, Mỹ cố vấn. Cục bộ: quân Mỹ trực tiếp đánh. Thấy “ấp chiến lược” là quốc sách thì nghĩ đặc biệt, thấy “tìm diệt” thì nghĩ cục bộ.",
  nhanMeo: "AI soạn",
  hang: [
    {
      id: "h1", tieuChi: "Lực lượng chính", giong: false,
      a: { ngan: "Quân đội Sài Gòn, cùng cố vấn và vũ khí Mỹ.",
           them: "Nửa triệu quân Sài Gòn, với 2,5 vạn sĩ quan Mỹ cố vấn, hỗ trợ.",
           nguon: [{ t: "sach", p: [131], m: "2.II.1.2", q: "“cố vấn, vũ khí Mỹ và quân chủ lực Việt Nam Cộng hòa”" }, { t: "sach", p: [132], m: "2.II.1.2" }] },
      b: { ngan: "Quân viễn chinh Mỹ và quân đội Sài Gòn, có quân đồng minh.",
           them: "Cuối năm 1967, quân viễn chinh ở miền Nam lên tới 48 vạn.",
           nguon: [{ t: "sach", p: [133], m: "2.II.2.1", q: "dựa vào hai lực lượng chiến lược là quân đội viễn chinh Mỹ và quân đội chính quyền Sài Gòn" }, { t: "sach", p: [138], m: "2.II.2.3" }] },
      chot: "Câu hỏi hay gài bằng cách đổi lực lượng chủ yếu."
    },
    {
      id: "h2", tieuChi: "Cách đánh", giong: false,
      a: { ngan: "Lập ấp chiến lược, “trực thăng vận”, “thiết xa vận”.",
           them: "Dự định lập 17.000 ấp, bình định miền Nam trong 18 tháng.",
           nguon: [{ t: "sach", p: [131], m: "2.II.1.2", q: "Chiến thuật quân sự được chúng áp dụng là “trực thăng vận” và “thiết xa vận”" }] },
      b: { ngan: "Hai gọng kìm “tìm diệt” và “bình định”, trong hai mùa khô.",
           them: "Mùa khô 1965-1966 và mùa khô 1966-1967.",
           nguon: [{ t: "sach", p: [137], m: "2.II.2.3", q: "Mục tiêu của cuộc phản công này là “tìm diệt” quân giải phóng" }, { t: "sach", p: [136, 138], m: "2.II.2.3" }] },
      chot: "Từ khóa giúp nhận ra ngay chiến lược nào."
    },
    {
      id: "h3", tieuChi: "Với miền Bắc", giong: false,
      a: { ngan: "Miền Bắc xây dựng theo kế hoạch 5 năm 1961-1965.",
           them: "Mỹ bắt đầu đánh phá miền Bắc từ 5/8/1964, ở cuối giai đoạn này.",
           nguon: [{ t: "sach", p: [130], m: "2.II.1.2", q: "xây dựng bước đầu cơ sở vật chất - kỹ thuật của chủ nghĩa xã hội" }, { t: "sach", p: [135], m: "2.II.2.3" }] },
      b: { ngan: "Mở rộng chiến tranh phá hoại bằng không quân và hải quân.",
           them: "Cả nước có chiến tranh với mức độ khác nhau.",
           nguon: [{ t: "sach", p: [133], m: "2.II.2.1", q: "mở rộng cuộc chiến tranh phá hoại bằng không quân và hải quân đối với miền Bắc nước ta" }] },
      chot: "Từ năm 1965, cả nước có chiến tranh."
    },
    {
      id: "h4", tieuChi: "Chiến thắng tiêu biểu", giong: false,
      a: { ngan: "Ấp Bắc (2/1/1963), Bình Giã, Ba Gia, Đồng Xoài.",
           them: "Bình Giã 12/1964, Ba Gia 5/1965, Đồng Xoài 7/1965.",
           nguon: [{ t: "sach", p: [132], m: "2.II.1.2", q: "chiến thắng Bình Giã (tháng 12/1964), Ba Gia (tháng 5/1965), Đồng Xoài (tháng 7/1965)" }] },
      b: { ngan: "Núi Thành, Vạn Tường, Plâyme (1965), Tết Mậu Thân 1968.",
           them: "Sau Vạn Tường, cao trào “đánh Mỹ, diệt ngụy” dâng lên khắp miền Nam.",
           nguon: [{ t: "sach", p: [137], m: "2.II.2.3", q: "Núi Thành (tháng 5/1965), Vạn Tường (tháng 8/1965), Plâyme (tháng 11/1965)" }, { t: "sach", p: [138], m: "2.II.2.3" }] },
      chot: "Ấp Bắc và Vạn Tường là cặp hay bị đổi chỗ."
    },
    {
      id: "h5", tieuChi: "Kết cục", giong: true,
      a: { ngan: "Phá sản hoàn toàn đầu năm 1965.",
           them: "Mỹ chuyển sang Chiến tranh cục bộ.",
           nguon: [{ t: "sach", p: [133], m: "2.II.1.2", q: "đã hoàn toàn bị phá sản" }] },
      b: { ngan: "Phá sản sau Tết Mậu Thân 1968.",
           them: "Mỹ phải đàm phán, rồi chuyển sang Việt Nam hóa chiến tranh.",
           nguon: [{ t: "sach", p: [138, 139], m: "2.II.2.3" }, { t: "sach", p: [141], m: "2.II.2.4", q: "Sau thất bại của chiến lược “Chiến tranh cục bộ”, Mỹ đã thực hiện chiến lược “Việt Nam hóa chiến tranh”" }] },
      chot: "Cả hai đều thất bại, và đều là chiến tranh xâm lược."
    }
  ]
},
{
  id: "ss6", bai: 15,
  ten: "Đại hội IV và Đại hội V",
  cot: [
    { ma: "a", ten: "Đại hội IV của Đảng", ngan: "Đại hội IV", moc: "12/1976" },
    { ma: "b", ten: "Đại hội V của Đảng", ngan: "Đại hội V", moc: "3/1982" }
  ],
  nguonTieuChi: [{ t: "sach", p: [168], m: "3.I.2.1" }],
  meo: "Đại hội IV đưa công nghiệp nặng lên trước. Đại hội V đưa nông nghiệp lên trước. Cả hai vẫn coi công nghiệp hóa là việc trung tâm.",
  nhanMeo: "AI soạn",
  hang: [
    {
      id: "h1", tieuChi: "Bối cảnh", giong: false,
      a: { ngan: "Đất nước vừa hòa bình, độc lập, thống nhất.",
           them: "Nhiều thuận lợi rất lớn, song còn nhiều khó khăn do hậu quả chiến tranh.",
           nguon: [{ t: "sach", p: [163], m: "3.I.1.2", q: "Tổ quốc ta đã hòa bình, độc lập, thống nhất" }] },
      b: { ngan: "Khủng hoảng kinh tế - xã hội ngày càng trầm trọng.",
           them: "Mỹ vẫn tiếp tục bao vây cấm vận.",
           nguon: [{ t: "sach", p: [167], m: "3.I.2.1", q: "tình trạng khủng hoảng kinh tế - xã hội ngày càng trầm trọng" }] },
      chot: "Một bên vừa thắng lợi, một bên đang khủng hoảng."
    },
    {
      id: "h2", tieuChi: "Thứ tự ưu tiên", giong: false,
      a: { ngan: "Ưu tiên phát triển công nghiệp nặng một cách hợp lý.",
           them: "Trên cơ sở phát triển nông nghiệp và công nghiệp nhẹ.",
           nguon: [{ t: "sach", p: [163], m: "3.I.1.2", q: "ưu tiên phát triển công nghiệp nặng một cách hợp lý trên cơ sở phát triển nông nghiệp và công nghiệp nhẹ" }] },
      b: { ngan: "Coi nông nghiệp là mặt trận hàng đầu.",
           them: "Đẩy mạnh hàng tiêu dùng, chỉ tiếp tục xây dựng một số ngành công nghiệp nặng quan trọng.",
           nguon: [{ t: "sach", p: [168], m: "3.I.2.1", q: "coi nông nghiệp là mặt trận hàng đầu" }] },
      chot: "Đây là điểm khác cần nhớ nhất giữa hai đại hội."
    },
    {
      id: "h3", tieuChi: "Cơ cấu kinh tế", giong: false,
      a: { ngan: "Công nghiệp và nông nghiệp thành một cơ cấu công - nông nghiệp.",
           them: "Kết hợp kinh tế trung ương với kinh tế địa phương.",
           nguon: [{ t: "sach", p: [163], m: "3.I.1.2", q: "kết hợp xây dựng công nghiệp và nông nghiệp cả nước thành một cơ cấu công - nông nghiệp" }] },
      b: { ngan: "Thêm công nghiệp hàng tiêu dùng, trong một cơ cấu hợp lý.",
           them: "Sách so sánh trực tiếp hai cách diễn đạt này.",
           nguon: [{ t: "sach", p: [168], m: "3.I.2.1", q: "kết hợp nông nghiệp, công nghiệp hàng tiêu dùng, công nghiệp nặng trong một cơ cấu công - nông nghiệp hợp lý" }] },
      chot: "Có chữ “hợp lý” và “hàng tiêu dùng” ở vế cơ cấu là Đại hội V."
    },
    {
      id: "h4", tieuChi: "Nhìn về thời kỳ quá độ", giong: false,
      a: { ngan: "Dự kiến khoảng 20 năm là kết thúc thời kỳ quá độ.",
           them: "Sách xếp đây vào những chủ trương nóng vội, thực tế đã không thực hiện được.",
           nguon: [{ t: "sach", p: [164], m: "3.I.1.2", q: "trong khoảng 20 năm để kết thúc thời kỳ quá độ" }] },
      b: { ngan: "Nêu chặng đường đầu tiên của thời kỳ quá độ.",
           them: "Nhận thức lại một số vấn đề, đề ra mục tiêu, nhiệm vụ cho riêng chặng này.",
           nguon: [{ t: "sach", p: [167], m: "3.I.2.1", q: "chặng đường đầu tiên của thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam" }] },
      chot: "Từ muốn đi nhanh sang chia thành từng chặng."
    },
    {
      id: "h5", tieuChi: "Điểm giống", giong: true,
      a: { ngan: "Công nghiệp hóa xã hội chủ nghĩa. Lê Duẩn làm Tổng Bí thư.",
           them: "Đại hội IV cũng là lần Đảng đổi tên thành Đảng Cộng sản Việt Nam.",
           nguon: [{ t: "sach", p: [162], m: "3.I.1.2", q: "bầu đồng chí Lê Duẩn làm Tổng Bí thư của Đảng" }, { t: "sach", p: [163], m: "3.I.1.2" }] },
      b: { ngan: "Công nghiệp hóa xã hội chủ nghĩa. Lê Duẩn làm Tổng Bí thư.",
           them: "Đại hội V tiếp tục phát triển đường lối của Đại hội IV.",
           nguon: [{ t: "sach", p: [168], m: "3.I.2.1", q: "nhiệm vụ trung tâm của cả thời kỳ quá độ là công nghiệp hóa xã hội chủ nghĩa" }] },
      chot: "Đại hội V điều chỉnh, không bỏ đường lối của Đại hội IV."
    }
  ]
},
{
  id: "ss7", bai: 18,
  ten: "Cương lĩnh năm 1991 và Cương lĩnh năm 2011",
  cot: [
    { ma: "a", ten: "Cương lĩnh năm 1991", ngan: "Năm 1991", moc: "Đại hội VII, 6/1991" },
    { ma: "b", ten: "Cương lĩnh bổ sung, phát triển năm 2011", ngan: "Năm 2011", moc: "Đại hội XI, 1/2011" }
  ],
  nguonTieuChi: [{ t: "sach", p: [187, 188], m: "3.II.2.4" }],
  meo: "Nhớ 5 - 6 - 7 cho năm 1991: 5 bài học, 6 đặc trưng, 7 phương hướng. Năm 2011 vẫn 5 bài học, còn đặc trưng và phương hướng đều là 8.",
  nhanMeo: "AI soạn",
  hang: [
    {
      id: "h1", tieuChi: "Đại hội thông qua", giong: false,
      a: { ngan: "Đại hội VII.",
           them: "Cùng lúc thông qua Chiến lược đến năm 2000.",
           nguon: [{ t: "sach", p: [173], m: "3.II.1.2", q: "được Đại hội VII thông qua" }] },
      b: { ngan: "Đại hội XI.",
           them: "Cùng lúc thông qua Chiến lược 2011-2020.",
           nguon: [{ t: "sach", p: [187], m: "3.II.2.4", q: "Đại hội đại biểu toàn quốc lần thứ XI của Đảng bổ sung, phát triển Cương lĩnh năm 1991" }] },
      chot: "Cách nhau 20 năm, đúng bốn kỳ đại hội."
    },
    {
      id: "h2", tieuChi: "Đặc trưng", giong: false,
      a: { ngan: "6 đặc trưng.",
           them: "Đặc trưng đầu tiên: do nhân dân lao động làm chủ.",
           nguon: [{ t: "sach", p: [173], m: "3.II.1.2", q: "một xã hội có 6 đặc trưng cơ bản" }] },
      b: { ngan: "8 đặc trưng, thêm 2 đặc trưng.",
           them: "Đại hội X cũng đã bổ sung hai đặc trưng so với năm 1991: dân giàu, nước mạnh, công bằng, dân chủ, văn minh; có Nhà nước pháp quyền xã hội chủ nghĩa.",
           nguon: [{ t: "sach", p: [188], m: "3.II.2.4", q: "Cương lĩnh năm 2011 bổ sung thêm 2 đặc trưng bao trùm, tổng quát so với Cương lĩnh năm 1991" }, { t: "sach", p: [184], m: "3.II.2.3" }] },
      chot: "6 thành 8."
    },
    {
      id: "h3", tieuChi: "Phương hướng", giong: false,
      a: { ngan: "7 phương hướng.",
           them: "Công nghiệp hóa theo hướng hiện đại là nhiệm vụ trung tâm.",
           nguon: [{ t: "sach", p: [173, 174], m: "3.II.1.2" }] },
      b: { ngan: "8 phương hướng, thêm 1 phương hướng.",
           them: "Sách ghi phần bổ sung này trong chú thích cuối trang.",
           nguon: [{ t: "sach", p: [188], m: "3.II.2.4", q: "bổ sung thêm 1 phương hướng cơ bản xây dựng chủ nghĩa xã hội ở nước ta" }] },
      chot: "7 thành 8."
    },
    {
      id: "h4", tieuChi: "Bài học thứ năm", giong: false,
      a: { ngan: "Sự lãnh đạo của Đảng là nhân tố hàng đầu bảo đảm thắng lợi.",
           them: "Chữ cần nhớ là “bảo đảm”.",
           nguon: [{ t: "sach", p: [173], m: "3.II.1.2", q: "nhân tố hàng đầu bảo đảm thắng lợi của cách mạng Việt Nam" }] },
      b: { ngan: "Sự lãnh đạo của Đảng là nhân tố hàng đầu quyết định thắng lợi.",
           them: "Chữ cần nhớ là “quyết định”.",
           nguon: [{ t: "sach", p: [188], m: "3.II.2.4", q: "nhân tố hàng đầu quyết định thắng lợi của cách mạng Việt Nam" }] },
      chot: "Chỉ đổi hai chữ, đọc lướt là bỏ qua."
    },
    {
      id: "h5", tieuChi: "Bài học thứ hai", giong: false,
      a: { ngan: "Sự nghiệp cách mạng là của nhân dân, do nhân dân, vì nhân dân.",
           them: "Bản 2011 giữ nguyên bài học này.",
           nguon: [{ t: "sach", p: [173], m: "3.II.1.2", q: "sự nghiệp cách mạng là của nhân dân, do nhân dân, vì nhân dân" }] },
      b: { ngan: "Giữ nguyên, thêm lời cảnh báo về quan liêu, tham nhũng.",
           them: "Xa rời nhân dân sẽ dẫn đến những tổn thất khôn lường.",
           nguon: [{ t: "sach", p: [188], m: "3.II.2.4", q: "Quan liêu, tham nhũng, xa rời nhân dân, sẽ dẫn đến những tổn thất khôn lường" }] },
      chot: "Thấy lời cảnh báo này thì là bản 2011."
    },
    {
      id: "h6", tieuChi: "Kết cấu", giong: true,
      a: { ngan: "Bốn phần, 5 bài học lớn.",
           them: "Bài học đầu tiên: nắm vững ngọn cờ độc lập dân tộc và chủ nghĩa xã hội.",
           nguon: [{ t: "sach", p: [173], m: "3.II.1.2", q: "nêu ra 5 bài học lớn" }, { t: "sach", p: [187], m: "3.II.2.4" }] },
      b: { ngan: "Bốn phần, 5 bài học lớn.",
           them: "Có bổ sung nhận thức mới ở tiêu đề và nội dung từng phần.",
           nguon: [{ t: "sach", p: [187], m: "3.II.2.4", q: "có kết cấu bốn phần cơ bản giữ như Cương lĩnh năm 1991" }] },
      chot: "Khung giữ nguyên, nội dung được viết kỹ hơn."
    }
  ]
}
];

// Các cặp hay bị lẫn. Cột "cach" là mẹo do AI soạn từ nội dung sách.
LSD.deNham = [
  { id: "dn1", bai: 3, ten: "Hai bản luận cương",
    a: { ten: "Luận cương của Lênin", y: "Nguyễn Ái Quốc đọc tháng 7/1920, bàn về vấn đề dân tộc và thuộc địa." },
    b: { ten: "Luận cương chính trị", y: "Văn kiện của Đảng, tháng 10/1930." },
    cach: "Thấy năm 1920 là của Lênin, thấy năm 1930 là của Đảng.",
    nguon: [{ t: "sach", p: [34, 35], m: "I.2" }, { t: "sach", p: [43, 44], m: "II.1.2" }] },
  { id: "dn2", bai: 4, ten: "Ba tổ chức cộng sản năm 1929",
    a: { ten: "Đông Dương Cộng sản Đảng", y: "Bắc Kỳ, 17/6/1929." },
    b: { ten: "Đông Dương Cộng sản Liên đoàn", y: "Trung Kỳ, 9/1929, từ Tân Việt Cách mạng Đảng." },
    c: { ten: "An Nam Cộng sản Đảng", y: "Nam Kỳ, 11/1929." },
    cach: "Theo thời gian thì đi từ Bắc vào Nam: tháng 6, tháng 9, tháng 11.",
    nguon: [{ t: "sach", p: [37], m: "I.3.1" }] },
  { id: "dn3", bai: 4, ten: "Ngày 3/2, ngày 7/2 và ngày 24/2/1930",
    a: { ten: "7/2/1930", y: "Hội nghị thành lập Đảng kết thúc. Đại biểu dự là của Đông Dương Cộng sản Đảng và An Nam Cộng sản Đảng." },
    b: { ten: "24/2/1930", y: "Đông Dương Cộng sản Liên đoàn gia nhập, quá trình hợp nhất hoàn thành." },
    c: { ten: "3/2/1930", y: "Ngày kỷ niệm thành lập Đảng, nằm trong thời gian họp hội nghị." },
    cach: "Hỏi hội nghị thì nghĩ 6/1 - 7/2. Hỏi hoàn thành hợp nhất thì nghĩ 24/2. Hỏi ngày kỷ niệm thì nghĩ 3/2.",
    nguon: [{ t: "sach", p: [37, 38], m: "I.3.2" }, { t: "sach", p: [180], q: "kỷ niệm 70 năm thành lập Đảng (3/2/1930 - 3/2/2000)" }] },
  { id: "dn4", bai: 4, ten: "Văn kiện nào thuộc Cương lĩnh đầu tiên?",
    a: { ten: "Thuộc Cương lĩnh", y: "Chánh cương vắn tắt và Sách lược vắn tắt." },
    b: { ten: "Không thuộc Cương lĩnh", y: "Chương trình tóm tắt, Điều lệ vắn tắt. Slide 5 (tr. 6) ghi hội nghị cũng thông qua hai văn kiện này." },
    cach: "Cương lĩnh = Chánh cương + Sách lược.",
    nguon: [{ t: "sach", p: [38], m: "I.3.3" }, { t: "slide5", p: [6] }] },
  { id: "dn5", bai: 3, ten: "Tổ chức tiền thân và chi bộ cộng sản đầu tiên",
    a: { ten: "Hội Việt Nam Cách mạng Thanh niên", y: "6/1925. Tiền thân của Đảng, chưa phải là một chính đảng cộng sản." },
    b: { ten: "Chi bộ cộng sản đầu tiên", y: "3/1929, do những người lãnh đạo Kỳ bộ Bắc Kỳ quyết định thành lập." },
    cach: "Tiền thân là Hội, năm 1925. Cộng sản đầu tiên là chi bộ, năm 1929.",
    nguon: [{ t: "sach", p: [36, 37] }] },
  { id: "dn6", bai: 3, ten: "Báo và sách của Nguyễn Ái Quốc",
    a: { ten: "Le Paria (Người cùng khổ)", y: "Gắn với Hội Liên hiệp thuộc địa, giữa năm 1921." },
    b: { ten: "Báo Thanh niên", y: "Cơ quan ngôn luận của Hội Việt Nam Cách mạng Thanh niên, 1925." },
    c: { ten: "Đường cách mệnh", y: "Là sách, xuất bản năm 1927 từ các bài giảng ở Quảng Châu." },
    cach: "Báo nào đi với hội nấy: Le Paria với Hội Liên hiệp thuộc địa, Thanh niên với Hội Thanh niên.",
    nguon: [{ t: "sach", p: [35, 36], m: "I.2" }] },
  { id: "dn7", bai: 5, ten: "Tên Đảng trong năm 1930",
    a: { ten: "Đảng Cộng sản Việt Nam", y: "Tên khi thành lập, đầu năm 1930." },
    b: { ten: "Đảng Cộng sản Đông Dương", y: "Đổi tên tại Hội nghị Trung ương lần thứ nhất, 10/1930." },
    cach: "Cương lĩnh đi với tên Việt Nam, Luận cương đi với tên Đông Dương.",
    nguon: [{ t: "sach", p: [38, 40, 44] }] },
  { id: "dn8", bai: 5, ten: "Hai lần “thứ nhất” của Đảng",
    a: { ten: "Hội nghị Trung ương lần thứ nhất", y: "10/1930, Hương Cảng. Đổi tên Đảng, Trần Phú làm Tổng Bí thư." },
    b: { ten: "Đại hội đại biểu lần thứ I", y: "3/1935, Ma Cao. Lê Hồng Phong làm Tổng Bí thư." },
    cach: "Hội nghị 1930 đi với Trần Phú, Hương Cảng. Đại hội 1935 đi với Lê Hồng Phong, Ma Cao.",
    nguon: [{ t: "sach", p: [44], m: "II.1.2" }, { t: "sach", p: [49], m: "II.1.3" }] },
  { id: "dn9", bai: 7, ten: "Ba hội nghị chuyển hướng",
    a: { ten: "11/1939, Bà Điểm", y: "Mở đầu. Đặt giải phóng dân tộc lên trước, Nguyễn Văn Cừ chủ trì." },
    b: { ten: "11/1940, Đình Bảng", y: "Chưa thật sự dứt khoát. Trường Chinh làm quyền Tổng Bí thư." },
    c: { ten: "5/1941, Pác Bó", y: "Hoàn chỉnh. Nguyễn Ái Quốc chủ trì, lập Việt Minh." },
    cach: "Mở đầu 1939, ngập ngừng 1940, hoàn chỉnh 1941. Hỏi “triệt để” hay “nhiệm vụ trung tâm” thì nghĩ 5/1941.",
    nguon: [{ t: "sach", p: [61, 62], m: "II.3.1" }, { t: "sach", p: [64, 65, 67, 68], m: "II.3.1" }] },
  { id: "dn10", bai: 7, ten: "Tên các mặt trận",
    a: { ten: "Mặt trận Dân chủ Đông Dương", y: "3/1938, thời kỳ đòi dân sinh, dân chủ." },
    b: { ten: "Mặt trận thống nhất dân tộc phản đế Đông Dương", y: "11/1939, khi bắt đầu đặt giải phóng dân tộc lên trước." },
    c: { ten: "Mặt trận Việt Minh", y: "5/1941, mặt trận của riêng Việt Nam." },
    cach: "Tên mặt trận đi theo mục tiêu: dân chủ, rồi dân tộc phản đế, rồi Việt Nam độc lập.",
    nguon: [{ t: "sach", p: [53, 54, 55], m: "II.2.1" }, { t: "sach", p: [57], m: "II.2.2" }, { t: "sach", p: [61, 63, 65, 67], m: "II.3.1" }] },
  { id: "dn11", bai: 8, ten: "Hai cuộc họp ở Tân Trào",
    a: { ten: "Hội nghị toàn quốc của Đảng", y: "14 - 15/8/1945. Quyết định Tổng khởi nghĩa, nêu ba nguyên tắc." },
    b: { ten: "Đại hội Quốc dân", y: "16/8/1945. Đại biểu nhân dân tán thành, lập Ủy ban Giải phóng dân tộc." },
    cach: "Đảng quyết định trước, đại biểu quốc dân tán thành sau.",
    nguon: [{ t: "sach", p: [80, 81], m: "II.3.4" }] },
  { id: "dn12", bai: 10, ten: "Ba chỉ thị năm 1946",
    a: { ten: "Tình hình và chủ trương", y: "3/3/1946, trước khi ký Hiệp định Sơ bộ. Chọn hướng hòa hoãn với Pháp." },
    b: { ten: "Hòa để tiến", y: "9/3/1946, sau khi ký. Giải thích vì sao hòa." },
    c: { ten: "Toàn dân kháng chiến", y: "12/12/1946, một tuần trước Lời kêu gọi 19/12." },
    cach: "Bàn trước, ký ngày 6/3, giải thích sau. Tới tháng 12 thì không hòa được nữa.",
    nguon: [{ t: "sach", p: [111], m: "2.I.1.2" }, { t: "sach", p: [114], m: "2.I.2.1" }] },
  { id: "dn13", bai: 11, ten: "Các ngày của Điện Biên Phủ",
    a: { ten: "6/12/1953", y: "Bộ Chính trị quyết định mở chiến dịch." },
    b: { ten: "13/3/1954", y: "Nổ súng mở màn." },
    c: { ten: "7/5/1954", y: "Toàn thắng. Hôm sau, 8/5, Hội nghị Genève khai mạc." },
    cach: "Đọc kỹ động từ trong câu hỏi: quyết định, mở màn hay kết thúc.",
    nguon: [{ t: "sach", p: [120, 121], m: "2.I.3.3" }] },
  { id: "dn14", bai: 12, ten: "Đường 559 và đường 759",
    a: { ten: "Đường 559", y: "Trên bộ, theo dãy Trường Sơn." },
    b: { ten: "Đường 759", y: "Trên biển." },
    cach: "Cả hai đều mang tên Hồ Chí Minh. Số lớn hơn là đường biển.",
    nguon: [{ t: "sach", p: [128], m: "2.II.1.1" }] },
  { id: "dn15", bai: 14, ten: "Ba chiến lược chiến tranh của Mỹ",
    a: { ten: "Chiến tranh đặc biệt, 1961 - 1965", y: "Quân Sài Gòn đánh, Mỹ cố vấn. Ấp chiến lược." },
    b: { ten: "Chiến tranh cục bộ, 1965 - 1968", y: "Quân viễn chinh Mỹ trực tiếp đánh. Tìm diệt, bình định." },
    c: { ten: "Việt Nam hóa chiến tranh, 1969 - 1973", y: "Quân Mỹ rút dần, quân Sài Gòn thay thế." },
    cach: "Nhìn quân Mỹ: làm cố vấn, rồi vào đánh, rồi rút dần.",
    nguon: [{ t: "sach", p: [131], m: "2.II.1.2" }, { t: "sach", p: [133], m: "2.II.2.1" }, { t: "sach", p: [136, 137], m: "2.II.2.3" }, { t: "sach", p: [140, 141], m: "2.II.2.4" }] },
  { id: "dn16", bai: 14, ten: "Hội nghị Trung ương 15 và 21",
    a: { ten: "Hội nghị 15, 1/1959", y: "Quyết định dùng bạo lực cách mạng ở miền Nam, dẫn tới Đồng khởi." },
    b: { ten: "Hội nghị 21, 7/1973", y: "Khẳng định lại con đường bạo lực cách mạng, sau Hiệp định Paris." },
    cach: "Cùng nói bạo lực cách mạng nên phải nhìn năm: trước Đồng khởi là 15, sau Paris là 21.",
    nguon: [{ t: "sach", p: [127, 128], m: "2.II.1.1" }, { t: "sach", p: [143], m: "2.II.2.4" }] },
  { id: "dn17", bai: 15, ten: "Đổi tên nước và đổi tên Đảng năm 1976",
    a: { ten: "Đổi tên nước, 2/7/1976", y: "Quốc hội khóa VI quyết định: Cộng hòa Xã hội chủ nghĩa Việt Nam." },
    b: { ten: "Đổi tên Đảng, 12/1976", y: "Đại hội IV quyết định: Đảng Cộng sản Việt Nam." },
    cach: "Nước thì Quốc hội đặt tên, Đảng thì Đại hội đặt tên. Nước đổi trước, Đảng đổi sau.",
    nguon: [{ t: "sach", p: [161], m: "3.I.1.1" }, { t: "sach", p: [162], m: "3.I.1.2" }] },
  { id: "dn18", bai: 15, ten: "Ba bước đột phá trước đổi mới",
    a: { ten: "Thứ nhất, 8/1979", y: "Hội nghị Trung ương 6 khóa IV: “sản xuất bung ra”." },
    b: { ten: "Thứ hai, 6/1985", y: "Hội nghị Trung ương 8 khóa V: giá - lương - tiền." },
    c: { ten: "Thứ ba, 8/1986", y: "Bộ Chính trị kết luận về quan điểm kinh tế." },
    cach: "Bung ra, rồi giá - lương - tiền, rồi quan điểm kinh tế.",
    nguon: [{ t: "sach", p: [164, 165], m: "3.I.1.2" }, { t: "sach", p: [168, 169], m: "3.I.2.2" }] },
  { id: "dn19", bai: 16, ten: "Khoán 100 và Khoán 10",
    a: { ten: "Khoán 100, 1/1981", y: "Chỉ thị của Ban Bí thư. Khoán đến nhóm và người lao động." },
    b: { ten: "Khoán 10, 4/1988", y: "Nghị quyết của Bộ Chính trị. Khoán đến nhóm hộ và hộ xã viên." },
    cach: "Số lớn có trước. Khoán 100 là người lao động, Khoán 10 là hộ.",
    nguon: [{ t: "sach", p: [165], m: "3.I.1.2" }, { t: "sach", p: [172], m: "3.II.1.1" }] },
  { id: "dn20", bai: 19, ten: "Ba cách gọi kinh tế tư nhân",
    a: { ten: "3/2002", y: "Bộ phận cấu thành quan trọng của nền kinh tế quốc dân." },
    b: { ten: "5/2017", y: "Một động lực quan trọng của nền kinh tế." },
    c: { ten: "5/2025, Nghị quyết 68", y: "Một động lực quan trọng nhất của nền kinh tế." },
    cach: "Bộ phận, rồi động lực, rồi quan trọng nhất. Mỗi lần nhấn mạnh hơn một bậc.",
    nguon: [{ t: "sach", p: [182], m: "3.II.2.2" }, { t: "sach", p: [192], m: "3.II.2.5" }, { t: "gt2026", p: [3] }] }
];
