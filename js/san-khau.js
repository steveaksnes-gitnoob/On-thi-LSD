// Sân khấu: hình chạy theo từng bước bấm, xen câu đoán trước.
(function () {
  const { h, thay } = W;

  // o.tiep, o.phu: { chu, link } cho nút chính và nút phụ ở bước cuối. o.xong(): gọi khi tới bước cuối.
  W.sanKhau = function (id, o) {
    const d = LSD.canhDong[id], n = d.buoc.length, traLoi = {};
    let i = 0, daXong = false;

    const khung = h("div", { class: "khung", "aria-hidden": "true" });
    const svg = h("svg", { class: "day" });
    khung.append(svg);
    const vat = {}, day = {};
    for (const m in d.vat) {
      const chinh = h("b"), phu = h("span");
      vat[m] = { e: h("div", { class: "vat an" }, chinh, phu), chinh, phu };
      khung.append(vat[m].e);
    }
    for (const [m, tu, den, kieu] of d.day || []) {
      day[m] = { e: h("g", { class: "noi an" }, h("line"), h("polygon"), kieu === "hai" && h("polygon")), tu, den };
      svg.append(day[m].e);
    }

    const vach = h("div", { class: "vach", "aria-hidden": "true" }, d.buoc.map(() => h("i")));
    const loi = h("div", { class: "loi", "aria-live": "polite" });
    const lui = h("button", { type: "button", class: "nut", onclick: () => di(i - 1) }, "Lùi");
    const tiep = h("button", { type: "button", class: "nut chinh", onclick: () => di(i + 1) }, "Bước tiếp");
    const sang = o.tiep && h("a", { class: "nut chinh", href: o.tiep.link }, o.tiep.chu);
    const phu = o.phu && h("a", { class: "nut", href: o.phu.link }, o.phu.chu);
    const lai = h("button", { type: "button", class: "nut", onclick: () => { for (const k in traLoi) delete traLoi[k]; di(0); } }, "Xem lại");
    const dieuKhien = h("div", { class: "dieu-khien" + (phu ? " ba" : "") }, lui, lai, phu, tiep, sang);

    function trangThai() {
      const v = {}, hien = new Set();
      for (const m in d.vat) v[m] = Object.assign({}, d.vat[m]);
      for (let k = 0; k <= i; k++) {
        const b = d.buoc[k];
        if (b.hoi && traLoi[k] === undefined) continue;
        (b.hien || []).forEach(m => hien.add(m));
        (b.an || []).forEach(m => hien.delete(m));
        for (const m in b.doi || {}) Object.assign(v[m], b.doi[m]);
      }
      return { v, hien };
    }

    function veHinh() {
      const { v, hien } = trangThai();
      for (const m in vat) {
        const a = v[m], e = vat[m].e;
        vat[m].chinh.textContent = a.t;
        vat[m].phu.textContent = a.s || "";
        vat[m].phu.hidden = !a.s;
        e.className = "vat" + (a.mau ? " " + a.mau : "") + (hien.has(m) ? "" : " an");
        e.style.left = a.x + "%"; e.style.top = a.y + "%"; e.style.width = a.w + "%";
      }
      veDay(v, hien);
    }
    function veDay(v, hien) {
      const R = khung.clientWidth, C = khung.clientHeight;
      if (!R) return;
      svg.setAttribute("viewBox", "0 0 " + R + " " + C);
      for (const m in day) {
        const k = day[m], a = v[k.tu], b = v[k.den];
        k.e.setAttribute("class", "noi" + (hien.has(m) && hien.has(k.tu) && hien.has(k.den) ? "" : " an"));
        // Điểm trên mép hộp của vật ma, nhìn về phía (x, y)
        const mep = (ma, p, x, y) => {
          const cx = p.x * R / 100, cy = p.y * C / 100, dx = x - cx, dy = y - cy;
          const t = Math.min((vat[ma].e.offsetWidth / 2 + 4) / (Math.abs(dx) || 1e-6), (vat[ma].e.offsetHeight / 2 + 4) / (Math.abs(dy) || 1e-6), 1);
          return [cx + dx * t, cy + dy * t];
        };
        const [x1, y1] = mep(k.tu, a, b.x * R / 100, b.y * C / 100), [x2, y2] = mep(k.den, b, a.x * R / 100, a.y * C / 100);
        const [l, ...mt] = k.e.children;
        const dai = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / dai, uy = (y2 - y1) / dai;
        for (const [t, z] of Object.entries({ x1, y1, x2, y2 })) l.setAttribute(t, z);
        const mui = (x, y, ux, uy) => [[x, y], [x - 9 * ux + 5 * uy, y - 9 * uy - 5 * ux], [x - 9 * ux - 5 * uy, y - 9 * uy + 5 * ux]].map(p => p.map(q => q.toFixed(1)).join(",")).join(" ");
        mt[0].setAttribute("points", mui(x2, y2, ux, uy));
        if (mt[1]) mt[1].setAttribute("points", mui(x1, y1, -ux, -uy));
      }
    }

    function veLoi() {
      const b = d.buoc[i];
      if (!b.hoi) { thay(loi, h("p", {}, b.chu)); return; }
      const c = traLoi[i], roi = c !== undefined;
      thay(loi,
        h("p", { class: "doan-nhan" }, "Đoán thử"),
        h("p", { class: "doan-hoi" }, b.hoi),
        h("div", { class: "doan-lc" }, b.lc.map((x, k) => {
          const loai = roi ? (k === b.dung ? "dung" : k === c ? "sai" : "kia") : "";
          return loai === "kia" ? null : h("button", { type: "button", class: "lc " + loai, disabled: roi, onclick: () => { traLoi[i] = k; ve(); const p = loi.querySelector(".doan-mo"); p.focus({ preventScroll: true }); keo(); } },
            h("span", { class: "lc-chu" }, x),
            loai === "dung" && h("strong", { class: "dau-dung" }, "✓ Đúng"),
            loai === "sai" && h("strong", { class: "dau-sai" }, "✕ Sai"));
        })),
        roi && h("p", { class: "doan-mo", tabindex: "-1" }, b.mo));
    }

    function ve() {
      const b = d.buoc[i], cho = b.hoi && traLoi[i] === undefined, cuoi = i === n - 1;
      veHinh(); veLoi();
      [...vach.children].forEach((x, k) => x.className = k <= i ? "qua" : "");
      lui.hidden = i === 0;
      tiep.hidden = cuoi; tiep.disabled = cho;
      tiep.textContent = cho ? "Chọn một đáp án để xem tiếp" : "Bước tiếp";
      lai.hidden = !cuoi || cho; if (cuoi && !cho) lui.hidden = true;
      for (const x of [sang, phu]) if (x) x.hidden = !cuoi || cho;
      if (cuoi && cho) { tiep.hidden = false; }
      if (cuoi && !cho && !daXong) { daXong = true; o.xong && o.xong(); }
    }
    // Điện thoại: kéo cho thấy cả hình lẫn nút bấm. Tự cuộn từng khung hình thay vì nhờ trình duyệt cuộn mượt,
    // vì cú cuộn của trình duyệt không dừng khi sang trang, làm trang mới bị trôi xuống.
    let troi = 0;
    const dungTroi = () => cancelAnimationFrame(troi);
    function cuonToi(dich) {
      dungTroi();
      dich = Math.max(0, Math.min(dich, document.documentElement.scrollHeight - innerHeight));
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) { scrollTo(0, dich); return; }
      const tu = scrollY; let bd;
      const nhip = t => {
        bd = bd === undefined ? t : bd;
        const p = Math.min(1, (t - bd) / 280);
        scrollTo(0, tu + (dich - tu) * (1 - (1 - p) ** 3));
        if (p < 1) troi = requestAnimationFrame(nhip);
      };
      troi = requestAnimationFrame(nhip);
    }
    function keo() {
      const r = than.getBoundingClientRect(), day = innerHeight - 72;
      if (r.bottom > day || r.top < 0)
        cuonToi(scrollY + (r.height > day - 8 ? r.bottom - day : r.top - 8));
    }
    function di(k) {
      i = Math.max(0, Math.min(n - 1, k)); ve();
      const dich = dieuKhien.querySelector(".chinh:not([hidden]):not(:disabled)");
      const a = document.activeElement;
      if (dich && (!a || a === document.body || a.hidden)) dich.focus({ preventScroll: true });
      keo();
    }

    const than = h("section", { class: "san-khau", "aria-label": "Diễn biến" }, khung, h("div", { class: "ben" }, vach, loi, dieuKhien));
    ve();
    const ro = new ResizeObserver(() => { const t = trangThai(); veDay(t.v, t.hien); });
    ro.observe(khung);
    // Người dùng tự cuộn, hoặc sang trang khác: dừng ngay
    for (const t of ["wheel", "touchstart"]) document.addEventListener(t, dungTroi, { passive: true });
    W.donDep.push(() => { ro.disconnect(); dungTroi(); for (const t of ["wheel", "touchstart"]) document.removeEventListener(t, dungTroi); });
    return than;
  };
})();
