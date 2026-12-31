// Phần A: danh sách chặng, trang riêng của từng chặng (bài học, dòng thời gian), trang bài.
(function () {
  const { h, thay, luu } = W;
  const soXem = ds => ds.filter(c => luu.d.canhXem[c.id]).length;
  const canhCua = ch => W.baiCua(ch).flatMap(b => b.canh);
  const tenChang = ch => ch.nhan + ". " + ch.ten;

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

  // Ô linh vật: rà chuột thì mèo vểnh tai, bấm thì mèo ngơ ra, lóe sáng rồi mới mở trang.
  // Bấm lần nữa, dùng phím mở thẻ mới, hoặc máy chọn giảm chuyển động thì mở ngay.
  function oMeo() {
    let cho = 0;
    const o = h("a", { class: "o-linh-vat", href: "#/nhap-mon" }, W.meo3D(), h("span", {}, "Học môn này để làm gì?"));
    raMeo(o);
    o.addEventListener("click", e => {
      if (cho || e.ctrlKey || e.metaKey || e.shiftKey || !W.meo3D.ngo()) return;
      e.preventDefault();
      cho = setTimeout(() => { if (o.isConnected) location.hash = "#/nhap-mon"; }, 1300);
    });
    return o;
  }
  function raMeo(o) {
    for (const [ten, x] of [["pointerenter", true], ["focus", true], ["pointerleave", false], ["blur", false]]) o.addEventListener(ten, () => W.meo3D.ra(x));
  }

  // ---- Danh sách các chặng
  W.trang["hanh-trinh"] = function () {
    const tiep = hocTiep();
    return { ten: "Hành trình", than: [
      h("section", { class: "mo-dau" },
        oMeo(),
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

  // ---- Nhập môn: đếm ngược 5-4-3-2-1. Phần tự chọn, mở từ ô linh vật, không tính vào hành trình
  W.trang["nhap-mon"] = function (so, ma) {
    const ch = LSD.chang.find(c => c.ngoai), bai = ch.bai[0], soCau = LSD.cauHoi.filter(q => q.bai === bai).length;
    const meo = h("button", { type: "button", class: "nut-meo", "aria-label": "Chọc con mèo" }, W.meo3D());
    raMeo(meo);
    meo.addEventListener("click", () => W.meo3D.ngo());
    const loi = h("p", { class: "meo-noi" }), hop = h("section", { class: "dem-hop", "aria-live": "polite" });
    const nut = LSD.nhapMon.map(x => h("button", { type: "button", onclick: () => chon(x, null, true) }, h("b", {}, x.so), h("span", {}, x.nhan)));

    // bam: người học bấm (mèo phản ứng, đổi địa chỉ); lúc mở trang thì chỉ hiện nội dung
    function chon(x, maBo, bam) {
      const i = LSD.nhapMon.indexOf(x), bo = x.bo.find(b => b.id === maBo) || x.bo[0], sau = LSD.nhapMon[i + 1];
      nut.forEach((n, k) => n.setAttribute("aria-pressed", String(k === i)));
      loi.textContent = x.meo;
      W.thay(hop,
        x.bo.length > 1 && W.chonMot("Các bộ " + x.so, x.bo.map(b => [b.id, b.nut]), bo.id, m => chon(x, m, true)),
        h("h2", { tabindex: "-1" }, bo.ten),
        bo.dan && h("p", { class: "nhan-nho" }, bo.dan),
        h(bo.kieu === "long" ? "div" : "ol", { class: "dem-ds " + (bo.kieu || "") }, bo.y.map(([ten, y], k) =>
          h(bo.kieu === "long" ? "div" : "li", { style: { animationDelay: k * 90 + "ms" } }, h("strong", {}, ten), h("span", {}, y)))),
        bo.nho && h("p", { class: "dem-nho" }, bo.nho),
        bo.sang && h("p", {}, h("button", { type: "button", class: "nut-chu", onclick: () => nhay(bo.sang[0], bo.sang[1]) }, bo.sang[2])),
        h("div", { class: "lop-sau" },
          W.moThem("Đọc đầy đủ", () => { const c = bo.them ? null : W.canh[bo.canh].canh; return [h("p", {}, c ? c.lop2 : bo.them), c && c.ghiChu && h("p", { class: "ghi" }, c.ghiChu)]; }),
          W.moThem("Nguồn", () => W.nguon(bo.nguon || W.canh[bo.canh].canh.nguon))),
        h("div", { class: "hang-nut" }, sau ? h("button", { type: "button", class: "nut chinh", onclick: () => nhay(sau.so) }, "Đếm tiếp: " + sau.so + " " + sau.nhan)
          : h("a", { class: "nut chinh", href: "#/luyen/bai/" + bai }, "Làm " + soCau + " câu hỏi phần này")));
      if (!bam) return;
      if (sau) W.meo3D.loe(); else W.meo3D.ngo();
      // Đổi địa chỉ để gửi link đúng số, không tải lại trang
      try { history.replaceState(null, "", "#/nhap-mon/" + x.so + (bo === x.bo[0] ? "" : "/" + bo.id)); } catch (e) { /* mở từ file: bỏ qua */ }
    }
    // Đi bằng nút trong nội dung: đưa mắt về lại hàng số
    function nhay(so, maBo) {
      chon(LSD.nhapMon.find(x => x.so === so), maBo, true);
      const t = hop.querySelector("h2"); t.focus({ preventScroll: true });
      if (nut[0].getBoundingClientRect().top < 0) nut[0].scrollIntoView({ block: "start" });
    }
    chon(LSD.nhapMon.find(x => String(x.so) === so) || LSD.nhapMon[0], ma, false);

    return { ten: ch.ten, than: [
      h("p", { class: "duong-dan" }, h("a", { href: "#/hanh-trinh" }, "Hành trình"), " / Thông tin chung"),
      h("div", { class: "dem-nguoc" },
        h("header", { class: "dau-nhap-mon" }, meo, h("div", {}, h("h1", { tabindex: "-1" }, ch.ten), loi)),
        h("div", { class: "dem-than" },
          h("div", { class: "dem-so", role: "group", "aria-label": "Đếm ngược từ 5 về 1" }, nut), hop)),
      h("p", { class: "ghi" }, "Phần này để nắm nhanh thông tin chung về môn học. Bỏ qua vẫn học các chặng bình thường. ",
        h("a", { href: "#/luyen/bai/" + bai }, "Câu hỏi phần này (" + soCau + ")"))
    ] };
  };

  // ---- Trang riêng của một chặng
  W.trang.chang = function (ma, muc, mo) {
    const ch = LSD.chang.find(c => String(c.id) === ma);
    if (!ch || ch.ngoai || !W.baiCua(ch).length) return null;
    const goc = W.linkChang(ch), tg = muc === "thoi-gian", sau = W.sauChang(ch), het = canhCua(ch).every(c => luu.d.canhXem[c.id]);
    return { ten: (tg ? "Dòng thời gian, " : "") + ch.nhan, cuon: tg && mo, than: [
      h("p", { class: "duong-dan" }, h("a", { href: "#/hanh-trinh" }, "Hành trình"), " / " + ch.nhan),
      h("p", { class: "moc-lon" }, ch.moc),
      h("h1", { tabindex: "-1" }, ch.ten),
      W.tab("Cách xem", [[goc, "Bài học"], [goc + "/thoi-gian", "Dòng thời gian"]], tg ? goc + "/thoi-gian" : goc),
      tg ? thoiGian(ch, mo) : dsBai(ch),
      sau && h("p", { class: "sang-chang" }, h("a", { class: "nut" + (het ? " chinh" : ""), href: sau.link }, sau.chu))] };
  };

  function dsBai(ch) {
    const thieu = ch.bai.filter(b => !W.bai[b]).length;
    return [h("ol", { class: "duong" }, W.baiCua(ch).map(b => {
      const x = soXem(b.canh), hoc = luu.d.daHoc[b.id];
      return h("li", { class: hoc ? "da-hoc" : null },
        h("a", { href: W.linkBai(b) },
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
    if (W.ngoaiHanhTrinh(b.id)) return W.trang["nhap-mon"](...W.canh[(b.canh[so - 1] || b.canh[0]).id].link.split("/").slice(2)); // link cũ của phần nhập môn
    const i = Math.min(b.canh.length, Math.max(1, parseInt(so, 10) || 1)) - 1, c = b.canh[i], ch = W.changCua(b.id);
    const sau = b.canh[i + 1], soCau = LSD.cauHoi.filter(q => q.bai === b.id).length;
    const lam = { chu: "Làm " + soCau + " câu hỏi bài này", link: "#/luyen/bai/" + b.id }, noi = sau ? null : W.sauBai(b.id);
    if (luu.d.ganNhat !== c.id) { luu.d.ganNhat = c.id; luu.ghi(); }
    const chip = h("nav", { class: "chip-canh", "aria-label": "Các cảnh trong bài" }, b.canh.map((x, k) =>
      h("a", { href: "#/bai/" + b.id + "/" + (k + 1), "aria-current": k === i ? "step" : null, class: luu.d.canhXem[x.id] ? "da-xem" : null, "aria-label": "Cảnh " + (k + 1) + ": " + x.ten + (luu.d.canhXem[x.id] ? ", đã xem" : ""), title: x.ten }, k + 1)));
    const nutHoc = h("button", { type: "button", class: "nut", onclick: () => {
      if (luu.d.daHoc[b.id]) delete luu.d.daHoc[b.id]; else luu.d.daHoc[b.id] = 1;
      luu.ghi(); datHoc();
    } });
    function datHoc() { const x = !!luu.d.daHoc[b.id]; nutHoc.setAttribute("aria-pressed", String(x)); nutHoc.textContent = x ? "✓ Đã học bài này" : "Đánh dấu đã học bài này"; }
    datHoc();

    return { ten: c.ten, than: h("article", { class: "bai" },
      h("p", { class: "duong-dan" }, h("a", { href: W.linkChang(ch) }, tenChang(ch)), " / Bài " + b.id + ". " + b.ten),
      chip,
      h("header", { class: "dau-canh" },
        h("p", { class: "moc-lon" }, c.moc),
        h("h1", { tabindex: "-1" }, c.ten, c.trongTam && [" ", W.trongTam()], c.capNhat && [" ", h("span", { class: "cap-nhat" }, "Cập nhật 2026")])),
      W.sanKhau(c.id, {
        tiep: sau ? { chu: "Cảnh tiếp: " + sau.ten, link: "#/bai/" + b.id + "/" + (i + 2) } : noi || lam,
        phu: noi && lam, // cuối bài: mời làm câu hỏi, bên cạnh nút sang bài hoặc sang chặng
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
      h("div", { class: "cuoi-bai" }, nutHoc, h("a", { class: "nut", href: "#/luyen/bai/" + b.id }, "Câu hỏi bài này (" + soCau + ")"),
        noi && h("a", { class: "nut", href: noi.link }, noi.chu))
    ) };
  };
})();
