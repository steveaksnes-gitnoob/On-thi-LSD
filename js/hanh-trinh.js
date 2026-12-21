// Phần A: danh sách chặng, trang riêng của từng chặng (bài học, dòng thời gian), trang bài.
(function () {
  const { h, thay, luu } = W;
  const soXem = ds => ds.filter(c => luu.d.canhXem[c.id]).length;
  const canhCua = ch => W.baiCua(ch).flatMap(b => b.canh);
  const tenChang = ch => ch.ngoai ? ch.ten : ch.nhan + ". " + ch.ten;

  // Cảnh để "Học tiếp": tính từ chỗ mở gần nhất đi tới, không kéo người học về phần đã bỏ qua.
  // Chỉ khi phía sau đã hết mới mời xem lại phần bỏ qua. Bài đã đánh dấu "đã học" thì coi như xong.
  function hocTiep() {
    const ds = LSD.baiHoc.filter(b => !W.ngoaiHanhTrinh(b.id)).flatMap(b => b.canh.map(c => ({ c, xong: luu.d.canhXem[c.id] || luu.d.daHoc[b.id] })));
    let i = ds.findIndex(x => x.c.id === luu.d.ganNhat);
    if (i < 0) ds.forEach((x, k) => { if (x.xong) i = k; });
    const sau = ds.slice(Math.max(0, i)).find(x => !x.xong), truoc = ds.find(x => !x.xong);
    if (!truoc) return null;
    return { t: W.canh[(sau || truoc).c.id], chu: i < 0 ? "Bắt đầu: " : sau ? "Học tiếp: " : "Xem phần đã bỏ qua: " };
  }

  // ---- Danh sách các chặng
  W.trang["hanh-trinh"] = function () {
    const tiep = hocTiep();
    return { ten: "Hành trình", than: [
      h("section", { class: "mo-dau" },
        h("a", { class: "o-linh-vat", href: "#/nhap-mon" }, W.linhVat(), h("span", {}, "Học môn này để làm gì?")),
        h("h1", { tabindex: "-1" }, "Lịch sử Đảng, đi từng chặng"),
        h("p", {}, "Bấm từng bước để xem chuyện diễn ra, và đoán trước khi lịch sử trả lời."),
        tiep ? h("a", { class: "nut dam", href: tiep.t.link }, tiep.chu + tiep.t.canh.ten)
          : h("a", { class: "nut dam", href: "#/luyen" }, "Đã xem hết, sang luyện đề")),
      h("ol", { class: "ds-chang" }, LSD.chang.filter(ch => !ch.ngoai).map(ch => {
        const c = canhCua(ch), x = soXem(c), co = c.length > 0;
        const trong = [
          h("span", { class: "chang-nhan" }, ch.nhan + (ch.moc ? ", " + ch.moc : "")),
          h("strong", {}, ch.ten),
          h("span", { class: "chang-duoi" }, ch.sach + " trong sách, " + ch.bai.length + " bài. " +
            (!co ? "Đang soạn" : x === c.length ? "Đã xem hết" : x ? "Đã xem " + x + "/" + c.length + " cảnh" : c.length + " cảnh")),
          co && h("span", { class: "thanh", "aria-hidden": "true" }, h("i", { style: { width: x / c.length * 100 + "%" } }))];
        return h("li", {}, co ? h("a", { href: W.linkChang(ch) }, trong) : h("div", { class: "chua-co" }, trong));
      }))
    ] };
  };

  // ---- Nhập môn: phần tự chọn, mở từ ô linh vật, không tính vào hành trình
  W.trang["nhap-mon"] = function () {
    const ch = LSD.chang.find(c => c.ngoai), b = W.baiCua(ch)[0];
    return { ten: ch.ten, than: [
      h("p", { class: "duong-dan" }, h("a", { href: "#/hanh-trinh" }, "Hành trình"), " / Thông tin chung"),
      h("header", { class: "dau-nhap-mon" }, W.linhVat(), h("div", {},
        h("h1", { tabindex: "-1" }, ch.ten),
        h("p", {}, "Phần dành cho ai tò mò. Bỏ qua vẫn học các chặng bình thường."))),
      h("ol", { class: "ds-nhap-mon" }, b.canh.map((c, i) => h("li", {}, h("a", { href: "#/bai/" + b.id + "/" + (i + 1) },
        h("strong", {}, c.ten), h("span", {}, c.moc + (luu.d.canhXem[c.id] ? ", đã xem" : "")))))),
      h("p", {}, h("a", { class: "nut", href: "#/luyen/bai/" + b.id }, "Câu hỏi phần nhập môn (" + LSD.cauHoi.filter(q => q.bai === b.id).length + ")"))
    ] };
  };

  // ---- Trang riêng của một chặng
  W.trang.chang = function (ma, muc, mo) {
    const ch = LSD.chang.find(c => String(c.id) === ma);
    if (!ch || ch.ngoai || !W.baiCua(ch).length) return null;
    const goc = W.linkChang(ch), tg = muc === "thoi-gian";
    return { ten: (tg ? "Dòng thời gian, " : "") + ch.nhan, cuon: tg && mo, than: [
      h("p", { class: "duong-dan" }, h("a", { href: "#/hanh-trinh" }, "Hành trình"), " / " + ch.nhan),
      h("p", { class: "moc-lon" }, ch.moc),
      h("h1", { tabindex: "-1" }, ch.ten),
      W.tab("Cách xem", [[goc, "Bài học"], [goc + "/thoi-gian", "Dòng thời gian"]], tg ? goc + "/thoi-gian" : goc),
      tg ? thoiGian(ch, mo) : dsBai(ch)] };
  };

  function dsBai(ch) {
    const thieu = ch.bai.filter(b => !W.bai[b]).length;
    return [h("ol", { class: "duong" }, W.baiCua(ch).map(b => {
      const x = soXem(b.canh), hoc = luu.d.daHoc[b.id];
      return h("li", { class: hoc ? "da-hoc" : null },
        h("a", { href: "#/bai/" + b.id + "/" + (Math.max(0, b.canh.findIndex(c => !luu.d.canhXem[c.id])) + 1) },
          h("span", { class: "duong-moc" }, "Bài " + b.id + ", " + b.moc),
          h("strong", {}, b.ten),
          h("span", { class: "duong-cau" }, b.cauMo),
          h("span", { class: "duong-duoi" },
            b.sao >= 3 && W.trongTam(),
            h("span", {}, hoc ? "✓ Đã học" : x ? "Đã xem " + x + "/" + b.canh.length + " cảnh" : b.canh.length + " cảnh"))));
    })), thieu > 0 && h("p", { class: "ghi" }, "Còn " + thieu + " bài của chặng này đang soạn.")];
  }

  function thoiGian(ch, mo) {
    const loc = { loai: "", tt: false }, tatCa = LSD.suKien.filter(s => ch.bai.includes(s.bai));
    const ds = h("ol", { class: "truc" }), dem = h("p", { class: "dem", role: "status" });
    function ve() {
      const kq = tatCa.filter(s => (!loc.loai || s.loai === loc.loai) && (!loc.tt || s.trongTam));
      dem.textContent = kq.length + " sự kiện";
      thay(ds, kq.map(s => h("li", { id: s.id },
        h("p", { class: "truc-moc" }, s.moc),
        h("div", {},
          h("h3", {}, s.ten, s.trongTam && [" ", W.trongTam()], " ", W.capNhat(s.nguon)),
          h("p", {}, s.moTa),
          W.moThem("Xem thêm", () => [
            h("p", { class: "nhan-nho" }, LSD.loaiSuKien[s.loai] + ", bài " + s.bai),
            s.ghiChu && h("p", { class: "ghi" }, s.ghiChu),
            W.nguon(s.nguon),
            h("p", {}, h("a", { href: "#/bai/" + s.bai + "/1" }, "Mở bài " + s.bai + ": " + W.bai[s.bai].ten))], { mo: s.id === mo })))));
      if (!kq.length) thay(ds, h("li", { class: "rong" }, "Không có sự kiện nào hợp với bộ lọc này."));
    }
    ve();
    const nutTT = h("button", { type: "button", class: "nut nho", "aria-pressed": "false", onclick: () => { loc.tt = !loc.tt; nutTT.setAttribute("aria-pressed", String(loc.tt)); ve(); } }, "Chỉ trọng tâm");
    const coLoai = Object.entries(LSD.loaiSuKien).filter(([m]) => tatCa.some(s => s.loai === m));
    return [h("div", { class: "bo-loc" }, W.chonMot("Loại sự kiện", [["", "Tất cả"], ...coLoai], "", m => { loc.loai = m; ve(); }), nutTT), dem, ds];
  }

  // ---- Trang bài: mỗi lần một cảnh
  W.trang.bai = function (maBai, so) {
    const b = W.bai[maBai];
    if (!b) return null;
    const i = Math.min(b.canh.length, Math.max(1, parseInt(so, 10) || 1)) - 1, c = b.canh[i], ch = W.changCua(b.id);
    const sau = b.canh[i + 1], soCau = LSD.cauHoi.filter(q => q.bai === b.id).length;
    if (!ch.ngoai && luu.d.ganNhat !== c.id) { luu.d.ganNhat = c.id; luu.ghi(); }
    const chip = h("nav", { class: "chip-canh", "aria-label": "Các cảnh trong bài" }, b.canh.map((x, k) =>
      h("a", { href: "#/bai/" + b.id + "/" + (k + 1), "aria-current": k === i ? "step" : null, class: luu.d.canhXem[x.id] ? "da-xem" : null, "aria-label": "Cảnh " + (k + 1) + ": " + x.ten + (luu.d.canhXem[x.id] ? ", đã xem" : ""), title: x.ten }, k + 1)));
    const nutHoc = h("button", { type: "button", class: "nut", onclick: () => {
      if (luu.d.daHoc[b.id]) delete luu.d.daHoc[b.id]; else luu.d.daHoc[b.id] = 1;
      luu.ghi(); datHoc();
    } });
    function datHoc() { const x = !!luu.d.daHoc[b.id]; nutHoc.setAttribute("aria-pressed", String(x)); nutHoc.textContent = x ? "✓ Đã học bài này" : "Đánh dấu đã học bài này"; }
    datHoc();

    return { ten: c.ten, than: h("article", { class: "bai" },
      h("p", { class: "duong-dan" }, h("a", { href: W.linkChang(ch) }, tenChang(ch)), ch.ngoai ? " / " + c.ten : " / Bài " + b.id + ". " + b.ten),
      chip,
      h("header", { class: "dau-canh" },
        h("p", { class: "moc-lon" }, c.moc),
        h("h1", { tabindex: "-1" }, c.ten, c.trongTam && [" ", W.trongTam()], c.capNhat && [" ", h("span", { class: "cap-nhat" }, "Cập nhật 2026")])),
      W.sanKhau(c.id, {
        tiep: sau ? { chu: "Cảnh tiếp: " + sau.ten, link: "#/bai/" + b.id + "/" + (i + 2) } : { chu: "Làm " + soCau + " câu hỏi bài này", link: "#/luyen/bai/" + b.id },
        xong: () => { if (!luu.d.canhXem[c.id]) { luu.d.canhXem[c.id] = 1; luu.ghi(); chip.children[i].classList.add("da-xem"); } }
      }),
      h("section", { class: "can-nho" }, h("h2", {}, "Cần nhớ"), h("p", {}, c.lop1)),
      h("div", { class: "lop-sau" },
        W.moThem("Đọc đầy đủ", () => [
          h("p", {}, c.lop2),
          c.thuatNgu && h("dl", { class: "thuat-ngu" }, h("p", { class: "nhan-nho" }, "AI giải thích từ khó"), c.thuatNgu.map(t => [h("dt", {}, t.tu), h("dd", {}, t.nghia)])),
          c.ghiChu && h("p", { class: "ghi" }, c.ghiChu)]),
        W.moThem("Nguồn", () => W.nguon(c.nguon))),
      !sau && b.chuaDu && h("p", { class: "ghi" }, b.chuaDu),
      h("div", { class: "cuoi-bai" }, nutHoc, h("a", { class: "nut", href: "#/luyen/bai/" + b.id }, "Câu hỏi bài này (" + soCau + ")"))
    ) };
  };
})();
