/* FIT4014 · Add-on UI: lọc nhanh bảng sinh viên + chế độ trình chiếu.
   Nạp SAU js/app.js. Chỉ thao tác qua DOM, không sửa dữ liệu. */
(function () {
  "use strict";

  const DATA = window.OBE_DATA;
  if (!DATA) return;
  const $ = (sel) => document.querySelector(sel);
  const fire = (el, type) => el.dispatchEvent(new Event(type, { bubbles: true }));
  const makeBtn = (cls, html) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = cls;
    b.innerHTML = html;
    return b;
  };

  /* ---------- A. Chip lọc nhanh (chỉ khởi tạo khi bảng cả lớp không bị tạm ẩn) ---------- */
  const secStudentsEl = $("#sec-students");
  const isRosterVisible = secStudentsEl && !secStudentsEl.hidden && !secStudentsEl.classList.contains("roster-temp-hidden");
  if (isRosterVisible) {
    const groupSelect = $("#sel-group");
    const chipBar = document.createElement("div");
    chipBar.className = "quick-chips";
    chipBar.setAttribute("role", "group");
    chipBar.setAttribute("aria-label", "Lọc nhanh theo nhóm kết quả");

    [["ALL", "Tất cả"], ["Đạt tốt", "Đạt tốt"], ["Đạt khá", "Đạt khá"],
     ["Cần củng cố", "Cần củng cố"], ["0 nộp bài", "0 nộp bài"]].forEach(([value, label]) => {
      const chip = makeBtn("chip", `${label} <b></b>`);
      chip.dataset.group = value;
      chipBar.append(chip);
    });
    const resetChip = makeBtn("chip chip-reset", "✕ Xóa mọi bộ lọc");
    chipBar.append(resetChip);
    $(".table-toolbar").after(chipBar);

    function syncChips() {
      const cls = $("#class-switcher .seg-btn.active").dataset.class;
      const list = cls === "ALL" ? DATA.students : DATA.students.filter((s) => s.className === cls);
      chipBar.querySelectorAll("[data-group]").forEach((chip) => {
        const v = chip.dataset.group;
        chip.querySelector("b").textContent =
          v === "ALL" ? list.length : list.filter((s) => s.obeGroup === v).length;
        const on = groupSelect.value === v;
        chip.classList.toggle("on", on);
        chip.setAttribute("aria-pressed", String(on));
      });
    }

    chipBar.addEventListener("click", (ev) => {
      const chip = ev.target.closest("button");
      if (!chip) return;
      if (chip === resetChip) {
        $("#inp-search").value = "";
        fire($("#inp-search"), "input");
        $("#sel-pages").value = "ALL";
        fire($("#sel-pages"), "change");
        const selEv = $("#sel-evidence");
        if (selEv) {
          selEv.value = "ALL";
          fire(selEv, "change");
        }
        groupSelect.value = "ALL";
      } else {
        groupSelect.value = chip.dataset.group;
      }
      fire(groupSelect, "change");
      $("#btn-clear-chart-filter").click();
    });

    new MutationObserver(syncChips).observe($("#students-tbody"), { childList: true });
    syncChips();
  }

  /* ---------- B. Chế độ trình chiếu ---------- */
  const root = document.documentElement;
  const slides = [...document.querySelectorAll("main .section:not([hidden]):not(.roster-temp-hidden):not(.stats-temp-hidden)")];
  let current = 0;

  const startBtn = makeBtn("btn btn-present", "▶ Trình chiếu");
  startBtn.id = "btn-present";
  startBtn.title = "← → hoặc PageUp/PageDown để chuyển phần · 1–6 nhảy phần · A ẩn/hiện danh tính · Esc thoát";
  const topMaskBtn = makeBtn("btn btn-outline", "👁 Hiện danh tính (A)");
  topMaskBtn.id = "btn-top-mask";
  topMaskBtn.title = "Mặc định làm mờ Họ tên & MSSV trên bản công khai (phím tắt: A)";
  $(".action-buttons").prepend(topMaskBtn);
  $(".action-buttons").prepend(startBtn);

  const hud = document.createElement("div");
  hud.className = "present-hud";
  const prevBtn = makeBtn("btn btn-sm", "←");
  const counter = document.createElement("span");
  const nextBtn = makeBtn("btn btn-sm", "→");
  const maskBtn = makeBtn("btn btn-sm", "");
  const exitBtn = makeBtn("btn btn-sm", "Thoát");
  prevBtn.setAttribute("aria-label", "Phần trước");
  nextBtn.setAttribute("aria-label", "Phần sau");
  hud.append(prevBtn, counter, nextBtn, maskBtn, exitBtn);
  document.body.append(hud);

  const presenting = () => root.classList.contains("presenting");

  function show(i) {
    current = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach((s, n) => s.classList.toggle("slide-on", n === current));
    counter.textContent = `${current + 1} / ${slides.length}`;
    window.scrollTo(0, 0);
  }

  function setMask(on) {
    document.body.classList.toggle("masked", on);
    maskBtn.textContent = on ? "Hiện danh tính (A)" : "Ẩn danh tính (A)";
    topMaskBtn.innerHTML = on ? "👁 Hiện danh tính (A)" : "🙈 Ẩn danh tính (A)";
  }
  topMaskBtn.addEventListener("click", () => setMask(!document.body.classList.contains("masked")));
  setMask(true); // Mặc định làm mờ danh tính trên link công khai

  function start() {
    let first = 0;
    slides.forEach((s, n) => { if (s.getBoundingClientRect().top <= 180) first = n; });
    document.body.classList.remove("show-internal-notes"); // tự động giấu ghi chú nội bộ khi trình chiếu
    root.classList.add("presenting");
    setMask(true); // mặc định che tên/MSSV khi chiếu
    show(first);
    startBtn.blur();
    if (root.requestFullscreen) root.requestFullscreen().catch(() => {});
  }

  function stop() {
    if (!presenting()) return;
    root.classList.remove("presenting");
    setMask(false);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    if (slides[current].scrollIntoView) slides[current].scrollIntoView();
  }

  startBtn.addEventListener("click", () => (presenting() ? stop() : start()));
  prevBtn.addEventListener("click", () => show(current - 1));
  nextBtn.addEventListener("click", () => show(current + 1));
  maskBtn.addEventListener("click", () => setMask(!document.body.classList.contains("masked")));
  exitBtn.addEventListener("click", stop);

  // Bấm cột biểu đồ khi đang chiếu -> sang phần sản phẩm tiêu biểu (hoặc danh sách nếu đang bật)
  const scoreChartEl = $("#score-chart-container");
  if (scoreChartEl) {
    scoreChartEl.addEventListener("click", (ev) => {
      if (presenting() && ev.target.closest(".bar-group")) {
        const idxStudents = slides.findIndex((s) => s.id === "sec-students");
        const idxProducts = slides.findIndex((s) => s.id === "sec-products");
        if (idxStudents !== -1) show(idxStudents);
        else if (idxProducts !== -1) show(idxProducts);
      }
    }, true);
  }

  // capture: đọc trạng thái hộp thoại trước khi app.js đóng nó bằng Esc
  document.addEventListener("keydown", (ev) => {
    if (!presenting() || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (!$("#student-modal").classList.contains("hidden")) return;
    if (ev.target.matches && ev.target.matches("input, select, textarea")) return;
    const k = ev.key;
    if (k === "ArrowRight" || k === "PageDown") show(current + 1);
    else if (k === "ArrowLeft" || k === "PageUp") show(current - 1);
    else if (/^[1-9]$/.test(k) && Number(k) <= slides.length) show(Number(k) - 1);
    else if (k.toLowerCase() === "a") setMask(!document.body.classList.contains("masked"));
    else if (k === "Escape") stop();
    else return;
    ev.preventDefault();
  }, true);

  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement) stop();
  });

  // Phím tắt A bật/tắt làm mờ danh tính ngay cả khi không ở chế độ trình chiếu
  document.addEventListener("keydown", (ev) => {
    if (presenting() || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (!$("#student-modal").classList.contains("hidden")) return;
    if (ev.target.matches && ev.target.matches("input, select, textarea")) return;
    if (ev.key.toLowerCase() === "a") {
      ev.preventDefault();
      setMask(!document.body.classList.contains("masked"));
    }
  });
})();
