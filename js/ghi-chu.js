// Bảng ghi chú: gõ chữ như Word, tự lưu trong trình duyệt. Không gửi đi đâu.
// Lưu ở ngăn riêng "lsd-ghi-chu", không đụng tới tiến độ và bài làm ở "lsd-v1".
(function () {
  const { h } = W, KHOA = "lsd-ghi-chu", VANG = "rgb(255, 229, 138)", RONG = 400, HEP_NHAT = 300;
  const G = W.ghiChu = { khiDoi: null };

  // ---- Lọc định dạng: chỉ giữ chữ, xuống dòng, in đậm, tô vàng, tiêu đề nhỏ, danh sách.
  // Dựng lại từng phần tử từ đầu nên mã lạ trong đoạn dán hoặc file sao lưu không lọt vào trang.
  const BO = new Set("style script title meta link template noscript svg math iframe object embed head select textarea input button video audio canvas img".split(" "));
  const KHOI = new Set("p div h1 h2 h3 h4 h5 h6 blockquote section article header footer main aside nav figure figcaption pre address table thead tbody tfoot tr dl dt dd form fieldset hr".split(" "));
  const laKhoi = n => /^(DIV|H3|UL|OL)$/.test(n.nodeName), laDs = n => /^(UL|OL)$/.test(n.nodeName), rong = n => !/[^ \t\r\n\f]/.test(n.textContent) && !(n.querySelector && (n.nodeName === "BR" || n.querySelector("br")));
  function lamSach(goc) {
    const tl = document.implementation.createHTMLDocument(""), tao = t => tl.createElement(t), kieu = new WeakMap();
    function chu(ra, s, k) {
      const ma = (k.b ? "b" : "") + (k.v ? "v" : ""), cuoi = ra.lastChild;
      if (cuoi && kieu.has(cuoi) && kieu.get(cuoi).ma === ma) { kieu.get(cuoi).t.data += s; return; }
      const t = tl.createTextNode(s); let n = t;
      if (k.v) { const x = tao("span"); x.style.backgroundColor = VANG; x.append(n); n = x; }
      if (k.b) { const x = tao("b"); x.append(n); n = x; }
      kieu.set(n, { ma, t }); ra.append(n);
    }
    // Chữ lẻ nằm cạnh các đoạn thì gói thành một đoạn riêng
    function gom(ra) {
      if (![...ra.childNodes].some(laKhoi)) return;
      let d = null;
      for (const n of [...ra.childNodes]) {
        if (laKhoi(n)) { d = null; continue; }
        if (!d) { d = tao("div"); n.before(d); }
        d.append(n);
      }
      for (const n of [...ra.children]) if (n.nodeName === "DIV" && rong(n)) n.remove();
    }
    function di(n, ra, k) {
      for (const c of n.childNodes) {
        if (c.nodeType === 3) { const s = c.data.replace(/[ \t\r\n\f]+/g, " "); if (s) chu(ra, s, k); continue; }
        if (c.nodeType !== 1) continue;
        const the = c.localName, st = c.style || {}, dam = st.fontWeight, nen = st.backgroundColor;
        if (BO.has(the)) continue;
        const k2 = { b: dam ? /^bold/.test(dam) || +dam >= 600 : the === "b" || the === "strong" || k.b, v: nen ? nen === VANG : the === "mark" || k.v };
        if (the === "br") ra.append(tao("br"));
        else if (the === "ul" || the === "ol") {
          const x = tao(the); di(c, x, k2);
          for (const m of [...x.childNodes]) if (m.nodeName !== "LI" && !laDs(m)) { if (rong(m)) m.remove(); else { const l = tao("li"); m.before(l); l.append(m); } }
          if (x.firstChild) ra.append(x);
        }
        else if (the === "li") mucDs(c, ra, k2);
        else if (KHOI.has(the)) {
          const word = /mso-list:\s*l\d/i.test(c.getAttribute("style") || ""), dau = word && c.querySelector('[style*="mso-list:Ignore" i], [style*="mso-list: Ignore" i]');
          if (dau && !/^\s*[\p{L}\d]+[.)]/u.test(dau.textContent)) { dau.remove(); mucDs(c, ra, k2); continue; } // gạch đầu dòng của Word
          const td = /^h[1-6]$/.test(the), x = tao(td ? "h3" : "div");
          di(c, x, td ? { b: false, v: k2.v } : k2);
          if (rong(x)) continue;
          if ([...x.childNodes].some(laKhoi)) { gom(x); ra.append(...x.childNodes); } else ra.append(x);
        }
        else { di(c, ra, k2); if (the === "td" || the === "th") chu(ra, " ", k); }
      }
    }
    function mucDs(c, ra, k) {
      const x = tao("li"); di(c, x, k);
      for (const m of [...x.children]) if (m.nodeName === "DIV" || m.nodeName === "H3") {
        if (m.previousSibling && !rong(m.previousSibling) && !laDs(m.previousSibling)) m.before(tao("br"));
        m.replaceWith(...m.childNodes);
      }
      if (laDs(ra)) { ra.append(x); return; }
      let cuoi = ra.lastChild;
      while (cuoi && cuoi.nodeName !== "UL" && rong(cuoi)) cuoi = cuoi.previousSibling; // bỏ qua khoảng trắng giữa hai mục
      if (cuoi && cuoi.nodeName === "UL") cuoi.append(x); else { const u = tao("ul"); u.append(x); ra.append(u); }
    }
    const ra = tao("div"); di(goc, ra, { b: false, v: false }); gom(ra);
    return ra.innerHTML;
  }
  const phanTich = html => new DOMParser().parseFromString(html, "text/html").body;
  function chuThuan(html) {
    const g = phanTich(html);
    g.querySelectorAll("br").forEach(b => b.replaceWith("\n"));
    g.querySelectorAll("div, h3, li").forEach(b => b.append("\n"));
    return g.textContent.replace(/\u00a0/g, " ");
  }

  // ---- Lưu
  let kho = { v: 1, mo: null, rong: RONG, ds: [] }, duoc = true;
  function locFile(f) {
    if (!f || typeof f !== "object" || !/^[\w-]{1,40}$/.test(f.id) || typeof f.html !== "string") return null;
    return { id: String(f.id), ten: String(f.ten || "").slice(0, 120), html: f.html, luc: Number.isFinite(f.luc) ? f.luc : 0 };
  }
  function doc() {
    if (!duoc) return; // lần ghi trước bị lỗi: bản trong bộ nhớ mới hơn bản đã lưu
    try {
      const x = JSON.parse(localStorage.getItem(KHOA));
      if (x && x.v === 1 && Array.isArray(x.ds)) kho = { v: 1, mo: x.mo, rong: Number.isFinite(x.rong) ? x.rong : RONG, ds: x.ds.map(locFile).filter(Boolean) };
      else if (!x) kho.ds = [];
    } catch (e) { if (!(e instanceof SyntaxError)) duoc = false; }
  }
  function ghi() { try { localStorage.setItem(KHOA, JSON.stringify(kho)); duoc = true; } catch (e) { duoc = false; } }
  const tim = id => kho.ds.find(f => f.id === id);
  const xep = () => kho.ds.slice().sort((a, b) => b.luc - a.luc);
  const fileMoi = () => ({ id: "g" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), ten: "", html: "", luc: 0 });
  const baoDoi = () => { if (G.khiDoi) G.khiDoi(); };
  G.ten = f => f.ten || chuThuan(f.html).split("\n").map(s => s.trim()).find(Boolean)?.slice(0, 60) || "Ghi chú chưa có tên";
  G.chu = f => chuThuan(f.html);
  G.ds = () => { doc(); return xep(); };
  G.xuat = () => { luuNgay(); doc(); return kho.ds; };
  // Ghi chú trong file sao lưu. Thêm vào, không xóa cái đang có; trùng mã thì giữ bản sửa sau.
  G.docFile = function (s) { try { const x = JSON.parse(s).ghiChu; return Array.isArray(x) ? x.map(locFile).filter(Boolean).map(f => Object.assign(f, { html: lamSach(phanTich(f.html)) })) : []; } catch (e) { return []; } };
  G.gop = function (ds) {
    luuNgay(); doc();
    for (const f of ds) { const cu = tim(f.id); if (!cu) kho.ds.push(f); else if (f.luc > cu.luc) Object.assign(cu, f); }
    ghi(); if (dang) nap(tim(dang.id) || dang); baoDoi();
  };

  // ---- Bảng
  let dang = null, hen = 0, dangMo = false;
  const goc = document.documentElement, nho = () => innerWidth < 900;
  const oTen = h("input", { type: "text", class: "gc-ten", maxlength: "120", placeholder: "Đặt tên ghi chú", "aria-label": "Tên ghi chú", autocomplete: "off", oninput: () => sua(), onkeydown: e => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); vung.focus(); } } });
  const vung = h("div", { class: "gc-vung", contenteditable: "true", role: "textbox", "aria-multiline": "true", "aria-label": "Nội dung ghi chú", "data-goi-y": "Gõ ghi chú ở đây…", spellcheck: "false" });
  const tt = h("span", { class: "gc-tt", role: "status" });
  const lenh = (ten, gt) => document.execCommand(ten, false, gt);
  const hoi = (ham, ten) => { try { return document[ham](ten); } catch (e) { return ""; } };
  const mauNen = () => [hoi("queryCommandValue", "backColor"), hoi("queryCommandValue", "hiliteColor")].includes(VANG);
  const CC = [
    ["Đậm", "In đậm (Ctrl+B)", h("b", {}, "B"), () => lenh("bold"), () => hoi("queryCommandState", "bold") && !laTieuDe()],
    ["Tô vàng", "Tô vàng", h("span", { class: "gc-to" }, "ab"), () => { const co = mauNen(); lenh("styleWithCSS", true); lenh("hiliteColor", co ? "transparent" : VANG); lenh("styleWithCSS", false); }, mauNen],
    ["Tiêu đề", "Tiêu đề nhỏ", h("b", { class: "gc-td" }, "T"), () => lenh("formatBlock", laTieuDe() ? "div" : "h3"), () => laTieuDe()],
    ["Gạch đầu dòng", "Gạch đầu dòng", W.bieuTuong("M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"), () => lenh("insertUnorderedList"), () => hoi("queryCommandState", "insertUnorderedList")]
  ];
  const laTieuDe = () => String(hoi("queryCommandValue", "formatBlock")).toLowerCase() === "h3";
  const nutCC = CC.map(([ten, goi, hinh, lam]) => h("button", { type: "button", "aria-label": ten, title: goi, "aria-pressed": "false",
    onmousedown: e => e.preventDefault(), onclick: () => { vung.focus({ preventScroll: true }); lam(); sua(); trangThaiNut(); } }, hinh));
  const trangThaiNut = () => CC.forEach((c, i) => nutCC[i].setAttribute("aria-pressed", String(!!c[4]())));
  const vach = h("div", { class: "gc-vach", role: "separator", "aria-orientation": "vertical", "aria-label": "Kéo để chỉnh độ rộng bảng ghi chú", tabindex: "0" });
  const bang = h("aside", { class: "gc-bang", id: "bang-ghi-chu", "aria-label": "Bảng ghi chú", hidden: true }, vach,
    h("div", { class: "gc-dau" }, oTen,
      h("button", { type: "button", class: "nut nho", onclick: () => G.taoMoi() }, "Tạo mới"),
      h("button", { type: "button", class: "gc-dong", "aria-label": "Đóng ghi chú", title: "Đóng", onclick: () => dong() }, W.bieuTuong("M6 6l12 12M18 6L6 18"))),
    h("div", { class: "gc-cc", role: "toolbar", "aria-label": "Định dạng chữ" }, nutCC),
    vung,
    h("div", { class: "gc-duoi" }, tt, h("a", { href: "#/on-tap/ghi-chu", onclick: e => { if (nho()) { e.preventDefault(); dong(true); location.replace("#/on-tap/ghi-chu"); } } }, "Ghi chú của tôi")));
  document.body.append(bang);
  G.nut = h("button", { type: "button", class: "gc-nut", title: "Ghi chú", "aria-expanded": "false", "aria-controls": "bang-ghi-chu", onclick: () => dangMo ? dong() : G.mo() },
    W.bieuTuong("M12 4H5v16h14v-7M17.500 3.500l3 3L12 15l-4 1 1-4z"), h("span", {}, "Ghi chú"));

  const veTrong = () => vung.classList.toggle("trong", !vung.textContent && !vung.querySelector("li, h3") && vung.children.length < 2);
  function nap(f) {
    clearTimeout(hen); hen = 0;
    dang = Object.assign({}, f);
    oTen.value = f.ten;
    vung.innerHTML = lamSach(phanTich(f.html));
    tt.textContent = f.luc ? "Đã lưu" : "";
    veTrong();
  }
  function sua() { veTrong(); tt.textContent = "Đang lưu…"; clearTimeout(hen); hen = setTimeout(luuNgay, 400); }
  function luuNgay() {
    if (!hen) return;
    clearTimeout(hen); hen = 0;
    const ten = oTen.value.trim(), html = lamSach(vung);
    doc();
    const cu = tim(dang.id);
    if (!cu && !ten && !chuThuan(html).trim()) { tt.textContent = ""; return; } // file trống thì chưa cần lưu
    if (!cu || cu.ten !== ten || cu.html !== html) {
      Object.assign(dang, { ten, html, luc: Date.now() });
      if (cu) Object.assign(cu, dang); else kho.ds.push(Object.assign({}, dang));
      kho.mo = dang.id; ghi(); baoDoi();
    }
    tt.textContent = duoc ? "Đã lưu" : "Chưa lưu được, đóng trang sẽ mất";
  }

  function dat() {
    const n = nho(), rongMo = Math.round(Math.min(Math.max(kho.rong, HEP_NHAT), Math.max(HEP_NHAT, innerWidth / 2))), con = innerWidth - rongMo;
    goc.style.setProperty("--gc", rongMo + "px");
    goc.classList.toggle("gc-mo", dangMo && !n);
    goc.classList.toggle("gc-day", dangMo && n);
    goc.classList.toggle("gc-vua", dangMo && !n && con < 960);
    goc.classList.toggle("gc-hep", dangMo && !n && con < 760);
    document.querySelectorAll("body > header, body > main, body > footer").forEach(e => { e.inert = dangMo && n; });
    vach.setAttribute("aria-valuenow", rongMo); vach.setAttribute("aria-valuemin", HEP_NHAT); vach.setAttribute("aria-valuemax", Math.max(HEP_NHAT, Math.round(innerWidth / 2)));
    // Điện thoại: bàn phím hiện lên thì bảng co lại theo phần còn thấy được
    const vv = window.visualViewport, co = dangMo && n && vv;
    bang.style.top = co ? vv.offsetTop + "px" : ""; bang.style.height = co ? vv.height + "px" : "";
  }
  G.mo = function (id) {
    luuNgay(); doc();
    const f = tim(id) || (dang && !id && (tim(dang.id) || dang)) || tim(kho.mo) || xep()[0] || fileMoi();
    if (!dangMo || !dang || dang.id !== f.id) nap(f);
    if (f.luc && kho.mo !== f.id) { kho.mo = f.id; ghi(); }
    if (!dangMo) {
      dangMo = true; bang.hidden = false; G.nut.setAttribute("aria-expanded", "true"); dat();
      if (nho()) try { history.pushState({ ghiChu: 1 }, ""); } catch (e) { /* không có thì phím lùi hoạt động như thường */ }
    }
    if (!nho() || !f.luc) {
      vung.focus({ preventScroll: true });
      const s = getSelection(); s.selectAllChildren(vung); s.collapseToEnd();
    } else bang.querySelector(".gc-dong").focus();
  };
  G.taoMoi = function () {
    if (!dangMo) G.mo();
    luuNgay();
    if (tim(dang.id)) nap(fileMoi());
    vung.focus({ preventScroll: true });
  };
  G.doiTen = function (id) { G.mo(id); oTen.focus(); oTen.select(); };
  G.xoa = function (id) {
    if (dang && dang.id === id) { clearTimeout(hen); hen = 0; } else luuNgay();
    doc(); kho.ds = kho.ds.filter(f => f.id !== id); if (kho.mo === id) kho.mo = null; ghi();
    if (dang && dang.id === id) nap(xep()[0] || fileMoi());
    baoDoi();
  };
  function dong(boQuaLui) {
    if (!dangMo) return;
    luuNgay(); dangMo = false; bang.hidden = true; G.nut.setAttribute("aria-expanded", "false"); dat();
    if (!boQuaLui) { if (history.state && history.state.ghiChu) history.back(); G.nut.focus({ preventScroll: true }); }
  }
  // Trên điện thoại, phím lùi của máy đóng bảng chứ không rời trang đang học
  addEventListener("popstate", () => { if (dangMo && nho() && !(history.state && history.state.ghiChu)) { dong(true); } });

  // ---- Gõ, dán, kéo thả
  vung.addEventListener("input", sua);
  vung.addEventListener("focus", () => { lenh("defaultParagraphSeparator", "div"); lenh("styleWithCSS", false); });
  vung.addEventListener("beforeinput", e => { if (/^format(Italic|Underline|StrikeThrough|FontColor|FontName)$/.test(e.inputType)) e.preventDefault(); });
  document.addEventListener("selectionchange", () => { if (dangMo && document.activeElement === vung) trangThaiNut(); });
  function chen(dt) {
    const html = dt.getData("text/html"), sach = html && lamSach(phanTich(html)), chu = dt.getData("text/plain");
    if (sach) lenh("insertHTML", sach); else if (chu) lenh("insertText", chu); else W.bao("Ghi chú chỉ nhận chữ.");
    sua();
  }
  vung.addEventListener("paste", e => { e.preventDefault(); chen(e.clipboardData); });
  let tuTrong = false;
  vung.addEventListener("dragstart", () => { tuTrong = true; });
  addEventListener("dragend", () => { tuTrong = false; });
  vung.addEventListener("drop", e => {
    if (tuTrong) return;
    e.preventDefault(); vung.focus({ preventScroll: true });
    const r = document.caretRangeFromPoint && document.caretRangeFromPoint(e.clientX, e.clientY);
    if (r) { const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
    chen(e.dataTransfer);
  });
  bang.addEventListener("keydown", e => { if (e.key === "Escape" && !e.isComposing) dong(); });

  // ---- Kéo vạch chỉnh độ rộng
  const datRong = r => { kho.rong = Math.round(Math.min(Math.max(r, HEP_NHAT), innerWidth / 2)); dat(); };
  const nhoRong = () => { const r = kho.rong; doc(); kho.rong = r; ghi(); };
  vach.addEventListener("pointerdown", e => { e.preventDefault(); vach.setPointerCapture(e.pointerId); goc.classList.add("gc-keo"); });
  vach.addEventListener("pointermove", e => { if (vach.hasPointerCapture(e.pointerId)) datRong(goc.clientWidth - e.clientX); });
  vach.addEventListener("lostpointercapture", () => { goc.classList.remove("gc-keo"); nhoRong(); });
  vach.addEventListener("dblclick", () => { datRong(RONG); nhoRong(); });
  vach.addEventListener("keydown", e => { const d = { ArrowLeft: 20, ArrowRight: -20 }[e.key]; if (d) { e.preventDefault(); datRong(bang.offsetWidth + d); nhoRong(); } });
  addEventListener("resize", dat);
  if (window.visualViewport) for (const t of ["resize", "scroll"]) visualViewport.addEventListener(t, () => { if (dangMo) dat(); });

  // Rời trang thì lưu ngay phần vừa gõ
  addEventListener("pagehide", luuNgay);
  document.addEventListener("visibilitychange", () => { if (document.hidden) luuNgay(); });
  // Mở hai tab cùng lúc: lấy bản mới nhất, trừ khi tab này đang gõ dở
  addEventListener("storage", e => {
    if (e.key !== KHOA && e.key !== null) return;
    doc();
    if (dang && !hen) { const m = tim(dang.id); if (m ? m.luc !== dang.luc : dang.luc) nap(m || xep()[0] || fileMoi()); }
    baoDoi();
  });
  doc();
})();
