// Lưu tiến độ trong trình duyệt của người dùng. Không gửi đi đâu.
(function () {
  const KHOA = "lsd-v1";
  const trong = () => ({ v: 1, daHoc: {}, canhXem: {}, ganNhat: null, loi: {}, lan: [], thi: null });
  const L = window.W.luu = { duoc: true, d: trong() };

  const laObj = x => x && typeof x === "object" && !Array.isArray(x);
  const so = x => typeof x === "number" && isFinite(x);

  // Chỉ nhận những gì đúng dạng, bỏ mã lạ. Dùng khi mở trang và khi nhập file.
  function loc(x) {
    if (!laObj(x) || x.v !== 1) return null;
    const r = trong();
    for (const k in x.daHoc || {}) if (W.bai[k]) r.daHoc[k] = 1;
    for (const k in x.canhXem || {}) if (W.canh[k]) r.canhXem[k] = 1;
    if (typeof x.ganNhat === "string" && W.canh[x.ganNhat]) r.ganNhat = x.ganNhat;
    for (const [k, v] of Object.entries(laObj(x.loi) ? x.loi : {})) if (W.cau[k] && laObj(v) && so(v.lan)) r.loi[k] = { lan: v.lan, dung: so(v.dung) ? v.dung : 0, luc: so(v.luc) ? v.luc : 0 };
    const bai = b => {
      if (!laObj(b) || !Array.isArray(b.ds)) return null;
      const ds = b.ds.filter(q => W.cau[q]), thuTu = {}, chon = {};
      if (!ds.length) return null;
      for (const q of ds) {
        const n = W.cau[q].lc.length, t = laObj(b.thuTu) && b.thuTu[q];
        thuTu[q] = Array.isArray(t) && t.length === n && new Set(t).size === n && t.every(i => Number.isInteger(i) && i >= 0 && i < n) ? t : W.cau[q].lc.map((_, i) => i);
        const c = laObj(b.chon) ? b.chon[q] : undefined;
        if (Number.isInteger(c) && c >= 0 && c < n) chon[q] = c;
      }
      return { ds, thuTu, chon };
    };
    for (const b of Array.isArray(x.lan) ? x.lan : []) {
      const k = bai(b);
      if (k && so(b.luc)) r.lan.push(Object.assign(k, { id: String(b.id), kieu: b.kieu === "thi" ? "thi" : "luyen", ten: String(b.ten || "").slice(0, 80), luc: b.luc, giay: so(b.giay) ? b.giay : 0 }));
    }
    const t = bai(x.thi);
    if (t && so(x.thi.batDau) && so(x.thi.hetHan)) r.thi = Object.assign(t, { batDau: x.thi.batDau, hetHan: x.thi.hetHan, i: Number.isInteger(x.thi.i) && x.thi.i >= 0 && x.thi.i < t.ds.length ? x.thi.i : 0, co: Array.isArray(x.thi.co) ? x.thi.co.filter(q => t.ds.includes(q)) : [] });
    return r;
  }

  L.doc = function () {
    try {
      localStorage.setItem(KHOA + "-thu", "1"); localStorage.removeItem(KHOA + "-thu");
      const s = localStorage.getItem(KHOA);
      if (s) L.d = loc(JSON.parse(s)) || trong();
    } catch (e) { if (!(e instanceof SyntaxError)) L.duoc = false; }
    hienBao();
  };
  function hienBao() { document.getElementById("thong-bao-luu").hidden = L.duoc; }
  L.ghi = function () {
    try { localStorage.setItem(KHOA, JSON.stringify(L.d)); L.duoc = true; } catch (e) { L.duoc = false; }
    hienBao();
  };

  // Sổ câu sai: sai thì vào sổ, đúng hai lần liên tiếp thì ra.
  L.ketQuaCau = function (id, dung) {
    const c = L.d.loi[id];
    if (!dung) L.d.loi[id] = { lan: (c ? c.lan : 0) + 1, dung: 0, luc: Date.now() };
    else if (c && ++c.dung >= 2) delete L.d.loi[id];
  };
  L.themLan = function (b) {
    b.id = String(Date.now());
    L.d.lan.unshift(b);
    L.d.lan.length = Math.min(L.d.lan.length, 40);
    L.ghi();
    return b.id;
  };

  L.xuat = function () {
    const a = W.h("a", { href: URL.createObjectURL(new Blob([JSON.stringify(Object.assign({}, L.d, { ghiChu: W.ghiChu.xuat() }), null, 1)], { type: "application/json" })), download: "sao-luu-lich-su-dang-" + new Date().toISOString().slice(0, 10) + ".json" });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  };
  L.kiemFile = function (chu) { try { return loc(JSON.parse(chu)); } catch (e) { return null; } };
  L.thayHet = function (moi) { L.d = moi || trong(); L.ghi(); };

  L.doc();
  // Mở hai tab cùng lúc: tab này lấy bản mới nhất.
  addEventListener("storage", e => { if (e.key === KHOA) { L.doc(); } });
})();
