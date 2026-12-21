// Phần D: câu sai, dễ nhầm, bài đã làm, sao lưu.
(function () {
  const { h, luu } = W, G = "#/on-tap/";
  const TAB = [[G + "cau-sai", "Câu sai"], [G + "de-nham", "Dễ nhầm"], [G + "da-lam", "Bài đã làm"]];

  function cauSai() {
    const ds = LSD.cauHoi.filter(q => luu.d.loi[q.id]).sort((a, b) => luu.d.loi[b.id].lan - luu.d.loi[a.id].lan);
    if (!ds.length) return [h("p", { class: "rong" }, "Chưa có câu sai nào. Câu bạn làm sai sẽ tự vào đây."), h("a", { class: "nut chinh", href: "#/luyen" }, "Đi luyện đề")];
    return [h("p", {}, "Sau này gặp lại ở bất cứ đâu, cứ làm đúng 2 lần liên tiếp là câu đó tự ra khỏi danh sách."),
      h("a", { class: "nut chinh", href: "#/luyen/sai" }, "Làm lại " + ds.length + " câu sai"),
      h("ul", { class: "so-sai" }, ds.map(q => { const l = luu.d.loi[q.id]; return h("li", {},
        h("p", { class: "nhan-nho" }, "Bài " + q.bai + ", sai " + l.lan + " lần" + (l.dung ? ", đã đúng lại 1 lần" : "")),
        h("p", {}, h("strong", {}, q.cau))); }))];
  }

  const deNham = mo => h("div", { class: "nham" }, LSD.deNham.map(d => h("section", { id: d.id }, h("h2", {}, d.ten),
    h("dl", {}, [d.a, d.b, d.c].filter(Boolean).map(x => h("div", {}, h("dt", {}, x.ten), h("dd", {}, x.y)))),
    h("p", { class: "meo" }, h("b", {}, "Cách nhớ. "), d.cach), W.moThem("Nguồn", () => W.nguon(d.nguon), { mo: d.id === mo }))));

  function daLam() {
    if (!luu.d.lan.length) return [h("p", { class: "rong" }, "Chưa có bài làm nào."), h("a", { class: "nut chinh", href: "#/luyen" }, "Đi luyện đề")];
    return h("ul", { class: "ds-bai" }, luu.d.lan.map(l => h("li", {}, h("a", { href: "#/ket-qua/" + l.id },
      h("strong", {}, l.ten, h("small", {}, W.ngay(l.luc))), h("span", {}, l.ds.filter(q => l.chon[q] === W.cau[q].dung).length + "/" + l.ds.length + " đúng")))));
  }

  W.trang["on-tap"] = function (muc, mo) {
    const M = { "cau-sai": cauSai, "de-nham": deNham, "da-lam": daLam };
    muc = Object.hasOwn(M, muc || "") ? muc : "cau-sai";
    return { ten: "Ôn tập", cuon: mo, than: [h("h1", { tabindex: "-1" }, "Góc ôn tập"), W.tab("Các mục ôn tập", TAB, G + muc), h("div", {}, M[muc](mo))] };
  };

  W.trang["sao-luu"] = function () {
    const o = h("input", { type: "file", id: "o-file", accept: ".json,application/json", onchange: async () => {
      const f = o.files[0]; if (!f) return;
      const moi = luu.kiemFile(await f.text()); o.value = "";
      if (!moi) { W.bao("File này không phải file sao lưu của trang."); return; }
      if (await W.hoi("Thay tiến độ hiện tại?", "File có " + Object.keys(moi.canhXem).length + " cảnh đã xem, " + moi.lan.length + " bài đã làm. Tiến độ đang có trên máy này sẽ bị thay.", "Thay bằng file này")) { luu.thayHet(moi); W.bao("Đã khôi phục tiến độ."); }
    } });
    return { ten: "Sao lưu", than: [
      h("h1", { tabindex: "-1" }, "Sao lưu tiến độ"),
      h("p", {}, "Tiến độ, bài làm và câu sai chỉ nằm trong trình duyệt này. Muốn chuyển sang máy khác thì tải file về rồi mở lại ở máy kia."),
      h("section", { class: "khoi" }, h("h2", {}, "Lưu ra file"), h("button", { type: "button", class: "nut chinh", onclick: () => { luu.xuat(); W.bao("Đã tạo file sao lưu."); } }, "Tải file sao lưu")),
      h("section", { class: "khoi" }, h("h2", {}, "Lấy lại từ file"), h("label", { for: "o-file" }, "Chọn file sao lưu"), o),
      h("section", { class: "khoi" }, h("h2", {}, "Xóa hết"), h("button", { type: "button", class: "nut", onclick: async () => {
        if (await W.hoi("Xóa toàn bộ tiến độ?", "Bài làm, câu sai và cảnh đã xem trên trình duyệt này sẽ mất, không lấy lại được nếu chưa sao lưu.", "Xóa hết")) { luu.thayHet(null); W.bao("Đã xóa."); }
      } }, "Xóa tiến độ trên máy này"))] };
  };
})();
