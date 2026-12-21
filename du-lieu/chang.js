// Các chặng của trang web. Mỗi chặng khoảng 2 đến 4 bài, có trang riêng (bài học và dòng thời gian).
// "Chặng" là cách chia của web cho dễ xem, khác với "chương" trong sách.
// ngoai: true là phần tự chọn, không nằm trong Hành trình, mở từ ô linh vật ở góc trên.
// bai: số bài thuộc chặng. Bài nào chưa có trong bai-hoc.js thì coi là đang soạn.
window.LSD = window.LSD || {};

LSD.chang = [
  { id: 0, nhan: "Nhập môn", ten: "Học Lịch sử Đảng để làm gì", moc: "", sach: "Phần nhập môn", bai: [1], ngoai: true },
  { id: 1, nhan: "Chặng 1", ten: "Đảng ra đời", moc: "1858 - 1935", sach: "Chương I", bai: [2, 3, 4, 5], cauMo: "Từ mất nước đến ngày có Đảng, rồi đứng dậy sau đợt đàn áp đầu tiên." },
  { id: 2, nhan: "Chặng 2", ten: "Tiến tới Cách mạng Tháng Tám", moc: "1936 - 1945", sach: "Chương I", bai: [6, 7, 8], cauMo: "Mười năm, ba lần đổi hướng, rồi mười lăm ngày giành chính quyền." },
  { id: 3, nhan: "Chặng 3", ten: "Giữ chính quyền và kháng chiến chống Pháp", moc: "1945 - 1954", sach: "Chương II", bai: [9, 10, 11], cauMo: "Giữ chính quyền non trẻ, rồi chín năm kháng chiến tới Điện Biên Phủ." },
  { id: 4, nhan: "Chặng 4", ten: "Hai miền và kháng chiến chống Mỹ", moc: "1954 - 1975", sach: "Chương II", bai: [12, 13, 14], cauMo: "Đất nước tạm chia hai miền, rồi đi tới ngày 30/4/1975." },
  { id: 5, nhan: "Chặng 5", ten: "Thống nhất đất nước và bắt đầu đổi mới", moc: "Từ 1975 đến Đại hội VII", sach: "Chương III", bai: [15, 16], cauMo: "Thống nhất rồi khủng hoảng, và ba lần đột phá mở đường cho đổi mới." },
  { id: 6, nhan: "Chặng 6", ten: "Công nghiệp hóa và hội nhập", moc: "Đại hội VIII đến Đại hội XIV", sach: "Chương III", bai: [17, 18, 19], cauMo: "Bảy kỳ đại hội, từ lúc ra khỏi khủng hoảng tới tầm nhìn năm 2045." }
];
