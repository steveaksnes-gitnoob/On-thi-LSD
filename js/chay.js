// Chuyển trang theo phần sau dấu # của địa chỉ.
(function () {
  const { h } = W, noi = document.getElementById("noi-dung"), dh = document.getElementById("dieu-huong");
  const MUC = [
    ["hanh-trinh", "Hành trình", "M5 20c6 0 2-8 8-8s2-8 6-8M5 20h.01M19 4h.01", ["chang", "bai", "nhap-mon"]],
    ["kien-thuc", "Kiến thức", "M4 5h16v14H4zM4 10h16M11 10v9", []],
    ["luyen", "Luyện đề", "M4 6l2 2 3-3M4 13l2 2 3-3M13 6.500h7M13 13.500h7M13 19h7M5 19.500h2", ["thi", "ket-qua"]],
    ["on-tap", "Ôn tập", "M4 8h12v12H4zM8 8V4h12v12h-4", []]
  ];
  const nut = MUC.map(([m, ten, d]) => h("a", { href: "#/" + m }, W.bieuTuong(d), h("span", {}, ten)));
  W.them(dh, [nut, W.ghiChu.nut]);

  let lanDau = true;
  function chay() {
    if (location.hash && !location.hash.startsWith("#/")) return;
    W.donDep.splice(0).forEach(f => f());
    document.querySelectorAll("dialog.hoi").forEach(d => d.close(""));
    const [trang, ...con] = location.hash.slice(2).split("/").map(x => { try { return decodeURIComponent(x); } catch (e) { return ""; } });
    const ten = Object.hasOwn(W.trang, trang) ? trang : "hanh-trinh";
    const r = W.trang[ten](...con) || W.trang["hanh-trinh"]();
    W.thay(noi, r.than);
    document.title = r.ten + " | Học Lịch sử Đảng";
    MUC.forEach(([m, , , kem], i) => { if (m === ten || kem.includes(ten)) nut[i].setAttribute("aria-current", "page"); else nut[i].removeAttribute("aria-current"); });
    const dich = r.cuon && document.getElementById(r.cuon);
    if (dich) { dich.classList.add("sang"); dich.scrollIntoView({ block: "start" }); }
    else { scrollTo(0, 0); if (!lanDau) { const t = noi.querySelector("h1"); t && t.focus({ preventScroll: true }); } }
    lanDau = false;
  }
  addEventListener("hashchange", chay);
  document.querySelector(".nhay").addEventListener("click", e => { e.preventDefault(); noi.focus(); });
  chay();
})();
