// Phần C: luyện theo bài, thi thử, xem lại bài làm.
(function () {
  const { h, thay, luu } = W;
  const GIAY = 75, DE = { cau: 40, phut: 50 };
  // Câu chưa có căn cứ (không có nhanDapAn) thì không đưa vào phần chấm điểm.
  const kho = LSD.cauHoi.filter(q => q.nhanDapAn);
  const UU_TIEN = ["lop", "decuong", "giaotrinh", "ai"];

  const thuTuLc = q => q.giuThuTu ? q.lc.map((_, i) => i) : W.tron(q.lc.map((_, i) => i));
  function lapBai(ds) { const t = {}; ds.forEach(q => t[q] = thuTuLc(W.cau[q])); return { ds, thuTu: t, chon: {} }; }

  // Khoảng 72% câu lấy từ trắc nghiệm trên lớp, còn lại theo thứ tự ưu tiên của nguồn.
  function chonDe(n) {
    const lop = W.tron(kho.filter(q => q.nhan.includes("lop"))), hang = q => Math.min(...q.nhan.map(x => UU_TIEN.indexOf(x)));
    const khac = W.tron(kho.filter(q => !q.nhan.includes("lop"))).sort((a, b) => hang(a) - hang(b));
    const a = Math.max(Math.min(Math.round(n * 0.72), lop.length), n - khac.length);
    return W.tron([...lop.slice(0, a), ...khac.slice(0, n - a)]).map(q => q.id);
  }

  const nhanCau = q => h("p", { class: "nhan-cau" }, q.nhan.map(n => h("span", {}, LSD.nhan[n])));
  const deBai = (q, so) => [nhanCau(q), h("h2", { class: "cau", tabindex: "-1" }, so && h("span", {}, so), q.cau)];

  // chon: vị trí gốc của lựa chọn; roi: đã chấm
  function luaChon(q, thuTu, chon, roi, khiChon) {
    return h("div", { class: "ds-lc", role: "group", "aria-label": "Các lựa chọn" }, thuTu.map((g, k) => {
      const loai = roi ? (g === q.dung ? "dung" : g === chon ? "sai" : "kia") : g === chon ? "dang" : "";
      return h("button", { type: "button", class: "lc " + loai, disabled: roi, "aria-pressed": roi ? null : String(g === chon), onclick: () => khiChon(g) },
        h("b", { class: "lc-ma" }, W.chuCai(k)), h("span", { class: "lc-chu" }, q.lc[g]),
        loai === "dung" && h("strong", { class: "dau-dung" }, "✓ Đúng"), loai === "sai" && h("strong", { class: "dau-sai" }, "✕ Sai"));
    }));
  }
  function giaiThich(q, thuTu) {
    const c = W.canh[q.canh];
    return h("section", { class: "giai" },
      h("h3", {}, "Đáp án đúng: " + W.chuCai(thuTu.indexOf(q.dung))),
      h("p", {}, q.viSao),
      h("h3", {}, "Vì sao các đáp án khác sai"),
      h("ul", { class: "ds-sai" }, thuTu.map((g, k) => g !== q.dung && h("li", {}, h("b", {}, W.chuCai(k)), h("span", {}, q.sai[g])))),
      q.ghiChu && h("p", { class: "ghi" }, q.ghiChu),
      h("p", { class: "nhan-nho" }, LSD.nhan[q.nhanDapAn] + ". Câu hỏi lấy từ: " + q.goc.map(W.nguonChu).join("; ") + "."),
      W.moThem("Nguồn", () => W.nguon(q.nguon)),
      h("p", {}, h("a", { href: c.link }, c.chuLink || "Xem lại cảnh: " + c.canh.ten)));
  }

  const soCau = bai => kho.filter(q => q.bai === bai).length;

  // Mục lục tích chọn: chặng, trong chặng là các bài. Nhớ lựa chọn tới khi tải lại trang.
  const daTich = new Set();
  function mucLuc(coSan) {
    const tatCa = coSan.flatMap(x => x[1].map(b => b.id)), veLai = [];
    const nut = h("button", { type: "button", class: "nut xanh", onclick: () => { location.hash = "#/luyen/bai/" + tatCa.filter(b => daTich.has(b)).join("-"); } });
    const het = h("button", { type: "button", class: "nut nho", onclick: () => { const du = tatCa.every(b => daTich.has(b)); tatCa.forEach(b => du ? daTich.delete(b) : daTich.add(b)); ve(); } });
    const o = (id, chu, so, doi) => { const i = h("input", { type: "checkbox", id, onchange: () => { doi(i.checked); ve(); } }); return [i, h("label", { for: id }, i, h("span", {}, chu), h("small", {}, so + " câu"))]; };
    const thanh = h("div", { class: "thanh-nut" }, nut);
    const cay = h("ul", { class: "cay" }, coSan.map(([ch, bai]) => {
      const ma = bai.map(b => b.id), tong = ma.reduce((s, b) => s + soCau(b), 0);
      const [i, nhan] = o("chang-" + ch.id, ch.nhan + ". " + ch.ten, tong, c => ma.forEach(b => c ? daTich.add(b) : daTich.delete(b)));
      veLai.push(() => { const n = ma.filter(b => daTich.has(b)).length; i.checked = n === ma.length; i.indeterminate = n > 0 && n < ma.length; });
      const con = h("ul", { id: "con-" + ch.id, hidden: coSan.length > 1 && !ma.some(b => daTich.has(b)) }, bai.map(b => {
        const [k, nhanBai] = o("bai-" + b.id, "Bài " + b.id + ". " + b.ten, soCau(b.id), c => c ? daTich.add(b.id) : daTich.delete(b.id));
        veLai.push(() => k.checked = daTich.has(b.id));
        return h("li", {}, nhanBai);
      }));
      const mo = h("button", { type: "button", class: "mo-cay", "aria-expanded": String(!con.hidden), "aria-controls": "con-" + ch.id, "aria-label": "Các bài trong " + ch.nhan, onclick: () => { con.hidden = !con.hidden; mo.setAttribute("aria-expanded", String(!con.hidden)); } });
      return h("li", {}, h("div", { class: "cay-chang" }, nhan, mo), con);
    }));
    function ve() {
      veLai.forEach(f => f());
      const n = tatCa.filter(b => daTich.has(b)).reduce((s, b) => s + soCau(b), 0);
      thanh.classList.toggle("dinh-duoi", n > 0); // chỉ bám đáy màn hình khi đã chọn bài
      nut.disabled = !n; nut.textContent = n ? "Luyện " + n + " câu đã chọn" : "Tích chọn bài để luyện";
      het.textContent = tatCa.every(b => daTich.has(b)) ? "Bỏ chọn hết" : "Chọn tất cả";
    }
    ve();
    return [h("div", { class: "dau-cay" }, h("p", {}, "Tích cả chặng hoặc từng bài. Chọn xong đáp án là có lời giải thích ngay."), het), cay, thanh];
  }

  // ---- Trang chính của phần luyện đề
  W.trang.luyen = function (kieu, ma) {
    if (kieu) return chayLuyen(kieu, ma);
    const max = Math.min(DE.cau, kho.length);
    const coSan = LSD.chang.map(ch => [ch, W.baiCua(ch).filter(b => soCau(b.id))]).filter(x => x[1].length);
    const oCau = h("input", { type: "number", id: "o-cau", min: 1, max, value: max, inputmode: "numeric", oninput: () => { const n = +oCau.value; if (n > 0) oPhut.value = phut(n); } });
    const phut = n => Math.ceil(Math.min(n, max) * GIAY / 60);
    const oPhut = h("input", { type: "number", id: "o-phut", min: 1, max: 180, value: phut(max), inputmode: "numeric" });
    const kep = (o, a, b, md) => { const n = Math.round(+o.value); return o.value === "" || !isFinite(n) ? md : Math.min(b, Math.max(a, n)); };
    const soLoi = Object.keys(luu.d.loi).length;
    const batDau = async () => {
      if (luu.d.thi && !await W.hoi("Bỏ bài thi đang làm?", "Bạn có một bài thi chưa nộp. Bắt đầu bài mới thì bài đó sẽ mất.", "Bỏ và làm bài mới")) return;
      const n = kep(oCau, 1, max, max), p = kep(oPhut, 1, 180, phut(n)), luc = Date.now();
      luu.d.thi = Object.assign(lapBai(chonDe(n)), { batDau: luc, hetHan: luc + p * 60000, i: 0, co: [] });
      luu.ghi(); location.hash = "#/thi";
    };
    const t = luu.d.thi;
    return { ten: "Luyện đề", than: [
      h("h1", { tabindex: "-1" }, "Luyện đề"),
      t && h("p", { class: "dang-thi" }, "Bạn có bài giả lập cuối kỳ chưa nộp. ", h("a", { href: "#/thi" }, "Làm tiếp")),
      h("div", { class: "noi-bat" },
        h("section", { class: "hop-cam" },
          h("h2", {}, "Giả lập cuối kỳ"),
          h("p", {}, max < DE.cau ? "Đề cuối kỳ có " + DE.cau + " câu, " + DE.phut + " phút. Hiện mới có " + max + " câu nên giờ được rút theo, vẫn 75 giây mỗi câu." : DE.cau + " câu, " + DE.phut + " phút, trộn từ mọi bài. Nộp bài mới biết kết quả."),
          h("button", { type: "button", class: "nut " + (t ? "" : "chinh"), onclick: batDau }, "Bắt đầu làm bài"),
          W.moThem("Đổi số câu, số phút", () => h("div", { class: "cai-dat" },
            h("label", { for: "o-cau" }, "Số câu (tối đa " + max + ")", oCau), h("label", { for: "o-phut" }, "Số phút", oPhut)))),
        h("section", { class: "hop-xanh" },
          h("h2", {}, "Làm lại câu sai"),
          h("p", {}, soLoi ? "Bạn đang có " + soLoi + " câu sai cần làm lại." : "Chưa có câu sai nào. Câu bạn làm sai sẽ tự vào đây."),
          soLoi > 0 && h("a", { class: "nut xanh", href: "#/luyen/sai" }, "Làm lại " + soLoi + " câu"))),
      h("section", { class: "khoi" }, h("h2", {}, "Luyện theo nội dung"), mucLuc(coSan)),
      luu.d.lan.length > 0 && h("p", {}, h("a", { href: "#/on-tap/da-lam" }, "Xem lại " + luu.d.lan.length + " bài đã làm"))
    ] };
  };

  // ---- Luyện, xem đáp án ngay
  function chayLuyen(kieu, ma) {
    let ds, ten;
    if (kieu === "bai") {
      const bai = [...new Set(String(ma).split("-").map(Number))].filter(b => W.bai[b]);
      if (!bai.length) return null;
      ds = kho.filter(q => bai.includes(q.bai));
      const ch = LSD.chang.find(c => { const x = W.baiCua(c).map(b => b.id); return x.length === bai.length && x.every(b => bai.includes(b)); });
      ten = bai.length === 1 ? "Bài " + bai[0] + ". " + W.bai[bai[0]].ten : ch ? ch.nhan + ". " + ch.ten : "Bài " + bai.join(", ");
    }
    else if (kieu === "sai") { ds = kho.filter(q => luu.d.loi[q.id]); ten = "Làm lại câu sai"; }
    else if (kieu === "lai") { const l = luu.d.lan.find(x => x.id === ma); if (!l) return null; ds = l.ds.filter(q => l.chon[q] !== W.cau[q].dung).map(q => W.cau[q]); ten = "Câu sai của bài đã làm"; }
    else return null;
    if (!ds.length) return { ten, than: [h("h1", { tabindex: "-1" }, ten), h("p", {}, "Không còn câu nào ở đây."), h("a", { class: "nut", href: "#/luyen" }, "Về trang luyện đề")] };
    const b = lapBai(W.tron(ds).map(q => q.id)), bd = Date.now();
    let i = 0;
    const khung = h("div", {}), tien = h("div", { class: "tien-do" }, h("i")), chu = h("span", {});
    function ve(nhay) {
      const id = b.ds[i], q = W.cau[id], roi = b.chon[id] !== undefined, cuoi = i === b.ds.length - 1;
      chu.textContent = "Câu " + (i + 1) + "/" + b.ds.length;
      tien.firstChild.style.width = (i + (roi ? 1 : 0)) / b.ds.length * 100 + "%";
      thay(khung, deBai(q),
        luaChon(q, b.thuTu[id], b.chon[id], roi, g => { b.chon[id] = g; luu.ketQuaCau(id, g === q.dung); luu.ghi(); ve("giai"); }),
        roi && h("p", { class: "ket " + (b.chon[id] === q.dung ? "ok" : "ko"), role: "status", tabindex: "-1" }, b.chon[id] === q.dung ? "✓ Đúng rồi." : "✕ Sai. Câu này đã vào mục Câu sai."),
        roi && h("div", { class: "hang-nut" }, h("button", { type: "button", class: "nut chinh", onclick: () => { if (cuoi) xong(); else { i++; ve("cau"); } } }, cuoi ? "Xem kết quả" : "Câu tiếp")),
        roi && giaiThich(q, b.thuTu[id]));
      if (nhay === "giai") khung.querySelector(".ket").focus({ preventScroll: true });
      if (nhay === "cau") { khung.querySelector(".cau").focus({ preventScroll: true }); scrollTo(0, 0); }
    }
    function xong() { location.replace("#/ket-qua/" + luu.themLan(Object.assign(b, { kieu: "luyen", ten, luc: Date.now(), giay: (Date.now() - bd) / 1000 }))); }
    ve();
    return { ten: "Luyện: " + ten, than: h("div", { class: "lam-bai" },
      h("p", { class: "duong-dan" }, h("a", { href: "#/luyen" }, "Luyện đề"), " / " + ten),
      h("h1", { class: "an-chu", tabindex: "-1" }, "Luyện: " + ten),
      h("div", { class: "dau-bai" }, chu), tien, khung) };
  }

  // ---- Thi thử
  function nop() {
    const t = luu.d.thi; if (!t) return;
    t.ds.forEach(q => luu.ketQuaCau(q, t.chon[q] === W.cau[q].dung));
    luu.d.thi = null;
    location.replace("#/ket-qua/" + luu.themLan({ kieu: "thi", ten: "Giả lập cuối kỳ, " + t.ds.length + " câu", luc: Date.now(), giay: (Math.min(Date.now(), t.hetHan) - t.batDau) / 1000, ds: t.ds, thuTu: t.thuTu, chon: t.chon }));
  }
  W.trang.thi = function () {
    const t = luu.d.thi;
    if (!t) return { ten: "Giả lập cuối kỳ", than: [h("h1", { tabindex: "-1" }, "Giả lập cuối kỳ"), h("p", {}, "Chưa có bài nào đang làm."), h("a", { class: "nut chinh", href: "#/luyen" }, "Về trang luyện đề")] };
    const dong = h("span", { class: "dong-ho" }), khung = h("div", {}), o = h("div", { class: "o-cau" }), dem = h("p", { class: "nhan-nho" });
    function nhip() {
      const con = (t.hetHan - Date.now()) / 1000;
      dong.textContent = "Còn " + W.phutGiay(con);
      dong.classList.toggle("gap", con < 120);
      if (con <= 0) { clearInterval(nh); if (luu.d.thi) { W.bao("Hết giờ, bài đã được nộp."); nop(); } }
    }
    const den = k => { t.i = k; luu.ghi(); ve(true); };
    function ve(nhay) {
      const id = t.ds[t.i], q = W.cau[id], co = t.co.includes(id), cuoi = t.i === t.ds.length - 1;
      thay(khung, deBai(q, "Câu " + (t.i + 1) + ". "),
        luaChon(q, t.thuTu[id], t.chon[id], false, g => { t.chon[id] = g; luu.ghi(); const k = t.thuTu[id].indexOf(g); ve(); khung.querySelectorAll(".lc")[k].focus(); }),
        h("div", { class: "hang-nut" },
          h("button", { type: "button", class: "nut", disabled: t.i === 0, onclick: () => den(t.i - 1) }, "Câu trước"),
          h("button", { type: "button", class: "nut", "aria-pressed": String(co), onclick: () => { t.co = co ? t.co.filter(x => x !== id) : [...t.co, id]; luu.ghi(); ve(); } }, co ? "⚑ Đã đánh dấu" : "⚐ Đánh dấu"),
          !cuoi && h("button", { type: "button", class: "nut chinh", onclick: () => den(t.i + 1) }, "Câu sau")));
      thay(o, t.ds.map((x, k) => h("button", { type: "button", class: (t.chon[x] !== undefined ? "roi " : "") + (t.co.includes(x) ? "co" : ""), "aria-current": k === t.i ? "true" : null,
        "aria-label": "Câu " + (k + 1) + (t.chon[x] !== undefined ? ", đã chọn" : ", chưa chọn") + (t.co.includes(x) ? ", có đánh dấu" : ""), onclick: () => den(k) }, k + 1)));
      dem.textContent = "Đã chọn " + Object.keys(t.chon).length + "/" + t.ds.length + " câu" + (t.co.length ? ", đánh dấu " + t.co.length + " câu" : "");
      if (nhay) { khung.querySelector(".cau").focus({ preventScroll: true }); scrollTo(0, 0); }
    }
    const nh = setInterval(nhip, 500);
    W.donDep.push(() => clearInterval(nh));
    ve(); nhip();
    const hoiNop = async () => {
      const trong = t.ds.length - Object.keys(t.chon).length;
      if (await W.hoi("Nộp bài?", trong ? "Còn " + trong + " câu chưa chọn. Câu bỏ trống tính là sai." : "Bạn đã chọn đủ " + t.ds.length + " câu.", "Nộp bài", "Làm tiếp") && luu.d.thi) nop();
    };
    return { ten: "Giả lập cuối kỳ", than: h("div", { class: "lam-bai thi" },
      h("h1", { class: "an-chu", tabindex: "-1" }, "Giả lập cuối kỳ"),
      h("div", { class: "dau-bai dinh" }, dong, h("button", { type: "button", class: "nut nho", onclick: hoiNop }, "Nộp bài")),
      khung, h("section", { class: "bang-cau", "aria-label": "Danh sách câu" }, dem, o)) };
  };

  // ---- Kết quả và xem lại
  W.trang["ket-qua"] = function (id) {
    const l = luu.d.lan.find(x => x.id === id);
    if (!l) return { ten: "Kết quả", than: [h("h1", { tabindex: "-1" }, "Không tìm thấy bài làm này"), h("a", { class: "nut", href: "#/on-tap/da-lam" }, "Xem các bài đã làm")] };
    const dung = l.ds.filter(q => l.chon[q] === W.cau[q].dung), trong = l.ds.filter(q => l.chon[q] === undefined), sai = l.ds.filter(q => l.chon[q] !== undefined && l.chon[q] !== W.cau[q].dung);
    const ds = h("ol", { class: "xem-lai" });
    const ve = loc => thay(ds, (loc === "sai" ? sai : loc === "trong" ? trong : l.ds).map(id => {
      const q = W.cau[id], c = l.chon[id], kq = c === undefined ? "Bỏ trống" : c === q.dung ? "✓ Đúng" : "✕ Sai";
      return h("li", {}, h("p", { class: "ket-nho " + (c === q.dung ? "ok" : "ko") }, "Câu " + (l.ds.indexOf(id) + 1) + ": " + kq), deBai(q), luaChon(q, l.thuTu[id], c, true), W.moThem("Giải thích", () => giaiThich(q, l.thuTu[id])));
    }));
    ve("");
    const theoBai = LSD.baiHoc.map(b => [b, l.ds.filter(q => W.cau[q].bai === b.id)]).filter(x => x[1].length);
    // Luyện xong một bài hoặc một chặng: mời học tiếp. Đề trộn nhiều chặng và "Làm lại câu sai" thì không.
    const cungChang = l.kieu === "luyen" && l.ten !== "Làm lại câu sai" && new Set(theoBai.map(x => W.changCua(x[0].id))).size === 1;
    const noi = cungChang && W.sauBai(theoBai[theoBai.length - 1][0].id);
    return { ten: "Kết quả", than: [
      h("h1", { tabindex: "-1" }, l.ten),
      h("div", { class: "diem" }, h("strong", {}, dung.length + "/" + l.ds.length), h("p", {}, "câu đúng", h("small", {}, "Làm trong " + W.phutGiay(l.giay) + ", lúc " + W.ngay(l.luc)))),
      h("ul", { class: "theo-bai" }, theoBai.map(([b, q]) => { const d = q.filter(x => dung.includes(x)).length; return h("li", {}, h("a", { href: "#/bai/" + b.id + "/1" }, "Bài " + b.id + ". " + b.ten), h("span", {}, d + "/" + q.length + " đúng")); })),
      h("div", { class: "hang-nut" },
        dung.length < l.ds.length && h("a", { class: "nut chinh", href: "#/luyen/lai/" + l.id }, "Làm lại câu sai"),
        noi && h("a", { class: "nut" + (dung.length < l.ds.length ? "" : " chinh"), href: noi.link }, noi.chu),
        h("a", { class: "nut", href: "#/luyen" }, "Về trang luyện đề")),
      h("h2", {}, "Xem lại từng câu"),
      W.chonMot("Lọc câu", [["", "Tất cả " + l.ds.length], ["sai", "Sai " + sai.length], ["trong", "Bỏ trống " + trong.length]], "", ve),
      ds] };
  };
})();
