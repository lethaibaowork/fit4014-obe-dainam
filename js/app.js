(function () {
  "use strict";

  const DATA = window.OBE_DATA;
  if (!DATA) {
    document.body.innerHTML = "<p style='padding:24px;color:#e11d48;'>Không tải được dữ liệu OBE (js/data.js).</p>";
    return;
  }

  // Curated 15 Showcase Works (10 Best Works 9.0–9.5 + 5 Representative Works 7.0–8.0)
  const TOP10_IDS = [
    "SP01", // Lê Ngọc Hưng (9.5 - CNTT 20-02 - Cafe Guest)
    "SP02", // Trần Việt Anh (9.5 - CNTT 20-04 - Audi Vietnam)
    "SP03", // Đỗ Trung Kiên (9.5 - CNTT 20-02 - Gein Hotel)
    "SP04", // Nguyễn Bình Dương (9.5 - CNTT 20-04 - Đồ án cuối kỳ)
    "SP05", // Lê Văn Hùng (9.5 - CNTT 20-02 - Portfolio cá nhân)
    "SP06", // Đỗ Thị Quỳnh (9.5 - CNTT 20-02 - Qtech)
    "SP07", // Bùi Trung Đức (9.5 - CNTT 20-02 - Portfolio cá nhân)
    "SP08", // Ngô Quốc Triệu (9.0 - CNTT 20-04 - BookingKOC101)
    "SP09", // Bàn An Bình (9.0 - CNTT 20-04 - Mượn trả sách)
    "SP10"  // Trần Đoàn Quang Huy (9.0 - CNTT 20-02 - Huni Uniform)
  ];

  const BAND78_CATALOG = [
    {
      mssv: "SP11", // Nguyễn Chính Việt Anh (8.0 - CNTT 20-02)
      achieved: "Website Portfolio cá nhân có GitHub Pages khớp mã nguồn; báo cáo trình bày wireframe, kịch bản kiểm thử và hồ sơ bàn giao tương đối đầy đủ.",
      improve: "Mức độ chi tiết của ca kiểm thử và chiều sâu tương tác giao diện dừng ở ngưỡng Khá (8,0 điểm)."
    },
    {
      mssv: "SP12", // Tạ Hoàng Sơn (8.0 - CNTT 20-04)
      achieved: "Website Tiệm Cà phê Sách vận hành ổn định; báo cáo A3 có đủ các phần thiết kế, kiểm thử, mốc phiên bản Git và nguồn tham khảo.",
      improve: "Cần bổ sung thêm bằng chứng đối chiếu chi tiết trên nhiều kích thước màn hình để đạt mức Xuất sắc."
    },
    {
      mssv: "SP13", // Nguyễn Yến Nhi (7.5 - CNTT 20-04)
      achieved: "Website Dịch vụ Tiệm Nail Nhi Xinh triển khai hoạt động tốt, mô tả rõ phương án bố cục đáp ứng (responsive) đa thiết bị.",
      improve: "Phần minh chứng kiểm thử thực tế trong báo cáo còn ít ảnh chụp đối chiếu kết quả."
    },
    {
      mssv: "SP14", // Ma Tráng Pao (7.5 - CNTT 20-02)
      achieved: "Báo cáo PDF 12 trang của Website Portfolio có phác thảo wireframe, bảng kiểm thử và khai báo nguồn tham khảo.",
      improve: "Một số đường dẫn URL ghi giữa các mục trong tài liệu trình bày chưa thật thống nhất."
    },
    {
      mssv: "SP15", // Nguyễn Bá Khánh Duy (7.0 - CNTT 20-02)
      achieved: "Website Đặt đồ ăn FoodOrder mở được công khai; báo cáo trong gói nộp có mục thiết kế giao diện và kiểm thử cơ bản.",
      improve: "Phần quản lý mốc phiên bản và bản phác thảo wireframe còn trình bày ngắn gọn, cần mở rộng chi tiết kỹ thuật."
    }
  ];

  function getItemKey(s) {
    return s.uid || s.mssv;
  }

  function isFullRosterHidden() {
    const sec = document.getElementById("sec-students");
    return !sec || sec.hidden || sec.classList.contains("roster-temp-hidden");
  }

  function isStatsHidden() {
    const sec = document.getElementById("sec-overview");
    return !sec || sec.hidden || sec.classList.contains("stats-temp-hidden");
  }

  // State
  const state = {
    selectedClass: "ALL",        // "ALL" | "CNTT 20-02" | "CNTT 20-04"
    distMode: "desc",            // "desc" | "asc" | "band"
    splitClass: true,
    chartBucketFilter: null,     // { label, predicate } | null
    selectedClo: null,           // "CLO1".."CLO6" | null
    matrixMode: "a3",            // "a3" (12 TC A3 = 100%) | "clo" (Mục 8.4 Đề cương = 100%/CLO)
    showcaseCat: "ALL",
    showcaseAll: false,
    searchQuery: "",
    groupFilter: "ALL",
    pagesFilter: "ALL",
    evidenceFilter: "ALL",
    sortBy: "score_desc",
    collapseZeroRows: false
  };

  // Authentic OBE Competency Details & Section 8.4 CLO Weights from BM13_FIT4014 Syllabus
  const CLO_COMPETENCY_SPECS = {
    CLO1: {
      headline: "Thiết kế Wireframe & Bố cục Responsive",
      piDual: "CNTT: PI6.2 · HTTT: PI6.2 · Mức I",
      canDo: "Phân tích yêu cầu website tĩnh, xác định cấu trúc nội dung, phác thảo sơ đồ bố cục (Wireframe) và lập phương án hiển thị thích ứng Mobile/Desktop.",
      artifacts: ["Bản phác thảo Wireframe", "Sơ đồ cấu trúc nội dung", "Phương án ≥ 2 Breakpoint", "Tiêu chí chấp nhận giao diện"],
      sources: [
        { code: "A2.1.TC1", exam: "A2.1", name: "Yêu cầu và wireframe", pct: 18 },
        { code: "A2.1.TC3a", exam: "A2.1", name: "Phương án bố cục responsive", pct: 9 },
        { code: "A3.TC1a", exam: "A3", name: "Yêu cầu và tiêu chí thiết kế", pct: 36 },
        { code: "A3.TC2a", exam: "A3", name: "Thiết kế giao diện responsive", pct: 37 }
      ]
    },
    CLO2: {
      headline: "Đánh giá, Hiệu chỉnh & Phản biện Giao diện",
      piDual: "CNTT: PI6.3 · HTTT: PI6.3 · Mức I",
      canDo: "Đánh giá tính nhất quán màu sắc/chữ, trạng thái tương tác tĩnh (hover/focus), khả năng tiếp cận (accessibility) cơ bản và giải trình quyết định thiết kế.",
      artifacts: ["Đối chiếu giao diện trước/sau sửa", "Trạng thái hover/focus & form tĩnh", "Kiểm tra tương phản & khả năng đọc", "Lập luận bảo vệ phương án UI"],
      sources: [
        { code: "A2.2.TC5a", exam: "A2.2", name: "Đánh giá & giải thích cải tiến UI", pct: 13 },
        { code: "A3.TC1b", exam: "A3", name: "Đánh giá phương án giao diện", pct: 26 },
        { code: "A3.TC4a", exam: "A3", name: "Đánh giá giao diện và hiệu chỉnh", pct: 51 },
        { code: "A3.TC6a", exam: "A3", name: "Phản biện quyết định giao diện", pct: 10 }
      ]
    },
    CLO3: {
      headline: "Tổ chức Thành phần Web & Quản trị Git Repo",
      piDual: "CNTT: PI6.4 · HTTT: PI8.2 · Mức I",
      canDo: "Thiết kế cấu trúc thư mục chuẩn (index.html, css/, assets/), xây dựng HTML5 ngữ nghĩa và quản lý lịch sử phiên bản mã nguồn trên Git/GitHub.",
      artifacts: ["Cây thư mục HTML/CSS/assets", "Trang Semantic HTML5 chuẩn", "Kho mã nguồn GitHub công khai", "Lịch sử Git commit có quy ước"],
      sources: [
        { code: "A2.1.TC2", exam: "A2.1", name: "Cấu trúc HTML ngữ nghĩa & tài nguyên", pct: 25 },
        { code: "A2.2.TC1", exam: "A2.2", name: "Repository và lịch sử Git", pct: 25 },
        { code: "A3.TC2b", exam: "A3", name: "Thiết kế thành phần & tổ chức mã nguồn", pct: 50 }
      ]
    },
    CLO4: {
      headline: "Hiện thực HTML5/CSS3 & Kiểm thử Thực chứng",
      piDual: "CNTT: PI8.3 · HTTT: PI8.3 · Mức I",
      canDo: "Phát triển hoàn chỉnh giao diện bằng Box Model, Flexbox, CSS Grid, Media Query; thực hiện kiểm thử thủ công theo checklist và lưu bằng chứng sửa lỗi.",
      artifacts: ["Website HTML5/CSS3 chạy ổn định", "Bảng Checklist Test Case", "Ảnh kiểm thử DevTools đa màn hình", "Issue & Commit sửa lỗi hiển thị"],
      sources: [
        { code: "A2.1.TC3b", exam: "A2.1", name: "Hiện thực CSS và responsive", pct: 14 },
        { code: "A2.1.TC4", exam: "A2.1", name: "Kiểm thử responsive và sửa lỗi", pct: 14 },
        { code: "A3.TC3a", exam: "A3", name: "Phát triển website HTML5/CSS3", pct: 43 },
        { code: "A3.TC4b", exam: "A3", name: "Kiểm thử và minh chứng sửa lỗi", pct: 29 }
      ]
    },
    CLO5: {
      headline: "Tài liệu hóa Bàn giao & Minh bạch AI_LOG",
      piDual: "CNTT: PI8.4 · HTTT: PI8.4 · Mức I",
      canDo: "Viết tài liệu hướng dẫn cài đặt/sử dụng (README), ghi nhận lịch sử phát hành (Release Note), báo cáo kỹ thuật và khai báo trung thực việc dùng AI.",
      artifacts: ["Tài liệu hướng dẫn README.md", "Nhật ký khai báo công cụ AI (AI_LOG)", "Hồ sơ phiên bản Release Note", "Báo cáo kỹ thuật tổng hợp A3"],
      sources: [
        { code: "A2.2.TC2", exam: "A2.2", name: "README và AI_LOG", pct: 23 },
        { code: "A2.2.TC4a", exam: "A2.2", name: "Release note và hồ sơ phiên bản", pct: 15 },
        { code: "A3.TC5", exam: "A3", name: "Báo cáo kỹ thuật & tài liệu bàn giao", pct: 62 }
      ]
    },
    CLO6: {
      headline: "Triển khai & Xác minh Vận hành GitHub Pages",
      piDual: "CNTT: PI9.1 · HTTT: PI9.2 · Mức I",
      canDo: "Cấu hình xuất bản website tĩnh lên URL công khai của GitHub Pages, kiểm chứng đồng bộ Local – Repo – URL, xử lý lỗi tài nguyên và demo trực tiếp.",
      artifacts: ["Địa chỉ URL GitHub Pages hoạt động", "Checklist kiểm chứng Local–Repo–URL", "Xử lý đường dẫn CSS/ảnh khi deploy", "Kịch bản Demo & xử lý tình huống"],
      sources: [
        { code: "A2.2.TC3", exam: "A2.2", name: "Triển khai GitHub Pages", pct: 31 },
        { code: "A2.2.TC4b", exam: "A2.2", name: "Kiểm chứng local–repo–URL", pct: 10 },
        { code: "A2.2.TC5b", exam: "A2.2", name: "Demo và giải thích triển khai", pct: 5 },
        { code: "A3.TC3b", exam: "A3", name: "Triển khai và xác minh phiên bản", pct: 41 },
        { code: "A3.TC6b", exam: "A3", name: "Demo & xử lý tình huống triển khai", pct: 13 }
      ]
    }
  };

  // Helpers
  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function fmtNum(val, digits = 2) {
    if (val === null || val === undefined || Number.isNaN(val)) return "0";
    return Number(val).toFixed(digits).replace(".", ",");
  }

  function fmtScore(val) {
    if (val === 0) return "0";
    return Number.isInteger(val) ? String(val) : String(val).replace(".", ",");
  }

  function fmtPct(part, total) {
    if (!total) return "0,0%";
    return ((part / total) * 100).toFixed(1).replace(".", ",") + "%";
  }

  function calcMedian(nums) {
    if (!nums.length) return 0;
    const sorted = [...nums].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  }

  function calcMean(nums) {
    if (!nums.length) return 0;
    return nums.reduce((acc, v) => acc + v, 0) / nums.length;
  }

  function getScopedStudents() {
    if (state.selectedClass === "ALL") return DATA.students;
    return DATA.students.filter((s) => s.className === state.selectedClass);
  }

  // 1. RENDER OVERVIEW KPIs & CLASS COMPARISON
  function renderOverview() {
    if (isStatsHidden()) return;
    const scoped = getScopedStudents();
    const total = scoped.length;
    const submitted = scoped.filter((s) => !s.isZero);
    const zeros = scoped.filter((s) => s.isZero);
    const pagesOk = scoped.filter((s) => s.hasPagesUrl);
    const good = scoped.filter((s) => s.obeGroup === "Đạt tốt");
    const fair = scoped.filter((s) => s.obeGroup === "Đạt khá");
    const warn = scoped.filter((s) => s.obeGroup === "Cần củng cố");

    const meanSubmitted = calcMean(submitted.map((s) => s.score));
    const medSubmitted = calcMedian(submitted.map((s) => s.score));
    const meanAll = calcMean(scoped.map((s) => s.score));

    const scopeBadge = document.getElementById("active-scope-badge");
    scopeBadge.textContent =
      state.selectedClass === "ALL"
        ? `Phạm vi: Cả 2 lớp (${total} sinh viên)`
        : `Phạm vi: Lớp ${state.selectedClass} (${total} sinh viên)`;

    const kpiGrid = document.getElementById("kpi-grid");
    kpiGrid.innerHTML = `
      <div class="kpi-card kpi-primary">
        <span class="kpi-label">Tổng sinh viên đánh giá</span>
        <div class="kpi-value">${total}</div>
        <div class="kpi-sub">${
          state.selectedClass === "ALL"
            ? "CNTT 20-02: 62 · CNTT 20-04: 57"
            : `Thuộc lớp ${esc(state.selectedClass)}`
        }</div>
      </div>

      <div class="kpi-card kpi-good">
        <span class="kpi-label">Có bài A3 hợp lệ</span>
        <div class="kpi-value">${submitted.length}<small style="font-size:0.95rem;font-weight:600;color:var(--text-muted)">/${total}</small></div>
        <div class="kpi-sub">Độ đầy đủ A3: <strong>${fmtPct(submitted.length, total)}</strong> sĩ số</div>
      </div>

      <div class="kpi-card">
        <span class="kpi-label">Sản phẩm GitHub Pages mở được</span>
        <div class="kpi-value">${pagesOk.length}<small style="font-size:0.95rem;font-weight:600;color:var(--text-muted)">/${total}</small></div>
        <div class="kpi-sub">${fmtPct(pagesOk.length, total)} sĩ số · <strong>${fmtPct(pagesOk.length, submitted.length)}</strong> bài nộp</div>
      </div>

      <div class="kpi-card">
        <span class="kpi-label">Điểm TB nhóm nộp bài</span>
        <div class="kpi-value">${fmtNum(meanSubmitted, 2)}</div>
        <div class="kpi-sub">Trung vị: <strong>${fmtNum(medSubmitted, 2)}</strong> · TB cả 0đ: ${fmtNum(meanAll, 2)}</div>
      </div>

      <div class="kpi-card kpi-good">
        <span class="kpi-label">Đạt Tốt &amp; Khá (≥ 7,5đ)</span>
        <div class="kpi-value">${good.length + fair.length}<small style="font-size:0.95rem;font-weight:600;color:var(--text-muted)">/${submitted.length}</small></div>
        <div class="kpi-sub"><strong>${fmtPct(good.length + fair.length, submitted.length)}</strong> bài nộp (Tốt: ${good.length} · Khá: ${fair.length})</div>
      </div>

      <div class="kpi-card kpi-zero">
        <span class="kpi-label">0 nộp bài (0đ · Xếp cuối)</span>
        <div class="kpi-value" style="color:var(--zero)">${zeros.length}</div>
        <div class="kpi-sub">
          ${fmtPct(zeros.length, total)} sĩ số · Xếp cuối danh sách
        </div>
      </div>
    `;

    // Class comparison stacked bars
    const classesToCompare = ["CNTT 20-02", "CNTT 20-04"];
    const compContainer = document.getElementById("class-comparison-bars");
    const rowsHtml = classesToCompare
      .map((cls) => {
        const list = DATA.students.filter((s) => s.className === cls);
        const n = list.length;
        const nGood = list.filter((s) => s.obeGroup === "Đạt tốt").length;
        const nFair = list.filter((s) => s.obeGroup === "Đạt khá").length;
        const nWarn = list.filter((s) => s.obeGroup === "Cần củng cố").length;
        const nZero = list.filter((s) => s.isZero).length;
        const subMean = calcMean(list.filter((s) => !s.isZero).map((s) => s.score));
        const isDimmed = state.selectedClass !== "ALL" && state.selectedClass !== cls;

        const pGood = (nGood / n) * 100;
        const pFair = (nFair / n) * 100;
        const pWarn = (nWarn / n) * 100;
        const pZero = (nZero / n) * 100;

        return `
          <div class="comparison-row" style="${isDimmed ? "opacity:0.45" : ""}">
            <div class="comp-head">
              <span><strong>${esc(cls)}</strong> (${n} SV · TB bài nộp: ${fmtNum(subMean, 2)})</span>
              <span>Có bài: ${n - nZero}/${n} (${fmtPct(n - nZero, n)}) · <strong style="color:var(--zero)">0 nộp bài: ${nZero}</strong></span>
            </div>
            <div class="stacked-bar" title="${esc(cls)}: Đạt tốt ${nGood}, Đạt khá ${nFair}, Cần củng cố ${nWarn}, 0 nộp bài ${nZero}">
              ${nGood ? `<div class="stacked-seg seg-good" style="width:${pGood.toFixed(2)}%">${pGood >= 9 ? nGood : ""}</div>` : ""}
              ${nFair ? `<div class="stacked-seg seg-fair" style="width:${pFair.toFixed(2)}%">${pFair >= 8 ? nFair : ""}</div>` : ""}
              ${nWarn ? `<div class="stacked-seg seg-warn" style="width:${pWarn.toFixed(2)}%">${pWarn >= 6 ? nWarn : ""}</div>` : ""}
              ${nZero ? `<div class="stacked-seg seg-zero" style="width:${pZero.toFixed(2)}%">${pZero >= 8 ? `${nZero} (0 nộp bài)` : nZero}</div>` : ""}
            </div>
          </div>
        `;
      })
      .join("");

    const funnelRows = ["CNTT 20-02", "CNTT 20-04"].map((cls) => {
      const list = DATA.students.filter((s) => s.className === cls);
      const n = list.length;
      const nA3 = list.filter((s) => !s.isZero).length;
      const nPages = list.filter((s) => s.hasPagesUrl).length;
      const zList = list.filter((s) => s.isZero);
      return `
        <tr>
          <td><strong>${esc(cls)}</strong></td>
          <td>${n}</td>
          <td><strong>${nA3}</strong> (${fmtPct(nA3, n)})</td>
          <td><strong>${nPages}</strong> (${fmtPct(nPages, n)} sĩ số · ${fmtPct(nPages, nA3)} A3)</td>
          <td style="color:var(--zero)">
            <strong>${zList.length}</strong> (${fmtPct(zList.length, n)})
          </td>
        </tr>
      `;
    }).join("");

    compContainer.innerHTML =
      rowsHtml +
      `
      <div class="comp-legend">
        <span><i class="legend-dot" style="background:#059669"></i>Đạt tốt (≥8,5): <strong>${good.length}</strong></span>
        <span><i class="legend-dot" style="background:#2563eb"></i>Đạt khá (7,5–8,0): <strong>${fair.length}</strong></span>
        <span><i class="legend-dot" style="background:#d97706"></i>Cần củng cố (&lt;7,5): <strong>${warn.length}</strong></span>
        <span><i class="legend-dot" style="background:#e11d48"></i>0 nộp bài (0đ · Xếp cuối): <strong>${zeros.length}</strong></span>
      </div>
      <div class="funnel-wrap">
        <table class="funnel-table" aria-label="Phễu minh chứng sản phẩm theo lớp">
          <thead>
            <tr>
              <th>Lớp</th>
              <th>Sĩ số</th>
              <th>Có A3 hợp lệ</th>
              <th>URL Pages mở được</th>
              <th>0 nộp bài (Xếp cuối)</th>
            </tr>
          </thead>
          <tbody>${funnelRows}</tbody>
        </table>
      </div>
    `;

    // OBE Notes
    const notesEl = document.getElementById("obe-notes-list");
    notesEl.innerHTML = DATA.meta.notes.map((n) => `<li>${esc(n)}</li>`).join("");
  }

  // 2. RENDER INTERACTIVE SCORE DISTRIBUTION SVG CHART (0 NỘP BÀI ALWAYS AT END)
  function buildChartBuckets(scoped) {
    const scoreLevelsAsc = [...new Set(DATA.students.filter((s) => !s.isZero).map((s) => s.score))].sort((a, b) => a - b);
    const buckets = [];

    if (state.distMode === "desc" || state.distMode === "asc") {
      const levels = state.distMode === "desc" ? [...scoreLevelsAsc].reverse() : scoreLevelsAsc;
      levels.forEach((lv) => {
        const color = lv >= 8.5 ? "#059669" : lv >= 7.5 ? "#2563eb" : "#d97706";
        buckets.push({
          id: `score_${lv}`,
          label: `${fmtScore(lv)} đ`,
          subLabel: lv >= 8.5 ? "Đạt tốt" : lv >= 7.5 ? "Đạt khá" : "Củng cố",
          isZero: false,
          color,
          predicate: (s) => !s.isZero && s.score === lv
        });
      });
    } else {
      buckets.push(
        {
          id: "band_good",
          label: "Đạt tốt",
          subLabel: "≥ 8,5 điểm",
          isZero: false,
          color: "#059669",
          predicate: (s) => s.obeGroup === "Đạt tốt"
        },
        {
          id: "band_fair",
          label: "Đạt khá",
          subLabel: "7,5 – 8,0 đ",
          isZero: false,
          color: "#2563eb",
          predicate: (s) => s.obeGroup === "Đạt khá"
        },
        {
          id: "band_warn",
          label: "Cần củng cố",
          subLabel: "0 < đ < 7,5",
          isZero: false,
          color: "#d97706",
          predicate: (s) => s.obeGroup === "Cần củng cố"
        }
      );
    }

    // ALWAYS push 0-score group to the very end labeled "0 nộp bài"
    buckets.push({
      id: "zero_end",
      label: "0 nộp bài",
      subLabel: "(0 điểm · Xếp cuối)",
      isZero: true,
      color: "#e11d48",
      predicate: (s) => s.isZero
    });

    buckets.forEach((b) => {
      const matched = scoped.filter(b.predicate);
      b.count = matched.length;
      b.count02 = matched.filter((s) => s.className === "CNTT 20-02").length;
      b.count04 = matched.filter((s) => s.className === "CNTT 20-04").length;
    });

    return buckets;
  }

  function renderScoreChart() {
    const scoped = getScopedStudents();
    const total = scoped.length;
    const submittedCount = scoped.filter((s) => !s.isZero).length;
    const buckets = buildChartBuckets(scoped);
    const useSplit = state.splitClass && state.selectedClass === "ALL";

    // Legend
    const legendEl = document.getElementById("dist-legend");
    if (useSplit) {
      legendEl.innerHTML = `
        <span><i class="legend-dot" style="background:var(--class-02)"></i>Lớp CNTT 20-02</span>
        <span><i class="legend-dot" style="background:var(--class-04)"></i>Lớp CNTT 20-04</span>
        <span><i class="legend-dot" style="background:#e11d48"></i>Cuối trục: <strong>0 nộp bài (0 điểm)</strong></span>
      `;
    } else {
      legendEl.innerHTML = `
        <span><i class="legend-dot" style="background:#059669"></i>Đạt tốt (≥8,5)</span>
        <span><i class="legend-dot" style="background:#2563eb"></i>Đạt khá (7,5–8,0)</span>
        <span><i class="legend-dot" style="background:#d97706"></i>Cần củng cố (&lt;7,5)</span>
        <span><i class="legend-dot" style="background:#e11d48"></i>Cuối trục: <strong>0 nộp bài (0 điểm)</strong></span>
      `;
    }

    // Active filter pill
    const pill = document.getElementById("chart-filter-indicator");
    const pillText = document.getElementById("chart-filter-text");
    if (state.chartBucketFilter) {
      pill.classList.remove("hidden");
      pillText.textContent = `Đang lọc cột biểu đồ: ${state.chartBucketFilter.label}`;
    } else {
      pill.classList.add("hidden");
    }

    // SVG Geometry
    const W = 980;
    const H = 350;
    const padL = 52;
    const padR = 26;
    const padT = 38;
    const padB = 72;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    // Chia 2 lớp: thang theo cột cao nhất của TỪNG lớp, không theo tổng
    const maxVal = Math.max(1, ...buckets.map((b) => (useSplit ? Math.max(b.count02, b.count04) : b.count)));
    const tickStep = [1, 2, 5, 10, 20, 25, 50].find((v) => (maxVal * 1.2) / v <= 6) || 100;
    const yMax = Math.ceil((maxVal * 1.2) / tickStep) * tickStep;

    // Extra gap before the final "0 nộp bài" bucket so its separation at the end is unmistakable
    const sepGap = 26;
    const stepW = (plotW - sepGap) / buckets.length;

    let gridLines = "";
    for (let val = 0; val <= yMax; val += tickStep) {
      const y = padT + plotH - (val / yMax) * plotH;
      gridLines += `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-dasharray="${val === 0 ? "none" : "4 4"}" />
        <text x="${padL - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="var(--text-muted)" font-size="11.5" font-weight="600">${val}</text>
      `;
    }

    // Dashed vertical divider before the final "0 nộp bài" bucket
    const sepX = padL + stepW * (buckets.length - 1) + sepGap / 2;
    const separatorSvg = `
      <rect x="${(sepX + 4).toFixed(1)}" y="${padT - 8}" width="${(W - padR - sepX - 4).toFixed(1)}" height="${plotH + 8}" rx="8" fill="var(--bg-zero-row)" opacity="0.85" />
      <line x1="${sepX.toFixed(1)}" y1="${padT - 12}" x2="${sepX.toFixed(1)}" y2="${padT + plotH + 46}" stroke="var(--zero)" stroke-width="1.6" stroke-dasharray="5 4" />
      <text x="${(sepX + (W - padR - sepX) / 2).toFixed(1)}" y="${padT - 16}" text-anchor="middle" fill="var(--zero)" font-size="11" font-weight="800">CUỐI BẢNG · 0 NỘP BÀI</text>
    `;

    let barsSvg = "";
    buckets.forEach((b, idx) => {
      const baseX = padL + idx * stepW + (b.isZero ? sepGap : 0);
      const centerX = baseX + stepW / 2;
      const isSelected = state.chartBucketFilter && state.chartBucketFilter.id === b.id;
      const dimAttr = state.chartBucketFilter && !isSelected ? 'opacity="0.42"' : "";

      if (useSplit) {
        const barW = Math.min(28, (stepW - 18) / 2);
        const h02 = (b.count02 / yMax) * plotH;
        const h04 = (b.count04 / yMax) * plotH;
        const x02 = centerX - barW - 2;
        const x04 = centerX + 2;
        const y02 = padT + plotH - h02;
        const y04 = padT + plotH - h04;
        const fill02 = b.isZero ? "#9f1239" : "var(--class-02)";
        const fill04 = b.isZero ? "#fb7185" : "var(--class-04)";

        barsSvg += `
          <g class="bar-group" data-bucket-idx="${idx}" ${dimAttr}>
            <rect x="${baseX + 2}" y="${padT}" width="${stepW - 4}" height="${plotH + 54}" fill="transparent" />
            <rect x="${x02.toFixed(1)}" y="${y02.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(h02, 2).toFixed(1)}" rx="4" fill="${fill02}" />
            <rect x="${x04.toFixed(1)}" y="${y04.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(h04, 2).toFixed(1)}" rx="4" fill="${fill04}" />
            ${b.count02 > 0 ? `<text x="${(x02 + barW / 2).toFixed(1)}" y="${(y02 - 5).toFixed(1)}" text-anchor="middle" fill="var(--text-secondary)" font-size="10.5" font-weight="700">${b.count02}</text>` : ""}
            ${b.count04 > 0 ? `<text x="${(x04 + barW / 2).toFixed(1)}" y="${(y04 - 5).toFixed(1)}" text-anchor="middle" fill="var(--text-secondary)" font-size="10.5" font-weight="700">${b.count04}</text>` : ""}
            ${b.isZero ? [[x02, "02", b.count02, h02, "#fff"], [x04, "04", b.count04, h04, "#4c0519"]]
              .map(([x, tag, n, h, ink]) => (n && h >= 16 ? `<text x="${(x + barW / 2).toFixed(1)}" y="${padT + plotH - 5}" text-anchor="middle" fill="${ink}" font-size="11" font-weight="800">${tag}</text>` : ""))
              .join("") : ""}
            <text x="${centerX.toFixed(1)}" y="${(Math.min(y02, y04) - 18).toFixed(1)}" text-anchor="middle" fill="${b.isZero ? "var(--zero)" : "var(--text)"}" font-size="11.5" font-weight="800">Σ ${b.count}</text>
            <text x="${centerX.toFixed(1)}" y="${padT + plotH + 20}" text-anchor="middle" fill="${b.isZero ? "var(--zero)" : "var(--text)"}" font-size="12" font-weight="${b.isZero ? "800" : "700"}">${esc(b.label)}</text>
            <text x="${centerX.toFixed(1)}" y="${padT + plotH + 36}" text-anchor="middle" fill="${b.isZero ? "var(--zero)" : "var(--text-muted)"}" font-size="10.5">${fmtPct(b.count, total)}</text>
            <text x="${centerX.toFixed(1)}" y="${padT + plotH + 51}" text-anchor="middle" fill="var(--text-muted)" font-size="10">${esc(b.subLabel)}</text>
          </g>
        `;
      } else {
        const barW = Math.min(48, stepW - 20);
        const h = (b.count / yMax) * plotH;
        const x = centerX - barW / 2;
        const y = padT + plotH - h;
        const fill = b.isZero ? "url(#zeroHatch)" : b.color;

        barsSvg += `
          <g class="bar-group" data-bucket-idx="${idx}" ${dimAttr}>
            <rect x="${baseX + 2}" y="${padT}" width="${stepW - 4}" height="${plotH + 54}" fill="transparent" />
            <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(h, 2).toFixed(1)}" rx="6" fill="${fill}" ${isSelected ? 'stroke="var(--text)" stroke-width="2"' : ""} />
            <text x="${centerX.toFixed(1)}" y="${(y - 7).toFixed(1)}" text-anchor="middle" fill="${b.isZero ? "var(--zero)" : "var(--text)"}" font-size="12.5" font-weight="800">${b.count}</text>
            <text x="${centerX.toFixed(1)}" y="${padT + plotH + 20}" text-anchor="middle" fill="${b.isZero ? "var(--zero)" : "var(--text)"}" font-size="12" font-weight="${b.isZero ? "800" : "700"}">${esc(b.label)}</text>
            <text x="${centerX.toFixed(1)}" y="${padT + plotH + 36}" text-anchor="middle" fill="${b.isZero ? "var(--zero)" : "var(--text-muted)"}" font-size="10.5">${fmtPct(b.count, total)}</text>
            <text x="${centerX.toFixed(1)}" y="${padT + plotH + 51}" text-anchor="middle" fill="var(--text-muted)" font-size="10">${esc(b.subLabel)}</text>
          </g>
        `;
      }
    });

    const container = document.getElementById("score-chart-container");
    container.innerHTML = `
      <svg class="score-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Biểu đồ phân phối điểm A3 với nhóm 0 nộp bài ở cuối">
        <defs>
          <pattern id="zeroHatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill="#e11d48" />
            <line x1="0" y1="0" x2="0" y2="8" stroke="#be123c" stroke-width="4" />
          </pattern>
        </defs>
        ${gridLines}
        ${separatorSvg}
        <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="var(--border-strong)" stroke-width="1.5" />
        ${barsSvg}
      </svg>
    `;

    // Bind tooltip & click events on bars
    const tooltip = document.getElementById("chart-tooltip");
    container.querySelectorAll(".bar-group").forEach((g) => {
      const idx = Number(g.getAttribute("data-bucket-idx"));
      const b = buckets[idx];

      g.addEventListener("mouseenter", () => {
        const subShare = b.isZero ? "Không tính vào nhóm có bài" : `${fmtPct(b.count, submittedCount)} nhóm có nộp bài`;
        tooltip.innerHTML = `
          <div style="font-weight:800;font-size:0.88rem;margin-bottom:4px;color:${b.isZero ? "var(--zero)" : "var(--text)"}">
            ${esc(b.label)} ${b.isZero ? "· Xếp cuối danh sách" : `(${esc(b.subLabel)})`}
          </div>
          <div>Tổng số: <strong>${b.count} sinh viên</strong> (${fmtPct(b.count, total)} sĩ số)</div>
          <div style="color:var(--text-muted);font-size:0.76rem;margin-bottom:4px">${subShare}</div>
          <div style="border-top:1px solid var(--border);padding-top:4px;margin-top:4px;font-size:0.76rem">
            CNTT 20-02: <strong>${b.count02}</strong> · CNTT 20-04: <strong>${b.count04}</strong>
          </div>
          ${!isFullRosterHidden() ? '<div style="color:var(--primary);font-size:0.74rem;margin-top:4px;font-weight:600">Bấm để lọc danh sách sinh viên</div>' : ""}
        `;
        tooltip.classList.remove("hidden");
      });

      g.addEventListener("mousemove", (ev) => {
        const x = Math.min(window.innerWidth - 290, ev.clientX + 14);
        const y = Math.max(12, ev.clientY - 70);
        tooltip.style.left = `${x}px`;
        tooltip.style.top = `${y}px`;
      });

      g.addEventListener("mouseleave", () => {
        tooltip.classList.add("hidden");
      });

      g.addEventListener("click", () => {
        if (state.chartBucketFilter && state.chartBucketFilter.id === b.id) {
          state.chartBucketFilter = null;
        } else {
          state.chartBucketFilter = b;
        }
        state.groupFilter = "ALL";
        state.pagesFilter = "ALL";
        state.evidenceFilter = "ALL";
        state.searchQuery = "";
        const selG = document.getElementById("sel-group");
        if (selG) selG.value = "ALL";
        const selP = document.getElementById("sel-pages");
        if (selP) selP.value = "ALL";
        const selEv = document.getElementById("sel-evidence");
        if (selEv) selEv.value = "ALL";
        const inpS = document.getElementById("inp-search");
        if (inpS) inpS.value = "";
        renderScoreChart();
        if (!isFullRosterHidden()) {
          renderStudentTable();
          document.getElementById("sec-students").scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    // Summary Strip under chart
    const subScores = scoped.filter((s) => !s.isZero).map((s) => s.score);
    const freq = new Map();
    subScores.forEach((v) => freq.set(v, (freq.get(v) || 0) + 1));
    const topCount = Math.max(0, ...freq.values());
    const modes = [...freq].filter(([, n]) => n === topCount).map(([v]) => v).sort((a, b) => a - b);
    const modeText = subScores.length
      ? `${modes.map(fmtScore).join("; ")} điểm (${topCount}/${subScores.length} SV nộp bài)`
      : "--";
    const goodCount = scoped.filter((s) => s.obeGroup === "Đạt tốt").length;
    const minMaxText = subScores.length
      ? `${fmtScore(Math.min(...subScores))} – ${fmtScore(Math.max(...subScores))} điểm`
      : "--";
    const zerosCount = scoped.filter((s) => s.isZero).length;

    document.getElementById("dist-summary-strip").innerHTML = `
      <div class="strip-item">
        <span>Đỉnh phổ điểm (Mode)</span>
        <strong>${modeText}</strong>
      </div>
      <div class="strip-item">
        <span>Biên độ điểm nhóm nộp bài</span>
        <strong>${minMaxText}</strong>
      </div>
      <div class="strip-item">
        <span>Đạt tốt (≥ 8,5)</span>
        <strong>${goodCount}/${submittedCount} SV nộp bài (${fmtPct(goodCount, submittedCount)})</strong>
      </div>
      <div class="strip-item" style="border-left:3px solid var(--zero)">
        <span>Nhóm đẩy xuống cuối ("0 nộp bài")</span>
        <strong style="color:var(--zero)">${zerosCount} SV (${fmtPct(zerosCount, total)} sĩ số)</strong>
      </div>
    `;
  }

  // 3. RENDER CLO - PI - 12 CRITERIA MATRIX & COMPETENCY SPOTLIGHT
  function renderCloMatrix() {
    const cloGrid = document.getElementById("clo-grid");
    const resetBtn = document.getElementById("btn-reset-clo");
    if (state.selectedClo) {
      resetBtn.classList.remove("hidden");
    } else {
      resetBtn.classList.add("hidden");
    }

    cloGrid.innerHTML = DATA.clos
      .map((c) => {
        const isActive = state.selectedClo === c.code;
        const spec = CLO_COMPETENCY_SPECS[c.code];
        return `
          <div class="clo-card ${isActive ? "active" : ""}" data-clo="${esc(c.code)}" tabindex="0" role="button" aria-pressed="${isActive}">
            <div class="clo-top">
              <div class="clo-badges">
                <span class="badge-clo">${esc(c.code)}</span>
                <span class="badge-pi">${esc(spec ? spec.piDual : `${c.pi} · Mức ${c.piLevel}`)}</span>
                <span class="badge-tc">${esc(c.tcText)}</span>
              </div>
              <span class="clo-weight">A3: ${fmtScore(c.weightPct)}%</span>
            </div>
            ${spec ? `<div class="clo-headline">${esc(spec.headline)}</div>` : ""}
            <p class="clo-desc">${esc(c.description)}</p>
          </div>
        `;
      })
      .join("");

    cloGrid.querySelectorAll(".clo-card").forEach((card) => {
      const toggle = () => {
        const code = card.getAttribute("data-clo");
        state.selectedClo = state.selectedClo === code ? null : code;
        renderCloMatrix();
      };
      card.addEventListener("click", toggle);
      card.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          toggle();
        }
      });
    });

    // Render Competency Spotlight Panel
    const spotlightEl = document.getElementById("clo-spotlight");
    if (spotlightEl) {
      const activeCode = state.selectedClo || "CLO1";
      const activeClo = DATA.clos.find((c) => c.code === activeCode) || DATA.clos[0];
      const spec = CLO_COMPETENCY_SPECS[activeCode];
      const formulaStr = spec
        ? spec.sources.map((src) => `<code>${esc(src.code)}</code> × <strong>${src.pct}%</strong>`).join(" + ")
        : "";
      spotlightEl.innerHTML = `
        <div class="spotlight-head">
          <div>
            <span class="eyebrow">${state.selectedClo ? `ĐANG ĐỐI CHIẾU NĂNG LỰC · ${esc(activeCode)}` : `TIÊU ĐIỂM NĂNG LỰC ĐẦU RA · ${esc(activeCode)} (BẤM THẺ CLO BÊN TRÁI ĐỂ CHUYỂN)`}</span>
            <h4>${esc(activeCode)} — ${esc(spec ? spec.headline : activeClo.description)}</h4>
          </div>
          <span class="badge-pi">${esc(spec ? spec.piDual : activeClo.pi)}</span>
        </div>
        <p class="spotlight-desc">${esc(spec ? spec.canDo : activeClo.description)}</p>
        <div class="spotlight-artifacts">
          ${(spec ? spec.artifacts : []).map((a) => `<div class="spotlight-artifact-chip">✓ ${esc(a)}</div>`).join("")}
        </div>
        <div class="spotlight-formula">
          <strong>Nguồn đo &amp; Công thức tính điểm ${esc(activeCode)} (Mục 8.4 Đề cương):</strong>
          <span>${formulaStr} = <strong>100%</strong></span>
        </div>
      `;
    }

    // Update Matrix Card Titles & Mode Buttons
    const isA3Mode = state.matrixMode !== "clo";
    const mTitle = document.getElementById("matrix-card-title");
    const mSub = document.getElementById("matrix-card-sub");
    if (mTitle) {
      mTitle.textContent = isA3Mode
        ? "Bảng Ma trận CLO ↔ PI ↔ 12 Tiêu chí đánh giá cuối kỳ A3 (tổng 100%)"
        : "Bảng Nguồn đo & Tỷ trọng tính điểm từng CLO toàn học phần (A2.1 + A2.2 + A3 = 100%/CLO)";
    }
    if (mSub) {
      mSub.textContent = isA3Mode
        ? "Số trong ô là trọng số % của từng tiêu chí (TC1a–TC7) trong bài đồ án cuối kỳ A3 theo Đề cương BM13."
        : "Số trong ô là tỷ trọng % đóng góp từ các bài đánh giá quá trình A2.1 (15%), A2.2 (15%) và cuối kỳ A3 (60%) vào điểm từng CLO (Mục 8.4.1).";
    }
    document.querySelectorAll("#matrix-mode-switcher .seg-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-mmode") === state.matrixMode);
    });

    const box = document.getElementById("criteria-bars");
    const mark = (clo) => (!state.selectedClo ? "" : state.selectedClo === clo ? "highlighted" : "dimmed");

    if (isA3Mode) {
      const matrixRows = [...new Set([...DATA.clos.map((c) => c.code), ...DATA.criteria.map((tc) => tc.clo)])];
      box.innerHTML = `
        <div class="matrix-wrap">
          <table class="obe-matrix">
            <thead><tr>
              <th scope="col">CLO · PI / TC</th>
              ${DATA.criteria.map((tc) => `<th scope="col" title="${esc(tc.name)}">${esc(tc.code.replace(/^TC/, ""))}</th>`).join("")}
              <th scope="col">Σ %</th>
            </tr></thead>
            <tbody>
              ${matrixRows.map((code) => {
                const clo = DATA.clos.find((c) => c.code === code);
                const sum = DATA.criteria.filter((tc) => tc.clo === code).reduce((a, tc) => a + tc.weightPct, 0);
                return `<tr class="${mark(code)}" ${clo ? `data-clo="${esc(code)}" tabindex="0"` : ""}>
                  <th scope="row">${esc(code)}<small>${clo ? `${esc(clo.pi)} · mức ${esc(clo.piLevel)}` : "không gắn PI"}</small></th>
                  ${DATA.criteria.map((tc) => tc.clo === code
                    ? `<td class="hit ${tc.directObservationNote ? "note" : ""}" title="${esc(tc.code + " · " + tc.name)}">${fmtScore(tc.weightPct)}</td>`
                    : "<td></td>").join("")}
                  <td class="total">${fmtScore(sum)}</td>
                </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>
        <ul class="tc-legend">
          ${DATA.criteria.map((tc) => `<li class="${mark(tc.clo)}"><strong>${esc(tc.code)}</strong> · ${esc(tc.name)} <span class="tc-clo-tag">[${esc(tc.clo)}]</span> — <strong>${fmtScore(tc.weightPct)}%</strong>${tc.directObservationNote ? " *" : ""}</li>`).join("")}
        </ul>
        <p class="matrix-note">Tổng trọng số 12 tiêu chí đánh giá A3 đạt <strong>100%</strong> (95% gắn trực tiếp với <code>CLO1–CLO6</code> hỗ trợ PI ở mức I, và 5% tiêu chí quy cách trình bày <code>TC7</code>). Dấu * (viền đứt): nhóm tiêu chí phản biện &amp; demo trực tiếp.</p>
      `;
    } else {
      // Full CLO Source Breakdown Table from Section 8.4.1 of BM13 Syllabus
      const allSources = [];
      Object.entries(CLO_COMPETENCY_SPECS).forEach(([cloCode, spec]) => {
        spec.sources.forEach((src) => allSources.push({ clo: cloCode, ...src }));
      });
      box.innerHTML = `
        <div class="matrix-wrap">
          <table class="obe-matrix clo-source-table">
            <thead>
              <tr>
                <th scope="col" style="text-align:left">CLO (PI hỗ trợ)</th>
                <th scope="col">Bài ĐG</th>
                <th scope="col">Mã tiêu chí</th>
                <th scope="col" style="text-align:left">Nội dung tiêu chí rubric đo CLO</th>
                <th scope="col">Tỷ trọng trong CLO</th>
              </tr>
            </thead>
            <tbody>
              ${allSources.map((row) => {
                const spec = CLO_COMPETENCY_SPECS[row.clo];
                return `
                  <tr class="${mark(row.clo)}" data-clo="${esc(row.clo)}" tabindex="0">
                    <th scope="row"><strong>${esc(row.clo)}</strong><small>${esc(spec ? spec.piDual : "")}</small></th>
                    <td><span class="exam-pill exam-${esc(row.exam.replace(".", ""))}">${esc(row.exam)}</span></td>
                    <td><code>${esc(row.code)}</code></td>
                    <td style="text-align:left">${esc(row.name)}</td>
                    <td class="hit"><strong>${row.pct}%</strong></td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
        <p class="matrix-note">Công thức Mục 8.4 Đề cương BM13: <strong>Điểm CLO = Σ [Điểm tiêu chí × Tỷ trọng trong điểm CLO (%)]</strong>. Tổng tỷ trọng các tiêu chí đo trực tiếp mỗi CLO luôn bằng <strong>100%</strong> (kết hợp quá trình <code>A2.1</code>, <code>A2.2</code> và cuối kỳ <code>A3</code>).</p>
      `;
    }

    box.querySelectorAll("tr[data-clo]").forEach((tr) => {
      const pick = () => {
        const code = tr.getAttribute("data-clo");
        state.selectedClo = state.selectedClo === code ? null : code;
        renderCloMatrix();
      };
      tr.addEventListener("click", pick);
      tr.addEventListener("keydown", (ev) => { if (ev.key === "Enter") pick(); });
    });
  }

  // 4. RENDER COURSE COMPETENCY OUTPUT PRODUCTS & CQI
  function renderProductsSection() {
    const scoped = getScopedStudents();
    const submitted = scoped.filter((s) => !s.isZero);
    const subCount = submitted.length || 1;

    // 4 Course Output Product Pillars (Deliverables Specification)
    const nDesign = submitted.filter((s) =>
      s.competencies.some((c) => /thiết kế|phác thảo|responsive/i.test(c))
    ).length;
    const nWireframe = submitted.filter((s) =>
      s.competencies.some((c) => /phác thảo/i.test(c))
    ).length;
    const nPages = submitted.filter((s) => s.hasPagesUrl).length;
    const nTesting = submitted.filter((s) =>
      s.competencies.some((c) => /kiểm thử/i.test(c))
    ).length;
    const nRepoHandover = submitted.filter((s) =>
      s.competencies.some((c) => /phiên bản|bàn giao/i.test(c)) || /commit/i.test(s.reportSummary)
    ).length;
    const nSourceAi = submitted.filter((s) =>
      s.competencies.some((c) => /ghi nguồn|khai báo ai/i.test(c)) || /nhật ký ai|nguồn ai/i.test(s.reportSummary)
    ).length;

    const delivEl = document.getElementById("obe-deliverables-spec");
    if (delivEl) {
      delivEl.innerHTML = `
        <div class="deliv-card">
          <div>
            <div class="deliv-head">
              <span class="deliv-step">Sản phẩm 1 · Thiết kế</span>
              <span class="deliv-clo">CLO1 · CLO2 (PI6.2, PI6.3)</span>
            </div>
            <h3 class="deliv-title">Hồ sơ Phân tích Yêu cầu, Wireframe &amp; Giao diện Responsive</h3>
            <p class="deliv-desc">Xác định mục tiêu đề tài, sơ đồ cấu trúc trang, bản phác thảo bố cục (Wireframe) đa thiết bị và tiêu chí khả dụng/nhất quán giao diện.</p>
          </div>
          <div class="deliv-stat">
            Tiêu chí đánh giá: <strong>TC1a · TC1b · TC2a</strong> · Trọng số A3: <strong>25%</strong>
          </div>
        </div>

        <div class="deliv-card">
          <div>
            <div class="deliv-head">
              <span class="deliv-step">Sản phẩm 2 · Mã nguồn</span>
              <span class="deliv-clo">CLO3 · CLO4 (PI6.4, PI8.3)</span>
            </div>
            <h3 class="deliv-title">Website Tĩnh HTML5/CSS3/JS &amp; Kho lưu trữ Git/Repository</h3>
            <p class="deliv-desc">Tổ chức cây thư mục, tách thành phần giao diện, tài nguyên hình ảnh/biểu tượng chuẩn mực và quản lý lịch sử phiên bản/commit trên kho mã nguồn.</p>
          </div>
          <div class="deliv-stat">
            Tiêu chí đánh giá: <strong>TC2b · TC3a · TC4a</strong> · Trọng số A3: <strong>35%</strong>
          </div>
        </div>

        <div class="deliv-card">
          <div>
            <div class="deliv-head">
              <span class="deliv-step">Sản phẩm 3 · Triển khai &amp; Kiểm thử</span>
              <span class="deliv-clo">CLO4 · CLO6 (PI8.3, PI9.1)</span>
            </div>
            <h3 class="deliv-title">Website Công khai trên GitHub Pages &amp; Bảng Kịch bản Kiểm thử</h3>
            <p class="deliv-desc">Phát hành địa chỉ URL truy cập thực tế trên Internet; thực hiện kiểm thử hiển thị, responsive, liên kết, trình duyệt và minh chứng hiệu chỉnh lỗi.</p>
          </div>
          <div class="deliv-stat">
            Tiêu chí đánh giá: <strong>TC3b · TC4b · TC6b</strong> · Trọng số A3: <strong>23%</strong>
          </div>
        </div>

        <div class="deliv-card">
          <div>
            <div class="deliv-head">
              <span class="deliv-step">Sản phẩm 4 · Tài liệu &amp; Học thuật</span>
              <span class="deliv-clo">CLO5 · TC7 (PI8.4)</span>
            </div>
            <h3 class="deliv-title">Báo cáo Kỹ thuật A3, Hồ sơ Bàn giao &amp; Khai báo Nguồn / AI</h3>
            <p class="deliv-desc">Tài liệu hóa kiến trúc, hướng dẫn triển khai/vận hành, trích dẫn nguồn tài nguyên bên ngoài và nhật ký khai báo phạm vi sử dụng công cụ AI đúng quy định.</p>
          </div>
          <div class="deliv-stat">
            Tiêu chí đánh giá: <strong>TC5 · TC6a · TC7</strong> · Trọng số A3: <strong>17%</strong>
          </div>
        </div>
      `;
    }

    if (!isStatsHidden()) {
      // Competency frequencies
      const compDefs = [
        {
          label: "Triển khai Website công khai trên GitHub Pages mở được",
          cloTag: "CLO6 · CLO4",
          match: (s) => s.hasPagesUrl
        },
        {
          label: "Báo cáo có kịch bản kiểm thử & minh chứng đối chiếu trình duyệt/mã",
          cloTag: "CLO4 · CLO2",
          match: (s) => s.competencies.some((c) => c.toLowerCase().includes("kiểm thử"))
        },
        {
          label: "Khai báo nguồn tham khảo, tài nguyên & trách nhiệm học thuật",
          cloTag: "CLO5 · TC7",
          match: (s) => s.competencies.some((c) => c.toLowerCase().includes("ghi nguồn") || c.toLowerCase().includes("khai báo ai"))
        },
        {
          label: "Trình bày quy trình phân tích yêu cầu & thiết kế giao diện",
          cloTag: "CLO1 · CLO2",
          match: (s) => s.competencies.some((c) => c.toLowerCase().includes("thiết kế"))
        },
        {
          label: "Có phác thảo bố cục Wireframe & phương án Responsive",
          cloTag: "CLO1",
          match: (s) => s.competencies.some((c) => c.toLowerCase().includes("phác thảo") || c.toLowerCase().includes("responsive"))
        },
        {
          label: "Hồ sơ bàn giao, cấu trúc mã nguồn & quản lý phiên bản (Git/Commit)",
          cloTag: "CLO3 · CLO5",
          match: (s) => s.competencies.some((c) => c.toLowerCase().includes("bàn giao") || c.toLowerCase().includes("phiên bản"))
        }
      ];

      const evEl = document.getElementById("competency-evidence-bars");
      if (evEl) {
        evEl.innerHTML = compDefs
          .map((item) => {
            const cnt = submitted.filter(item.match).length;
            const pct = (cnt / subCount) * 100;
            return `
              <div class="ev-item">
                <div class="ev-top">
                  <span><strong>${esc(item.label)}</strong> <small style="color:var(--primary);font-weight:700">[${esc(item.cloTag)}]</small></span>
                  <span style="white-space:nowrap"><strong>${cnt}/${submitted.length}</strong> (${fmtPct(cnt, submitted.length)} A3 · ${fmtPct(cnt, scoped.length)} sĩ số)</span>
                </div>
                <div class="ev-track">
                  <div class="ev-fill" style="width:${pct.toFixed(1)}%"></div>
                </div>
              </div>
            `;
          })
          .join("");
      }

      // Product categories
      const catList = [
        "Portfolio cá nhân & Hồ sơ năng lực",
        "Website Thương mại · Dịch vụ · Du lịch",
        "Website Chuyên đề & Ứng dụng tĩnh",
        "Website Tổ chức · Giáo dục · Chuyên đề"
      ];
      const zeroList = scoped.filter((s) => s.isZero);

      const ptypesEl = document.getElementById("product-types-box");
      if (ptypesEl) {
        ptypesEl.innerHTML =
          catList
            .map((cat) => {
              const cnt = scoped.filter((s) => s.productCategory === cat).length;
              return `
                <div class="ptype-card">
                  <div class="ptype-count">${cnt} <small style="font-size:0.78rem;font-weight:600;color:var(--text-muted)">SP</small></div>
                  <div class="ptype-name">${esc(cat)}</div>
                </div>
              `;
            })
            .join("") +
          `
            <div class="ptype-card ptype-zero" style="grid-column: 1 / -1">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                <div>
                  <span class="ptype-count" style="color:var(--zero)">${zeroList.length} SV</span>
                  <span class="status-badge badge-zero" style="margin-left:8px">0 nộp bài (Xếp cuối)</span>
                </div>
                <div style="font-size:0.78rem;color:var(--text-secondary)">
                  Chưa có sản phẩm &amp; báo cáo A3 hợp lệ để đo chuẩn đầu ra học phần.
                </div>
              </div>
            </div>
          `;
      }

      // CQI Box
      const missingUrlSubmitted = submitted.filter((s) => !s.hasPagesUrl).length;
      const templatePlaceholderIssues = submitted.filter((s) =>
        /\[chèn\]|\[điền\]|\[link\]|chỉ dẫn|ô mẫu/i.test(s.improvementNote)
      ).length;

      const cqiEl = document.getElementById("cqi-box");
      if (cqiEl) {
        cqiEl.innerHTML = `
          <h4>Đề xuất cải tiến liên tục (CQI) từ kết quả đánh giá sản phẩm</h4>
          <ul>
            <li><strong>Kiểm soát tiến độ &amp; gói nộp A3 (CLO5):</strong> Có <strong>${zeroList.length} SV</strong> thuộc nhóm <em>0 nộp bài</em>. Cần bổ sung bước rà soát điều kiện gói bài nộp tự động trước hạn đóng cổng.</li>
            <li><strong>Chuẩn hóa đường dẫn triển khai (CLO6):</strong> Trong ${submitted.length} bài A3 hợp lệ, còn <strong>${missingUrlSubmitted} SV</strong> chưa gắn đúng link GitHub Pages hoạt động trong hồ sơ.</li>
            <li><strong>Hoàn thiện biểu mẫu báo cáo &amp; kiểm thử (CLO1, CLO4):</strong> Ghi nhận <strong>${templatePlaceholderIssues} bài</strong> còn sót dòng nhắc mẫu (<code>[Chèn]</code>, <code>[Điền]</code>, <code>[Link]</code>) hoặc minh chứng wireframe/kiểm thử còn ngắn.</li>
          </ul>
        `;
      }
    }

    function buildPillarScoreStrip(s) {
      const tc = s.tcContrib || {};
      const p1 = (tc.TC1a || 0) + (tc.TC1b || 0) + (tc.TC2a || 0); // / 2.50
      const p2 = (tc.TC2b || 0) + (tc.TC3a || 0) + (tc.TC4a || 0); // / 3.50
      const p3 = (tc.TC3b || 0) + (tc.TC4b || 0) + (tc.TC6b || 0); // / 2.30
      const p4 = (tc.TC5 || 0) + (tc.TC6a || 0) + (tc.TC7 || 0);   // / 1.70
      return `
        <div class="obe-score-strip" aria-label="Điểm đóng góp theo 4 cấu phần tiêu chí OBE">
          <div class="obe-strip-cell" title="Thiết kế (TC1a, TC1b, TC2a · tối đa 2,50đ)">
            <span>Thiết kế (25%)</span>
            <strong>${fmtNum(p1, 2)}<small>/2,50</small></strong>
          </div>
          <div class="obe-strip-cell" title="Mã nguồn &amp; Cấu trúc (TC2b, TC3a, TC4a · tối đa 3,50đ)">
            <span>Mã nguồn (35%)</span>
            <strong>${fmtNum(p2, 2)}<small>/3,50</small></strong>
          </div>
          <div class="obe-strip-cell" title="Triển khai &amp; Kiểm thử (TC3b, TC4b, TC6b · tối đa 2,30đ)">
            <span>Deploy &amp; Test (23%)</span>
            <strong>${fmtNum(p3, 2)}<small>/2,30</small></strong>
          </div>
          <div class="obe-strip-cell" title="Báo cáo, Bàn giao &amp; Quy cách (TC5, TC6a, TC7 · tối đa 1,70đ)">
            <span>Hồ sơ &amp; AI (17%)</span>
            <strong>${fmtNum(p4, 2)}<small>/1,70</small></strong>
          </div>
        </div>
      `;
    }

    // 1. Top 10 Best Products Showcase (strictly the 10 curated best works 9.0–9.5)
    const studentMap = new Map(scoped.map((s) => [getItemKey(s), s]));
    const candidates = TOP10_IDS
      .map((id) => studentMap.get(id))
      .filter(Boolean)
      .filter((s) => {
        if (state.showcaseCat === "ALL") return true;
        if (state.showcaseCat === "Website Tổ chức · Giáo dục · Chuyên đề") {
          return (
            s.productCategory === "Website Tổ chức · Giáo dục · Chuyên đề" ||
            s.productCategory === "Website Chuyên đề & Ứng dụng tĩnh"
          );
        }
        return s.productCategory === state.showcaseCat;
      });

    document.getElementById("showcase-sub").textContent =
      `Tuyển chọn ${candidates.length} bài làm tốt nhất (9,0–9,5 điểm) có đầy đủ điểm quy đổi tiêu chí OBE, Website GitHub Pages hoạt động và báo cáo kỹ thuật A3 chuẩn mực.`;

    const showcaseGrid = document.getElementById("showcase-grid");
    if (!candidates.length) {
      showcaseGrid.innerHTML = `<p style="color:var(--text-muted);font-size:0.86rem;">Không có sản phẩm tiêu biểu khớp bộ lọc hiện tại.</p>`;
    } else {
      showcaseGrid.innerHTML = candidates
        .map((s, idx) => {
          const tags = (s.evidenceBadges || [])
            .map((b) => `<span class="ev-badge ${b.kind === "good" ? "ev-good" : ""}">${esc(b.label)} · <b>${esc(b.clo)}</b></span>`)
            .join("");
          const itemKey = getItemKey(s);
          return `
            <article class="prod-card" data-key="${esc(itemKey)}" title="Bấm để xem bảng điểm chi tiết 12 tiêu chí A3">
              <div>
                <div class="prod-top">
                  <div>
                    <div class="prod-student"><span class="top-rank-badge">#${idx + 1}</span> ${esc(s.name)}</div>
                    <div class="prod-meta">${esc(s.productCategory)}</div>
                  </div>
                  <span class="prod-score">${fmtScore(s.score)} <small>/10</small></span>
                </div>
                <div class="prod-topic-banner">🏷 ${esc(s.productTitle || s.productCategory)}</div>
                <p class="prod-summary" style="margin-top:8px">${esc(s.reportSummary)}</p>
                ${buildPillarScoreStrip(s)}
              </div>
              <div>
                <div class="ev-badge-row" style="margin-bottom:8px">${tags}</div>
                <div class="prod-links">
                  ${s.pagesUrl ? `<a class="ext-link" href="${esc(s.pagesUrl)}" target="_blank" rel="noopener noreferrer">🌐 Mở Website Live ↗</a>` : ""}
                  ${s.docUrl ? `<a class="ext-link" href="${esc(s.docUrl)}" target="_blank" rel="noopener noreferrer">📄 Báo cáo A3 ↗</a>` : ""}
                  <button type="button" class="btn-card-tc" data-open-tc="${esc(itemKey)}">📊 Bảng điểm 12 TC</button>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    }

    // 2. 5 Representative 7.0–8.0 Point Student Works
    const midItems = BAND78_CATALOG.filter((item) => studentMap.has(item.mssv));
    const midSub = document.getElementById("midband-sub");
    if (midSub) {
      midSub.textContent =
        `Tuyển chọn ${midItems.length} bài làm tiêu biểu ở mức 7,0–8,0 điểm kèm phân rã điểm tiêu chí OBE, Website GitHub Pages mở được và báo cáo A3, nêu rõ mặt đạt được và gợi ý hoàn thiện thêm.`;
    }

    const midGrid = document.getElementById("midband-grid");
    if (midGrid) {
      midGrid.innerHTML = midItems
        .map((item, idx) => {
          const s = studentMap.get(item.mssv);
          const tags = (s.evidenceBadges || [])
            .map((b) => `<span class="ev-badge ${b.kind === "good" ? "ev-good" : b.kind === "warn" ? "ev-warn" : ""}">${esc(b.label)} · <b>${esc(b.clo)}</b></span>`)
            .join("");
          const itemKey = getItemKey(s);
          return `
            <article class="prod-card" data-key="${esc(itemKey)}" title="Bấm để xem bảng điểm chi tiết 12 tiêu chí A3">
              <div>
                <div class="prod-top">
                  <div>
                    <div class="prod-student"><span class="mid-rank-badge">#${idx + 1}</span> ${esc(s.name)}</div>
                    <div class="prod-meta">${esc(s.productCategory)}</div>
                  </div>
                  <span class="prod-score prod-score-mid">${fmtScore(s.score)} <small>/10</small></span>
                </div>
                <div class="prod-topic-banner">🏷 ${esc(s.productTitle || s.productCategory)}</div>
                <p class="prod-summary" style="margin-top:8px"><strong>Điểm đạt được:</strong> ${esc(item.achieved)}</p>
                <div class="prod-improve-note"><strong>Gợi ý hoàn thiện thêm:</strong> ${esc(item.improve)}</div>
                ${buildPillarScoreStrip(s)}
              </div>
              <div style="margin-top:8px">
                <div class="ev-badge-row" style="margin-bottom:8px">${tags}</div>
                <div class="prod-links">
                  ${s.pagesUrl ? `<a class="ext-link" href="${esc(s.pagesUrl)}" target="_blank" rel="noopener noreferrer">🌐 Mở Website Live ↗</a>` : ""}
                  ${s.docUrl ? `<a class="ext-link" href="${esc(s.docUrl)}" target="_blank" rel="noopener noreferrer">📄 Báo cáo A3 ↗</a>` : ""}
                  <button type="button" class="btn-card-tc" data-open-tc="${esc(itemKey)}">📊 Bảng điểm 12 TC</button>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    }

    // Allow clicking any showcase/midband card (except external links) to inspect 12-TC modal
    document.querySelectorAll("#showcase-grid .prod-card[data-key], #midband-grid .prod-card[data-key]").forEach((card) => {
      card.addEventListener("click", (ev) => {
        if (ev.target.closest("a")) return;
        openStudentModal(card.getAttribute("data-key"));
      });
    });
  }

  // 5. RENDER STUDENT TABLE (0 POINTS ALWAYS PUSHED TO BOTTOM AS "0 NỘP BÀI")
  function sortWithZeroAtBottom(list) {
    return [...list].sort((a, b) => {
      // CORE REQUIREMENT: 0-point students are ALWAYS pushed to the bottom
      if (a.isZero !== b.isZero) {
        return a.isZero ? 1 : -1;
      }

      switch (state.sortBy) {
        case "score_asc":
          return a.score - b.score || a.mssv.localeCompare(b.mssv);
        case "name_asc":
          return (
            a.givenName.localeCompare(b.givenName, "vi") ||
            a.name.localeCompare(b.name, "vi")
          );
        case "mssv_asc":
          return a.mssv.localeCompare(b.mssv);
        case "score_desc":
        default:
          return b.score - a.score || a.mssv.localeCompare(b.mssv);
      }
    });
  }

  function getFilteredStudentsForTable() {
    let list = getScopedStudents();

    if (state.chartBucketFilter) {
      list = list.filter(state.chartBucketFilter.predicate);
    }

    if (state.groupFilter !== "ALL") {
      list = list.filter((s) => s.obeGroup === state.groupFilter);
    }

    if (state.pagesFilter === "YES") {
      list = list.filter((s) => s.hasPagesUrl);
    } else if (state.pagesFilter === "NO") {
      list = list.filter((s) => !s.hasPagesUrl);
    }

    if (state.evidenceFilter !== "ALL") {
      list = list.filter((s) => {
        if (s.isZero) return false;
        const cLow = s.competencies.join(" ; ").toLowerCase();
        const rLow = s.reportSummary.toLowerCase();
        switch (state.evidenceFilter) {
          case "TEST":
            return cLow.includes("kiểm thử");
          case "DESIGN":
            return cLow.includes("thiết kế") || cLow.includes("phác thảo") || cLow.includes("responsive");
          case "REPO":
            return cLow.includes("phiên bản") || cLow.includes("bàn giao") || rLow.includes("commit");
          case "SOURCE":
            return cLow.includes("ghi nguồn") || cLow.includes("khai báo ai") || rLow.includes("nhật ký ai") || rLow.includes("nguồn ai");
          default:
            return true;
        }
      });
    }

    if (state.searchQuery.trim()) {
      const fold = (v) => String(v ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase();
      const q = fold(state.searchQuery.trim());
      const unlocked = document.body.classList.contains("show-internal-notes");
      list = list.filter((s) => {
        if (s.isZero) {
          const fields = unlocked
            ? [s.mssv, s.name, "0 nộp bài", s.internalNote, s.internalGroup, s.internalAuditDetail]
            : [s.mssv, s.name, "0 nộp bài"];
          return fields.some((v) => fold(v).includes(q));
        }
        const badgeText = (s.evidenceBadges || []).map((b) => `${b.label} ${b.clo} ${b.tc}`).join(" ");
        return [s.mssv, s.name, s.productTitle, s.reportSummary, s.productCategory, s.obeGroup, badgeText].some((v) =>
          fold(v).includes(q)
        );
      });
    }

    return sortWithZeroAtBottom(list);
  }

  function getBadgeHtml(s) {
    if (s.isZero) {
      return `<span class="status-badge badge-zero">0 nộp bài</span>`;
    }
    if (s.obeGroup === "Đạt tốt") {
      return `<span class="status-badge badge-good">Đạt tốt</span>`;
    }
    if (s.obeGroup === "Đạt khá") {
      return `<span class="status-badge badge-fair">Đạt khá</span>`;
    }
    return `<span class="status-badge badge-warn">Cần củng cố</span>`;
  }

  function renderStudentTable() {
    if (isFullRosterHidden()) {
      const tbodyHidden = document.getElementById("students-tbody");
      if (tbodyHidden) tbodyHidden.innerHTML = "";
      return;
    }
    const filtered = getFilteredStudentsForTable();
    const submittedRows = filtered.filter((s) => !s.isZero);
    const zeroRows = filtered.filter((s) => s.isZero);

    const isNotesOpen = document.body.classList.contains("show-internal-notes");
    document.getElementById("table-status-bar").innerHTML = `
      <span>Hiển thị <strong>${filtered.length}</strong> sinh viên (Có bài nộp: <strong>${submittedRows.length}</strong> · Cuối danh sách - <strong>0 nộp bài</strong>: <strong style="color:var(--zero)">${zeroRows.length}</strong>)</span>
      <span style="display:inline-flex;align-items:center;gap:10px;flex-wrap:wrap">
        <span>Quy tắc: <strong>Nhóm 0 điểm luôn đẩy xuống cuối và ghi "0 nộp bài"</strong></span>
      </span>
    `;

    const btnInternal = document.getElementById("btn-toggle-internal");
    if (btnInternal) {
      btnInternal.onclick = () => {
        document.body.classList.toggle("show-internal-notes");
        renderOverview();
        renderProductsSection();
        renderStudentTable();
      };
    }

    const tbody = document.getElementById("students-tbody");
    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:28px;color:var(--text-muted)">Không tìm thấy sinh viên phù hợp với điều kiện lọc hiện tại.</td></tr>`;
      return;
    }

    let html = "";
    let rankCounter = 1;

    submittedRows.forEach((s) => {
      html += buildStudentRowHtml(s, rankCounter++);
    });

    if (zeroRows.length > 0) {
      html += `
        <tr class="zero-section-divider">
          <td colspan="9">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
              <span>⬇ CUỐI DANH SÁCH · NHÓM 0 NỘP BÀI (${zeroRows.length} SINH VIÊN · 0 ĐIỂM)</span>
              <button type="button" class="btn-collapse-zero" id="btn-collapse-zero">
                ${state.collapseZeroRows ? `▸ Mở danh sách ${zeroRows.length} SV 0 nộp bài` : "▾ Thu gọn nhóm 0 nộp bài"}
              </button>
            </div>
          </td>
        </tr>
      `;
      if (!state.collapseZeroRows) {
        zeroRows.forEach((s) => {
          html += buildStudentRowHtml(s, rankCounter++);
        });
      }
    }

    tbody.innerHTML = html;

    const btnCollapseZero = document.getElementById("btn-collapse-zero");
    if (btnCollapseZero) {
      btnCollapseZero.addEventListener("click", (ev) => {
        ev.stopPropagation();
        state.collapseZeroRows = !state.collapseZeroRows;
        renderStudentTable();
      });
    }

    tbody.querySelectorAll("tr.student-row").forEach((tr) => {
      tr.addEventListener("click", (ev) => {
        if (ev.target.closest("a")) return; // allow clicking external links directly
        const mssv = tr.getAttribute("data-mssv");
        openStudentModal(mssv);
      });
    });
  }

  function buildStudentRowHtml(s, index) {
    const scoreDisplay = s.isZero
      ? `<span class="score-pill badge-zero">0</span><span class="cell-sub" style="color:var(--zero);font-weight:700">0 nộp bài</span>`
      : `<span class="score-pill" style="background:var(--bg-subtle)">${fmtScore(s.score)}</span>`;

    const statusCol = s.isZero
      ? `${getBadgeHtml(s)}<span class="cell-sub">Không có A3 hợp lệ</span><span class="cell-sub internal-secret">🔒 ${esc(s.internalGroup)}</span>`
      : `${getBadgeHtml(s)}<span class="cell-sub">${esc(s.productCategory)}</span>`;

    let summaryCol = "";
    if (s.isZero) {
      const extraAudit =
        s.internalAuditDetail && s.internalAuditDetail !== "Không có bài A3 hợp lệ."
          ? ` · Đối chiếu tệp: ${esc(s.internalAuditDetail)}${s.archiveNote ? ` (${esc(s.archiveNote)})` : ""}`
          : "";
      summaryCol = `
        <div class="ev-cell">
          <div class="ev-cell-top">
            <strong style="color:var(--zero)">0 nộp bài</strong>
          </div>
          <div class="ev-cell-desc">
            Chưa có sản phẩm &amp; báo cáo A3 hợp lệ.
          </div>
          <div class="ev-badge-row">
            <span class="ev-badge ev-zero">✕ Chưa có minh chứng đo lường CLO1–CLO6 qua A3</span>
          </div>
        </div>
      `;
    } else {
      const deployPill = s.hasPagesUrl
        ? `<span class="ev-deploy-pill ev-deploy-ok">🌐 Web Live mở được</span>`
        : `<span class="ev-deploy-pill ev-deploy-missing">⚠ Chưa có URL Pages hợp lệ</span>`;

      const badgesHtml = (s.evidenceBadges || [])
        .map((b) => {
          const cls = b.kind === "good" ? "ev-good" : b.kind === "warn" ? "ev-warn" : "";
          const prefix = b.kind === "warn" ? "⚠" : "✓";
          return `<span class="ev-badge ${cls}">${prefix} ${esc(b.label)} · <b>${esc(b.clo)}</b></span>`;
        })
        .join("");

      const extraIssue =
        s.hasIssueNote && s.improvementNote && s.improvementNote !== s.reportSummary
          ? `<div class="cell-sub" style="color:var(--warn)"><strong>Điểm cần củng cố:</strong> ${esc(s.improvementNote)}</div>`
          : "";

      summaryCol = `
        <div class="ev-cell">
          <div class="ev-cell-top">
            <span class="ev-topic">🏷 ${esc(s.productTitle || s.productCategory)}</span>
            ${deployPill}
          </div>
          <div class="ev-cell-desc">
            <strong>Nhận xét sản phẩm &amp; A3:</strong> ${esc(s.reportSummary)}
            ${extraIssue}
          </div>
          <div class="ev-badge-row" aria-label="Minh chứng năng lực ghi nhận">
            ${badgesHtml}
          </div>
        </div>
      `;
    }

    const linksCol = s.isZero
      ? `<span style="font-size:0.75rem;color:var(--text-muted)">—</span>`
      : `
      <div style="display:flex;flex-direction:column;gap:4px">
        ${
          s.pagesUrl
            ? `<a class="ext-link" href="${esc(s.pagesUrl)}" target="_blank" rel="noopener noreferrer">🌐 GitHub Pages ↗</a>`
            : `<span style="font-size:0.75rem;color:var(--text-muted)">Chưa có URL Pages</span>`
        }
        ${
          s.docUrl
            ? `<a class="ext-link" href="${esc(s.docUrl)}" target="_blank" rel="noopener noreferrer">📄 Hồ sơ / Báo cáo ↗</a>`
            : ""
        }
      </div>
    `;

    return `
      <tr class="student-row ${s.isZero ? "zero-row" : ""}" data-mssv="${esc(getItemKey(s))}">
        <td>${index}</td>
        <td><strong>${esc(s.name)}</strong></td>
        <td>${esc(s.className)}</td>
        <td class="col-score">${scoreDisplay}</td>
        <td>${statusCol}</td>
        <td class="col-evidence">${summaryCol}</td>
        <td>${linksCol}</td>
        <td><button type="button" class="btn btn-sm">Chi tiết</button></td>
      </tr>
    `;
  }

  // 6. STUDENT MODAL WITH 12 TC BREAKDOWN
  function openStudentModal(key) {
    const s = DATA.students.find((item) => getItemKey(item) === key || item.mssv === key);
    if (!s) return;

    document.getElementById("modal-student-meta").textContent = s.productCategory || "Hồ sơ sản phẩm đánh giá A3";
    document.getElementById("modal-student-name").textContent = s.name;

    const tcRows = DATA.criteria
      .map((tc) => {
        const contrib = s.tcContrib[tc.code] || 0;
        return `
          <tr>
            <td><strong>${esc(tc.code)}</strong></td>
            <td>${esc(tc.name)}</td>
            <td>${esc(tc.clo)}</td>
            <td>${fmtScore(tc.weightPct)}%</td>
            <td>${s.isZero ? "0 (0 nộp bài)" : fmtScore(s.score)}</td>
            <td><strong>${fmtNum(contrib, 3)}</strong></td>
          </tr>
        `;
      })
      .join("");

    const compBadges = (s.evidenceBadges && s.evidenceBadges.length)
      ? s.evidenceBadges
          .map((b) => `<span class="ev-badge ${b.kind === "good" ? "ev-good" : b.kind === "warn" ? "ev-warn" : ""}">${b.kind === "warn" ? "⚠" : "✓"} ${esc(b.label)} · <b>${esc(b.clo)} (${esc(b.tc)})</b></span>`)
          .join(" ")
      : `<span style="color:var(--zero);font-weight:700">0 nộp bài — Không có báo cáo A3 hợp lệ để đo năng lực qua A3.</span>`;

    document.getElementById("modal-body-content").innerHTML = `
      <div class="modal-grid">
        <div class="modal-box">
          <h4>Kết quả đánh giá A3 &amp; Đề tài</h4>
          <div style="font-size:1.45rem;font-weight:800;margin-bottom:4px">
            ${s.isZero ? '<span style="color:var(--zero)">0 điểm · 0 nộp bài</span>' : `${fmtScore(s.score)} / 10 điểm`}
          </div>
          <div style="margin-bottom:6px">${getBadgeHtml(s)}</div>
          ${!s.isZero ? `<div style="font-size:0.84rem;font-weight:700;color:var(--primary)">🏷 ${esc(s.productTitle || s.productCategory)}</div>` : ""}
        </div>

        <div class="modal-box">
          <h4>Đường dẫn minh chứng sản phẩm</h4>
          <div style="display:flex;flex-direction:column;gap:6px">
            <div>
              <strong>GitHub Pages:</strong>
              ${
                s.pagesUrl
                  ? `<a class="ext-link" href="${esc(s.pagesUrl)}" target="_blank" rel="noopener noreferrer">${esc(s.pagesUrl)} ↗</a>`
                  : `<span style="color:var(--text-muted)">${s.isZero ? "0 nộp bài" : esc(s.urlStatus)}</span>`
              }
            </div>
            <div>
              <strong>Tài liệu A3:</strong>
              ${
                !s.isZero && s.docUrl
                  ? `<a class="ext-link" href="${esc(s.docUrl)}" target="_blank" rel="noopener noreferrer">Mở tài liệu Word/PDF trên Drive ↗</a>`
                  : `<span style="color:var(--text-muted)">${s.isZero ? "0 nộp bài" : "Không có liên kết báo cáo"}</span>`
              }
            </div>
          </div>
        </div>
      </div>

      <div class="modal-box">
        <h4>Nhận định sản phẩm &amp; Báo cáo A3</h4>
        <p style="margin:0 0 8px">${s.isZero ? "0 nộp bài — Không có sản phẩm và báo cáo A3 hợp lệ." : esc(s.reportSummary)}</p>
        <div style="margin-top:6px"><strong>Năng lực thể hiện:</strong></div>
        <div class="prod-tags" style="margin-top:6px">${compBadges}</div>
        ${!s.isZero ? `<div style="margin-top:10px"><strong>Điểm cần củng cố:</strong> <span style="color:var(--text-secondary)">${esc(s.improvementNote)}</span></div>` : ""}
        ${
          s.isZero
            ? ``
            : ""
        }
      </div>

      <div class="modal-box">
        <h4>Phân rã đóng góp 12 Tiêu chí A3 theo trọng số BM13</h4>
        <div style="overflow-x:auto">
          <table class="modal-tc-table">
            <thead>
              <tr>
                <th>Mã TC</th>
                <th>Nội dung tiêu chí</th>
                <th>CLO</th>
                <th>Trọng số</th>
                <th>Mức quy đổi</th>
                <th>Điểm đóng góp</th>
              </tr>
            </thead>
            <tbody>
              ${tcRows}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById("student-modal").classList.remove("hidden");
  }

  function closeStudentModal() {
    document.getElementById("student-modal").classList.add("hidden");
  }

  // 7. EXPORT CSV (15 SHOWCASE WORKS, WITHOUT STUDENT IDs)
  function exportCsv() {
    const scopedMap = new Map(getScopedStudents().map((s) => [getItemKey(s), s]));
    const curatedIds = [...TOP10_IDS, ...BAND78_CATALOG.map((x) => x.mssv)];
    const rows = isFullRosterHidden()
      ? curatedIds.map((id) => scopedMap.get(id)).filter(Boolean)
      : getFilteredStudentsForTable();
    const includeInternal = !isFullRosterHidden() && document.body.classList.contains("show-internal-notes");
    const headers = [
      "ThuTuHienThi",
      "HoVaTen",
      ...(!isStatsHidden() ? ["Lop"] : []),
      "DiemA3",
      "TrangThaiNop",
      "XepNhomOBE",
      "TenDeTaiSanPham",
      "LoaiSanPham",
      "MinhChungNangLuc_CLO",
      "GitHubPages",
      "TrangThaiURL",
      "NhanXetSanPham",
      "DiemCanCungCo",
      "LinkBaoCaoA3",
      ...(includeInternal ? ["GhiChuNoiBoGiangVien"] : [])
    ];

    const escapeCsv = (val) => {
      const s = String(val ?? "");
      if (/[",\n]/.test(s)) {
        return `"${s.replace(/"/g, '""')}"`;
      }
      return s;
    };

    const lines = [headers.join(",")];
    rows.forEach((s, idx) => {
      const evSummary = s.isZero
        ? "0 nộp bài"
        : (s.evidenceBadges || []).map((b) => `${b.label} [${b.clo}]`).join("; ");
      const rowData = [
        idx + 1,
        s.name,
        ...(!isStatsHidden() ? [s.className] : []),
        s.score,
        s.isZero ? "0 nộp bài" : s.displayStatus,
        s.isZero ? "0 nộp bài" : s.obeGroup,
        s.isZero ? "0 nộp bài" : (s.productTitle || s.productCategory),
        s.productCategory,
        evSummary,
        s.isZero ? "" : s.pagesUrl,
        s.isZero ? "0 nộp bài" : s.urlStatus,
        s.isZero ? "0 nộp bài" : s.reportSummary,
        s.isZero ? "" : s.improvementNote,
        s.isZero ? "" : s.docUrl
      ];
      if (includeInternal) {
        rowData.push(s.internalNote || "");
      }
      lines.push(rowData.map(escapeCsv).join(","));
    });

    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const clsSuffix = state.selectedClass === "ALL" ? "FIT4014" : state.selectedClass.replace(/\s+/g, "_");
    a.download = isFullRosterHidden()
      ? `FIT4014_15_BaiTieuBieu.csv`
      : `FIT4014_OBE_KetQua_${clsSuffix}_0NopBaiCuoi.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // RENDER ALL
  function renderAll() {
    if (!isStatsHidden()) {
      renderOverview();
      renderScoreChart();
    }
    renderCloMatrix();
    renderProductsSection();
    renderStudentTable();
  }

  // EVENT LISTENERS
  function initEvents() {
    // Class switcher
    document.querySelectorAll("#class-switcher .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#class-switcher .seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.selectedClass = btn.getAttribute("data-class");
        state.chartBucketFilter = null;
        renderAll();
      });
    });

    // Distribution chart mode
    document.querySelectorAll("#dist-mode-switcher .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#dist-mode-switcher .seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.distMode = btn.getAttribute("data-mode");
        state.chartBucketFilter = null;
        renderScoreChart();
        renderStudentTable();
      });
    });

    document.getElementById("chk-split-class").addEventListener("change", (ev) => {
      state.splitClass = ev.target.checked;
      renderScoreChart();
    });

    document.getElementById("btn-clear-chart-filter").addEventListener("click", () => {
      state.chartBucketFilter = null;
      renderScoreChart();
      renderStudentTable();
    });

    document.getElementById("btn-reset-clo").addEventListener("click", () => {
      state.selectedClo = null;
      renderCloMatrix();
    });

    // Matrix mode switcher (A3 12 TC vs Section 8.4 CLO Sources)
    document.querySelectorAll("#matrix-mode-switcher .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.matrixMode = btn.getAttribute("data-mmode") || "a3";
        renderCloMatrix();
      });
    });

    // Showcase filter
    document.querySelectorAll("#showcase-filter .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#showcase-filter .seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.showcaseCat = btn.getAttribute("data-cat");
        renderProductsSection();
      });
    });

    // Table filters
    document.getElementById("inp-search").addEventListener("input", (ev) => {
      state.searchQuery = ev.target.value;
      renderStudentTable();
    });

    document.getElementById("sel-group").addEventListener("change", (ev) => {
      state.groupFilter = ev.target.value;
      renderStudentTable();
    });

    document.getElementById("sel-pages").addEventListener("change", (ev) => {
      state.pagesFilter = ev.target.value;
      renderStudentTable();
    });

    const selEvEl = document.getElementById("sel-evidence");
    if (selEvEl) {
      selEvEl.addEventListener("change", (ev) => {
        state.evidenceFilter = ev.target.value;
        renderStudentTable();
      });
    }

    document.getElementById("sel-sort").addEventListener("change", (ev) => {
      state.sortBy = ev.target.value;
      renderStudentTable();
    });

    // Export, Print, Theme
    document.getElementById("btn-export-csv").addEventListener("click", exportCsv);
    document.getElementById("btn-print").addEventListener("click", () => window.print());

    document.getElementById("btn-theme").addEventListener("click", () => {
      const htmlEl = document.documentElement;
      const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
      htmlEl.setAttribute("data-theme", next);
      document.getElementById("theme-icon").textContent = next === "dark" ? "☀️" : "🌙";
    });

    // Modal close
    document.getElementById("btn-close-modal").addEventListener("click", closeStudentModal);
    document.getElementById("student-modal").addEventListener("click", (ev) => {
      if (ev.target.id === "student-modal") closeStudentModal();
    });
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") closeStudentModal();
    });
  }

  initEvents();
  renderAll();
})();
