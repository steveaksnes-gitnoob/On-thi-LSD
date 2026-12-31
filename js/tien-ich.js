// Các hàm dùng chung cho mọi phần.
(function () {
  const W = window.W = { trang: {}, donDep: [] };
  const SVG = new Set(["svg", "path", "line", "polygon", "g", "rect", "circle"]);

  // Tạo phần tử. Chữ luôn được chèn dạng văn bản, không chèn mã HTML.
  W.h = function (the, tt, ...con) {
    const e = SVG.has(the) ? document.createElementNS("http://www.w3.org/2000/svg", the) : document.createElement(the);
    for (const [k, v] of Object.entries(tt || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (k === "style") Object.assign(e.style, v);
      else e.setAttribute(k, v === true ? "" : v);
    }
    W.them(e, con);
    return e;
  };
  W.them = function (e, con) {
    for (const c of con.flat(Infinity)) if (c !== null && c !== undefined && c !== false) e.append(c.nodeType ? c : String(c));
    return e;
  };
  W.thay = function (e, ...con) { e.replaceChildren(); return W.them(e, con); };

  W.boDau = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().replace(/[–—]/g, "-");

  W.tron = function (a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  W.chuCai = i => "ABCDEFGH"[i];
  W.phutGiay = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  W.ngay = t => new Date(t).toLocaleString("vi-VN", { day: "numeric", month: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" });

  // Tra nhanh theo mã
  W.bai = Object.fromEntries(LSD.baiHoc.map(b => [b.id, b]));
  W.canh = {};
  LSD.baiHoc.forEach(b => b.canh.forEach((c, i) => { W.canh[c.id] = { canh: c, bai: b, so: i + 1, link: "#/bai/" + b.id + "/" + (i + 1) }; }));
  // Phần nhập môn không có cảnh: mở thẳng con số tương ứng
  LSD.nhapMon.forEach(x => x.bo.forEach(b => { if (b.canh) Object.assign(W.canh[b.canh], { link: "#/nhap-mon/" + x.so, chuLink: "Xem lại phần nhập môn: " + b.ten }); }));
  W.changCua = bai => LSD.chang.find(ch => ch.bai.includes(+bai));
  W.baiCua = ch => ch.bai.map(b => W.bai[b]).filter(Boolean);
  W.linkChang = ch => ch.ngoai ? "#/nhap-mon" : "#/chang/" + ch.id;
  // Học xong bài này thì đi đâu: bài kế trong chặng, hết chặng thì sang chặng sau, hết chặng cuối thì null.
  // Mở bài ở cảnh chưa xem đầu tiên, giống khi bấm từ danh sách bài.
  W.linkBai = b => "#/bai/" + b.id + "/" + (Math.max(0, b.canh.findIndex(c => !W.luu.d.canhXem[c.id])) + 1);
  W.sauBai = bai => {
    const ch = W.changCua(bai), ds = W.baiCua(ch), b = ds[ds.findIndex(x => x.id === +bai) + 1];
    return b ? { chu: "Bài tiếp: " + b.ten, link: W.linkBai(b) } : W.sauChang(ch);
  };
  W.sauChang = ch => { const s = LSD.chang.slice(LSD.chang.indexOf(ch) + 1).find(c => W.baiCua(c).length); return s ? { chu: "Sang " + s.nhan + ": " + s.ten, link: W.linkChang(s) } : null; };
  W.ngoaiHanhTrinh = bai => W.changCua(bai).ngoai === true;
  W.cau = Object.fromEntries(LSD.cauHoi.map(q => [q.id, q]));

  // Nguồn
  W.nguonChu = function (n) {
    const g = LSD.nguon[n.t], p = [];
    p.push(n.t === "sach" ? "Sách 2025" : g.ten);
    if (n.lan) p.push("lần " + n.lan + (n.bo ? ", phần " + n.bo : ""));
    if (n.de) p.push("bài số " + n.de);
    if (n.cau) p.push("câu " + n.cau + (n.cungY ? " (hỏi cùng ý)" : ""));
    if (n.m) p.push("mục " + (LSD.mucSach[n.m] || n.m));
    if (n.p) {
      const day = a => a.length > 2 && a.at(-1) - a[0] === a.length - 1 ? a[0] + " đến " + a.at(-1) : a.join(", ");
      p.push(g.lechTrangIn !== undefined ? "trang in " + day(n.p.map(x => x + g.lechTrangIn)) + " (trang PDF " + day(n.p) + ")" : "trang " + day(n.p));
    }
    return p.join(", ");
  };
  W.nguon = ds => W.h("ul", { class: "nguon" }, ds.map(n => W.h("li", {},
    n.q && W.h("blockquote", {}, "“" + n.q + "”", n.cua && W.h("cite", {}, n.cua)),
    W.h("span", { class: "nguon-ten" }, W.nguonChu(n)))));

  // Nút mở thêm. noi(): trả về nội dung, chỉ dựng khi mở lần đầu.
  W.moThem = function (ten, noi, o = {}) {
    let dung = false;
    const hop = W.h("div", { class: "mo-hop", hidden: true });
    const nut = W.h("button", { type: "button", class: "nut-mo", "aria-expanded": "false", onclick: () => dat(hop.hidden) }, ten);
    function dat(mo) {
      if (mo && !dung) { W.them(hop, [noi()]); dung = true; }
      hop.hidden = !mo;
      nut.setAttribute("aria-expanded", String(mo));
    }
    if (o.mo) dat(true);
    return W.h("div", { class: "mo-them" }, nut, hop);
  };

  W.tab = (ten, ds, dang) => W.h("nav", { class: "tab", "aria-label": ten }, ds.map(([link, chu]) =>
    W.h("a", { href: link, "aria-current": link === dang ? "page" : null }, chu)));

  // Nhóm nút chọn một
  W.chonMot = function (ten, ds, dang, khiChon) {
    const nut = ds.map(([ma, chu]) => W.h("button", { type: "button", "aria-pressed": String(ma === dang), onclick: () => {
      nut.forEach((n, i) => n.setAttribute("aria-pressed", String(ds[i][0] === ma)));
      khiChon(ma);
    } }, chu));
    return W.h("div", { class: "chon-mot", role: "group", "aria-label": ten }, nut);
  };

  // Nhãn cho mục chỉ lấy từ bản cập nhật 2026
  W.capNhat = nguon => nguon.length && nguon.every(n => n.t === "gt2026") && W.h("span", { class: "cap-nhat" }, "Cập nhật 2026");
  W.trongTam = chu => W.h("span", { class: "trong-tam" }, chu || "Trọng tâm");

  let hen;
  W.bao = function (chu) {
    const e = document.getElementById("bao-nhanh");
    e.textContent = chu; e.classList.add("hien");
    clearTimeout(hen); hen = setTimeout(() => e.classList.remove("hien"), 3500);
  };

  // Hộp hỏi lại. Trả về true nếu bấm đồng ý.
  W.hoi = function (tieuDe, noiDung, dongY, thoi) {
    return new Promise(xong => {
      const tra = co => { if (d.open) d.close(); d.remove(); xong(co); };
      const d = W.h("dialog", { class: "hoi", "aria-labelledby": "hoi-td" },
        W.h("h2", { id: "hoi-td" }, tieuDe), W.h("p", {}, noiDung),
        W.h("div", { class: "hang-nut" },
          W.h("button", { type: "button", class: "nut", onclick: () => tra(false) }, thoi || "Quay lại"),
          W.h("button", { type: "button", class: "nut chinh", onclick: () => tra(true) }, dongY)));
      d.addEventListener("close", () => tra(false)); // phím Esc, hoặc chuyển trang
      document.body.append(d);
      d.showModal();
    });
  };

  // Linh vật "giác ngộ": nền xanh đậm, tia sáng lóe sau đầu, mắt lim dim, lè lưỡi. Vẽ giả 3D bằng chuyển màu.
  // W.linhVat() là mèo vẽ lại theo ý meme (không dùng ảnh gốc), W.linhVat("rua") là bản rùa cũ.
  let soLinhVat = 0;
  W.linhVat = function (loai) {
    const u = "lv" + (++soLinhVat), url = t => `url(#${u}${t})`;
    const [bx, by] = loai !== "rua" ? [20, 50] : [22, 42], goc = `style="transform-origin:${bx}px ${by}px"`, f = n => n.toFixed(1);
    const tia = [...Array(20)].map((_, i) => {
      const g = i * 18 * Math.PI / 180, r1 = 4, r2 = i % 2 ? 11 : 18;
      return `<line x1="${f(bx + r1 * Math.cos(g))}" y1="${f(by + r1 * Math.sin(g))}" x2="${f(bx + r2 * Math.cos(g))}" y2="${f(by + r2 * Math.sin(g))}"/>`;
    }).join("");
    const mat = (x) => `<ellipse cx="${x}" cy="44" rx="4.4" ry="3.4" fill="#fff"/><circle cx="${x}" cy="45.4" r="2" fill="#12305C"/><circle cx="${x + .7}" cy="44.8" r=".6" fill="#fff"/><path d="M${x - 4.7} 44.4A4.7 3.7 0 0 1 ${x + 4.7} 44.4z" fill="#EBDDC8"/><path d="M${x - 4.7} 44.4q4.7 1.3 9.4 0" stroke="#3A2A20" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
    const mieng = `<path d="M30 52q4-2 8 0q-.6 5.5-4 5.5T30 52z" fill="#5A1A24"/>
      <path d="M31.2 54.5q2.8-1.2 5.6 0l-.4 8.5q-2.4 3.6-4.8 0z" fill="${url("l")}"/><path d="M34 55.5v6" stroke="#C23A5A" stroke-width=".8" stroke-linecap="round"/>`;
    const nen = `<defs>
      <radialGradient id="${u}n" cx="40%" cy="40%" r="70%"><stop offset="0" stop-color="#21508F"/><stop offset="1" stop-color="#0A1D3D"/></radialGradient>
      <radialGradient id="${u}s" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <linearGradient id="${u}b" x1="0" x2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <radialGradient id="${u}d" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#F1E6D6"/><stop offset="1" stop-color="#C9B49A"/></radialGradient>
      <radialGradient id="${u}m" cx="35%" cy="25%" r="85%"><stop offset="0" stop-color="#FDBA74"/><stop offset=".45" stop-color="#F97316"/><stop offset=".8" stop-color="#C2410C"/><stop offset="1" stop-color="#7C2D12"/></radialGradient>
      <linearGradient id="${u}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF9DB0"/><stop offset="1" stop-color="#E24A6C"/></linearGradient>
      <clipPath id="${u}c"><circle cx="50" cy="50" r="48"/></clipPath></defs>
      <circle cx="50" cy="50" r="48" fill="${url("n")}"/>
      <g clip-path="${url("c")}"><path d="M${bx} ${by - 1.4}L100 ${by - .4}v.8L${bx} ${by + 1.4}z" fill="${url("b")}"/>
      <g class="lv-tia" ${goc} stroke="#fff" stroke-width="1.1" stroke-linecap="round" opacity=".9">${tia}</g>
      <circle class="lv-sang" ${goc} cx="${bx}" cy="${by}" r="9" fill="${url("s")}"/>
      `;
    const rua = `<ellipse cx="57" cy="78" rx="30" ry="4" fill="#000" opacity=".35"/><g transform="translate(10 6) scale(.82)">
      <rect x="70" y="74" width="12" height="13" rx="5" fill="${url("d")}"/>
      <path d="M26 82C26 55 42 44 61 44s32 12 32 38z" fill="${url("m")}"/>
      <path d="M52 52h17l6 12-6 12H52l-6-12zM52 52l-4-5M69 52l5-5M46 64H35M75 64h14M52 76l-3 5M69 76l3 5" stroke="#7C2D12" stroke-width="1.4" fill="none" opacity=".45" stroke-linejoin="round"/>
      <ellipse cx="50" cy="53" rx="11" ry="4.5" fill="#fff" opacity=".3" transform="rotate(-18 50 53)"/>
      <rect x="23" y="79" width="72" height="7" rx="3.5" fill="#7C2D12"/>
      <path d="M22 60q4 16 16 22h12q-8-10-8-24z" fill="${url("d")}"/>
      <rect x="30" y="78" width="13" height="10" rx="5" fill="${url("d")}"/>
      <ellipse cx="34" cy="45" rx="19.5" ry="15.5" fill="${url("d")}"/>
      <ellipse cx="28" cy="36" rx="7" ry="3.5" fill="#fff" opacity=".8" transform="rotate(-20 28 36)"/>
      ${mat(27)}${mat(41)}
      <ellipse cx="21.5" cy="50.5" rx="3.2" ry="2" fill="#F59AB0" opacity=".55"/><ellipse cx="46.5" cy="50.5" rx="3.2" ry="2" fill="#F59AB0" opacity=".55"/>
      <circle cx="32.5" cy="48.5" r=".8" fill="#5A3A2A"/><circle cx="35.5" cy="48.5" r=".8" fill="#5A3A2A"/>
      ${mieng}</g>`;
    const meo = `<g transform="translate(48 53) scale(1.22) translate(-34 -43)">
      <path d="M0 100q2-30 34-34q32 2 34 34z" fill="${url("d")}"/>
      <path d="M50 71q14 6 18 29H55q0-16-8-24z" fill="#3B3B44" opacity=".85"/>
      <path d="M16 38L19 13 32 26z" fill="${url("d")}"/><path d="M20 32l1.5-12 6.5 7z" fill="#F7A9B8"/>
      <path d="M52 38L49 13 36 26z" fill="#2E2E37" stroke="#9AA6BF" stroke-width=".5"/><path d="M48 32l-1.5-12-6.5 7z" fill="#6B5D63"/>
      <path d="M34 24c-12 0-19 8-20 16-4 3-5 9-2 13 4 6 12 9 22 9s18-3 22-9c3-4 2-10-2-13-1-8-8-16-20-16z" fill="${url("d")}"/>
      <ellipse cx="27" cy="31" rx="7" ry="3.2" fill="#fff" opacity=".85" transform="rotate(-15 27 31)"/>
      ${mat(27)}${mat(41)}
      <ellipse cx="20" cy="51" rx="3.4" ry="2" fill="#F59AB0" opacity=".5"/><ellipse cx="48" cy="51" rx="3.4" ry="2" fill="#F59AB0" opacity=".5"/>
      <path d="M32 47.5h4l-2 2.4z" fill="#F08AA0"/>
      <path d="M16 49l-9-2M16 52l-9 1M52 49l9-2M52 52l9 1" stroke="#9AA6BF" stroke-width=".7" stroke-linecap="round"/>
      ${mieng}</g>`;
    const t = document.createElement("template");
    t.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true" class="linh-vat">${nen}${loai !== "rua" ? meo : rua}</g></svg>`;
    return t.content.firstChild;
  };

  W.bieuTuong = d => W.h("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", class: "bt" }, W.h("path", { d }));
})();
