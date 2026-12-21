// Phần B: tra cứu, bảng so sánh, hội nghị và văn kiện, sơ đồ kèm chi tiết sự kiện.
(function () {
  const { h, thay } = W, G = "#/kien-thuc/";
  const TAB = [[G + "so-sanh", "So sánh"], [G + "van-kien", "Văn kiện"], [G + "so-do", "Sơ đồ"]];

  // ---- Tìm kiếm
  let kho;
  function lapKho() {
    const k = [], them = (loai, ten, moc, y, link, phu) => k.push({ loai, ten, moc, y, link, tim: W.boDau([ten, moc, y, phu || ""].join(" ")), timTen: W.boDau(ten + " " + moc) });
    LSD.suKien.forEach(s => them("Sự kiện", s.ten, s.moc, s.moTa, W.linkChang(W.changCua(s.bai)) + "/thoi-gian/" + s.id, s.ghiChu));
    LSD.bangTra.forEach(b => them(b.loai === "hoi-nghi" ? "Hội nghị" : "Văn kiện", b.ten, b.moc, b.y, G + "van-kien/" + b.id, b.nguoi));
    LSD.soSanh.forEach(s => s.hang.forEach(r => them("So sánh", r.tieuChi, s.cot[0].ten + " và " + s.cot[1].ten, r.chot, G + "so-sanh/" + s.id + "/" + r.id, r.a.ngan + " " + r.b.ngan)));
    LSD.soDo.forEach(s => { const c = chuoiCua(s); them("Sơ đồ", s.ten, s.moc, s.y, G + "so-do/" + s.id, c.o.flatMap(o => o.y).join(" ")); });
    LSD.deNham.forEach(d => them("Dễ nhầm", d.ten, "", d.cach, "#/on-tap/de-nham/" + d.id, [d.a, d.b, d.c].filter(Boolean).map(x => x.ten + " " + x.y).join(" ")));
    Object.values(W.canh).forEach(x => them("Bài " + x.bai.id, x.canh.ten, x.canh.moc, x.canh.lop1, x.link, x.canh.lop2));
    return k;
  }
  function tim(chu) {
    kho = kho || lapKho();
    const tu = W.boDau(chu).split(/\s+/).filter(Boolean);
    const mau = (t, tron) => new RegExp("(^|[^a-z0-9])" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + (tron ? "(?![a-z0-9])" : ""));
    const loc = dk => kho.filter(x => dk.every(r => r.test(x.tim))).map(x => [x, dk.filter(r => r.test(x.timTen)).length]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
    // Tìm đúng cả cụm trước. Không có thì tìm từng từ, rồi tới từ đang gõ dở.
    for (const dk of [[mau(tu.join(" "), true)], tu.map(t => mau(t, true)), tu.map(t => mau(t, false))]) { const r = loc(dk); if (r.length) return r; }
    return [];
  }

  // Chia một danh sách theo chặng. Chỉ hiện tên chặng khi có từ hai chặng trở lên.
  function theoChang(ds, ve) {
    const nhom = LSD.chang.map(ch => [ch, ds.filter(x => ch.bai.includes(x.bai))]).filter(x => x[1].length);
    return nhom.map(([ch, x]) => h("section", {}, nhom.length > 1 && h("h2", { class: "ten-nhom" }, ch.nhan + ". " + ch.ten), ve(x)));
  }
  // Một mục thì mở thẳng. Từ hai mục trở lên thì hiện danh sách, bấm vào mới mở.
  function danhSach(muc, ds, ma, veMuc, dong) {
    const x = ds.find(d => d.id === ma) || (ds.length === 1 ? ds[0] : null);
    if (x) return [ds.length > 1 && h("p", { class: "ve-ds" }, h("a", { href: G + muc }, "Về danh sách")), veMuc(x)];
    return theoChang(ds, nhom => h("ul", { class: "muc-luc" }, nhom.map(d => { const [ten, moc, phu] = dong(d); return h("li", {}, h("a", { href: G + muc + "/" + d.id },
      h("span", { class: "nhan-nho" }, moc), h("strong", {}, ten), h("span", {}, phu))); })));
  }

  // ---- So sánh
  function soSanh(ma, hangMo) {
    return danhSach("so-sanh", LSD.soSanh, ma, s => bangSoSanh(s, hangMo), s => [s.ten, s.cot.map(c => c.moc).join(" và "), s.hang.length + " tiêu chí, " + s.hang.filter(r => !r.giong).length + " điểm khác"]);
  }
  function bangSoSanh(s, mo) {
    const [A, B] = s.cot;
    let cot = "a", chiKhac = false;
    const hang = s.hang.map(r => ({ r, e: h("section", { class: "ss-hang", id: r.id },
      h("h3", {}, r.tieuChi, h("span", { class: "gk " + (r.giong ? "giong" : "khac") }, r.giong ? "Giống" : "Khác")),
      h("div", { class: "ss-o ss-a" }, h("p", {}, r.a.ngan)), h("div", { class: "ss-o ss-b" }, h("p", {}, r.b.ngan)),
      W.moThem("Giải thích và nguồn", () => [
        h("p", {}, h("b", {}, "Chốt lại: "), r.chot),
        h("div", { class: "hai-ben" }, [["a", A], ["b", B]].map(([m, c]) => h("div", {}, h("h4", {}, c.ten), h("p", {}, r[m].them), W.nguon(r[m].nguon))))], { mo: r.id === mo })) }));
    const bang = h("div", {}, h("div", { class: "ss-dau", "aria-hidden": "true" }, h("span"), h("strong", {}, A.ten, h("small", {}, A.moc)), h("strong", {}, B.ten, h("small", {}, B.moc))), hang.map(x => x.e));
    const ve = () => { bang.className = "ss xem-" + cot; hang.forEach(x => x.e.hidden = chiKhac && x.r.giong); };
    ve();
    const khac = h("button", { type: "button", class: "nut nho", "aria-pressed": "false", onclick: () => { chiKhac = !chiKhac; khac.setAttribute("aria-pressed", String(chiKhac)); ve(); } }, "Chỉ xem điểm khác");
    return [
      h("h2", {}, s.ten),
      h("p", { class: "meo" }, h("b", {}, "Mẹo phân biệt. "), s.meo, " ", h("span", { class: "nhan-nho" }, "(" + s.nhanMeo + ")")),
      h("div", { class: "bo-loc" }, khac),
      h("div", { class: "ss-tab" }, W.chonMot("Cột đang xem", [["a", A.ngan + ", " + A.moc.toLowerCase()], ["b", B.ngan + ", " + B.moc.toLowerCase()]], "a", m => { cot = m; ve(); })),
      bang,
      h("p", { class: "ghi" }, "Tiêu chí so sánh lấy từ: " + s.nguonTieuChi.map(W.nguonChu).join("; ") + ".")];
  }

  // ---- Hội nghị, văn kiện: danh sách gọn, bấm vào từng dòng để xem
  function vanKien(mo) {
    const ds = h("div", {});
    const ve = loai => thay(ds, theoChang(LSD.bangTra.filter(b => !loai || b.loai === loai), nhom => h("div", { class: "ds-mo" }, nhom.map(b => h("article", { id: b.id },
      W.moThem([h("span", { class: "truc-moc" }, b.moc), h("span", { class: "dong-ten" }, b.ten)], () => [
        h("p", { class: "nhan-nho" }, b.nguoi, " ", W.capNhat(b.nguon)), h("p", {}, b.y), W.nguon(b.nguon),
        h("p", {}, h("a", { href: W.canh[b.canh].link }, "Xem cảnh: " + W.canh[b.canh].canh.ten))], { mo: b.id === mo }))))));
    ve("");
    return [h("div", { class: "bo-loc" }, W.chonMot("Loại", [["", "Tất cả"], ["hoi-nghi", "Hội nghị"], ["van-kien", "Văn kiện"]], "", ve)), ds];
  }

  // ---- Sơ đồ, kèm nút mở chi tiết cả sự kiện từ nguyên nhân tới ý nghĩa
  const chuoiCua = s => LSD.chuoi.find(c => c.id === s.chuoi);
  const soDo = ma => danhSach("so-do", LSD.soDo, ma, veSoDo, s => [s.ten, s.moc, s.y]);
  function veSoDo(s) {
    const c = chuoiCua(s);
    const chiTiet = h("section", { class: "chi-tiet", hidden: true, tabindex: "-1", "aria-label": "Chi tiết sự kiện" },
      h("ol", { class: "chuoi" }, c.o.map(o => h("li", {}, h("h3", {}, o.ten), h("ul", {}, o.y.map(y => h("li", {}, y))), W.moThem("Nguồn", () => W.nguon(o.nguon))))));
    const nut = h("button", { type: "button", class: "nut chinh", "aria-expanded": "false", onclick: () => {
      const mo = chiTiet.hidden; chiTiet.hidden = !mo; nut.setAttribute("aria-expanded", String(mo));
      nut.textContent = mo ? "Ẩn chi tiết sự kiện" : "Xem chi tiết sự kiện";
      if (mo) chiTiet.focus({ preventScroll: true });
    } }, "Xem chi tiết sự kiện");
    return [h("h2", { class: "goc" }, s.ten), h("p", { class: "nhan-nho" }, s.moc),
      h("div", { class: "hang-nut" }, nut), chiTiet,
      h("div", { class: "so-do" }, h("ul", {}, s.nhanh.map(n => h("li", {},
        W.moThem(n.ten, () => [h("ul", { class: "la" }, n.la.map(x => h("li", {}, x))), h("a", { href: W.canh[n.canh].link }, "Xem cảnh: " + W.canh[n.canh].canh.ten)])))))];
  }

  W.trang["kien-thuc"] = function (muc, ma, hang) {
    const M = { "so-sanh": soSanh, "van-kien": vanKien, "so-do": soDo };
    muc = Object.hasOwn(M, muc || "") ? muc : "so-sanh";
    const than = h("div", {}, M[muc](ma, hang));
    const tab = W.tab("Các mục kiến thức", TAB, G + muc), kq = h("div", { class: "kq-tim", hidden: true });
    const o = h("input", { type: "search", id: "o-tim", placeholder: "Ví dụ: 1930, Trần Phú, Chánh cương", autocomplete: "off", oninput: () => {
      const chu = o.value.trim(), co = chu.length > 1;
      than.hidden = tab.hidden = co; kq.hidden = !co;
      if (!co) return;
      const ds = tim(chu);
      thay(kq, h("p", { class: "dem", role: "status" }, ds.length ? ds.length + " kết quả" : "Không tìm thấy. Thử từ ngắn hơn, hoặc gõ năm."),
        h("ul", { class: "muc-luc" }, ds.map(x => h("li", {}, h("a", { href: x.link }, h("span", { class: "nhan-nho" }, x.loai + (x.moc ? ", " + x.moc : "")), h("strong", {}, x.ten), h("span", {}, x.y))))));
    } });
    return { ten: "Kiến thức", cuon: muc === "so-sanh" ? hang : muc === "van-kien" ? ma : null, than: [
      h("h1", { tabindex: "-1" }, "Tra cứu kiến thức"),
      h("div", { class: "tim" }, h("label", { for: "o-tim" }, "Tìm theo năm, tên người, văn kiện. Gõ không dấu cũng được."), o),
      tab, kq, than] };
  };
})();
