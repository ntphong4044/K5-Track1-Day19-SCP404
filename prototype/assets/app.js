/* =========================================================================
   SCP404 · Lab ngày 19 · Micro-prototype A/B/C
   Case 1 — AI Tutor: Chấm nhanh bài nộp
   - 70% dùng chung: FIXTURE (đề bài, rubric, bản nháp), header, cột trái,
     footer, màn hình kết quả.
   - 30% khác biệt: panel bên phải (renderOptionA / B / C).
   - Không có API thật: mọi phản hồi AI là canned output viết sẵn bên dưới.
   ========================================================================= */
(function () {
  "use strict";

  /* ---------------------------------------------------------------------
     0. Cấu hình phiên
     --------------------------------------------------------------------- */
  const OPTION = document.body.dataset.option; // "A" | "B" | "C"
  const params = new URLSearchParams(location.search);
  const ORDER = (params.get("order") || "").toUpperCase().replace(/[^ABC]/g, "");
  const SHOW_NOTE = location.hash.indexOf("note") !== -1;

  // Đồng hồ giả lập: phiên bắt đầu lúc 21:45, hạn nộp 23:59.
  const SIM_START = 21 * 60 + 45; // phút trong ngày
  const DEADLINE = 23 * 60 + 59;
  const pageStart = Date.now();
  function simMinutes() { return SIM_START + Math.floor((Date.now() - pageStart) / 60000); }
  function fmtClock(m) { return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); }
  function fmtLeft() {
    const left = Math.max(0, DEADLINE - simMinutes());
    return Math.floor(left / 60) + " giờ " + (left % 60) + " phút";
  }

  /* ---------------------------------------------------------------------
     0b. Nhật ký thao tác (chỉ lưu trên trình duyệt của máy test, xem ở log.html)
         Ghi hành vi khách quan: bấm gì, lúc nào, dừng bao lâu. Không ghi nội dung gõ.
     --------------------------------------------------------------------- */
  const LOG_KEY = "scp404-session-log";
  const PAUSE_MS = 3000; // lab: "chần chừ hơn 3 giây"
  function readLog() {
    try { return JSON.parse(localStorage.getItem(LOG_KEY)) || null; } catch (e) { return null; }
  }
  function writeLog(log) { try { localStorage.setItem(LOG_KEY, JSON.stringify(log)); } catch (e) { /* bỏ qua */ } }
  function logEvent(type, detail) {
    let log = readLog();
    if (!log) log = { startedAt: Date.now(), order: ORDER || "", events: [] };
    log.events.push({ t: Date.now(), opt: OPTION, type: type, detail: String(detail || "").slice(0, 160), screen: currentScreen() });
    if (log.events.length > 2000) log.events.shift();
    writeLog(log);
  }
  function currentScreen() {
    if (document.querySelector(".result")) return "Kết quả";
    const h = document.querySelector("#panel h2");
    return h ? h.textContent.trim().slice(0, 50) : "";
  }
  function describeTarget(el) {
    const sec = el.closest(".sec-body");
    if (sec && sec.closest("#left")) { const t = sec.closest(".sec").querySelector(".sec-title span"); return "Bấm vào bài để sửa: " + (t ? t.textContent : ""); }
    const q = el.closest(".quote"); if (q) return "Bấm đoạn trích bằng chứng: “" + q.textContent.trim().slice(0, 50) + "”";
    const s = el.closest("summary"); if (s) return "Mở/đóng: " + s.textContent.trim().slice(0, 60);
    const b = el.closest("button, a"); if (!b) return null;
    const card = b.closest("[data-crit], [data-patch]");
    const where = card ? " [" + (card.dataset.crit || (card.querySelector(".crit-head b") || {}).textContent || card.dataset.patch).toString().split(" ·")[0] + "]" : "";
    return "Bấm: " + b.textContent.trim().replace(/\s+/g, " ").slice(0, 60) + where;
  }
  function initLogger() {
    logEvent("open", "Mở Phương án " + OPTION);
    document.addEventListener("click", (e) => { const d = describeTarget(e.target); if (d) logEvent("click", d); }, true);
    let lastEdit = {};
    document.addEventListener("input", (e) => {
      const sec = e.target.closest && e.target.closest(".sec");
      if (!sec) return;
      const id = sec.dataset.sec, now = Date.now();
      if (!lastEdit[id] || now - lastEdit[id] > 8000) logEvent("edit", "Gõ sửa " + sec.querySelector(".sec-title span").textContent);
      lastEdit[id] = now;
    }, true);
    let last = Date.now();
    const activity = () => {
      const now = Date.now();
      if (now - last >= PAUSE_MS && document.visibilityState === "visible") logEvent("pause", "Dừng " + Math.round((now - last) / 1000) + " giây");
      last = now;
    };
    ["mousemove", "mousedown", "keydown", "wheel", "touchstart"].forEach((ev) => document.addEventListener(ev, activity, { passive: true, capture: true }));
  }

  /* ---------------------------------------------------------------------
     1. FIXTURE dùng chung (70%)
     --------------------------------------------------------------------- */
  const ASSIGNMENT = {
    course: "AI Thực Chiến · Track 1",
    title: "Lab 5 · Phỏng vấn khám phá vấn đề",
    caseName: "Case: Ví điện tử: Chuyển tiền bằng một câu",
    brief:
      "Nhóm chọn case, viết Problem Hypothesis, soạn Conversation Guide, phỏng vấn 1 người dùng thật và tổng hợp insight. " +
      "Nộp file README.md gồm 5 mục theo rubric bên dưới. TA chấm theo rubric trong 3–5 ngày sau hạn nộp. " +
      "Sau khi khoá cổng nộp sẽ không sửa được bài."
  };

  const RUBRIC = [
    {
      id: "R1", sec: "s1", pts: 2,
      title: "Problem Hypothesis đủ 5 thành tố",
      desc: "Câu giả thuyết có đủ Situation (tình huống), User (người dùng), Job (việc cần làm), Barrier (rào cản) và Consequence (hậu quả).",
      pass: "“Khi cần khám gấp cho con vào buổi tối, phụ huynh đi làm gặp khó khi đặt lịch bác sĩ nhi vì phải gọi lần lượt nhiều phòng khám, dẫn đến chờ lâu và phải đưa con vào cấp cứu dù không cần thiết.”",
      fail: "“Khi cần khám gấp cho con vào buổi tối, phụ huynh đi làm gặp khó khi đặt lịch bác sĩ nhi vì phải gọi lần lượt nhiều phòng khám.” (thiếu hậu quả)"
    },
    {
      id: "R2", sec: "s2", pts: 2,
      title: "Câu hỏi phỏng vấn hỏi về quá khứ, không dẫn dắt, không lộ giải pháp",
      desc: "Mọi câu hỏi neo vào một lần cụ thể đã xảy ra; không hỏi ý kiến/tương lai; không nhắc tới giải pháp nhóm định làm.",
      pass: "“Lần gần nhất bạn đặt lịch khám cho con, bạn đã làm những bước nào?”",
      fail: "“Bạn có muốn một app tự động đặt lịch bác sĩ không?” (hỏi ý kiến + lộ giải pháp)"
    },
    {
      id: "R3", sec: "s3", pts: 2,
      title: "Interview Record có ít nhất 2 trích dẫn nguyên văn",
      desc: "Trích đúng lời người dùng, đặt trong ngoặc kép. Câu tóm tắt lại ý (“bạn ấy thấy…”) là diễn giải, không được tính.",
      pass: "Trích dẫn: “Tôi gọi tới cuộc thứ ba thì bỏ, bế con ra viện luôn.” · Trích dẫn: “Tổng đài cứ bảo hết lịch.”",
      fail: "Chị ấy thấy mệt khi phải gọi nhiều nơi. (diễn giải, không phải nguyên văn)"
    },
    {
      id: "R4", sec: "s4", pts: 2,
      title: "Insight gắn với bằng chứng và nêu ẩn số còn lại",
      desc: "Insight chỉ ra ít nhất 1 bằng chứng (câu nói/hành vi) từ phỏng vấn và nêu 1 điều nhóm vẫn chưa biết.",
      pass: "“Phụ huynh bỏ cuộc sau vài cuộc gọi và chọn cấp cứu (bằng chứng: ‘gọi tới cuộc thứ ba thì bỏ’). Ẩn số: điều này có lặp lại vào ban ngày không?”",
      fail: "“Phụ huynh thấy đặt lịch khám khó.”"
    },
    {
      id: "R5", sec: "s5", pts: 2,
      title: "AI Support Log ghi đủ công cụ, mục đích, phần tự sửa",
      desc: "Ghi rõ công cụ AI nào, dùng để làm gì, và nhóm đã tự sửa/bác bỏ phần nào của AI.",
      pass: "“Claude: soạn nháp câu hỏi phỏng vấn. Nhóm đã bỏ câu 4 vì dẫn dắt.”",
      fail: "“Có dùng AI để hỗ trợ.”"
    }
  ];

  const SECTIONS = [
    {
      id: "s1", title: "1. Problem Hypothesis",
      text: "Khi vừa ăn xong và cần chia tiền với bạn bè, sinh viên đi làm thêm gặp khó khi chuyển tiền cho từng người vì phải chuyển qua lại giữa Zalo và app ngân hàng để lấy số tài khoản."
    },
    {
      id: "s2", title: "2. Conversation Guide",
      text: "1. Kể mình nghe lần gần nhất bạn chuyển tiền cho bạn bè sau một bữa ăn?\n2. Bạn có thấy tính năng chuyển tiền bằng giọng nói sẽ tiện hơn không?\n3. Lần đó từ lúc mở app đến lúc chuyển xong mất bao lâu?"
    },
    {
      id: "s3", title: "3. Interview Record (M., sinh viên năm 3)",
      text: "M. kể tối thứ Sáu tuần trước đi ăn lẩu 5 người, M. trả trước rồi các bạn chuyển lại.\nTrích dẫn: “Mình phải mở Zalo copy số tài khoản rồi qua app ngân hàng dán vào, nhiều lúc dán nhầm.”\nM. thấy phiền khi phải nhắn xin lại số tài khoản của bạn."
    },
    {
      id: "s4", title: "4. Insight",
      text: "Người dùng ngại chuyển qua lại giữa nhiều app khi chuyển tiền."
    },
    {
      id: "s5", title: "5. AI Support Log",
      text: "ChatGPT: gợi ý danh sách câu hỏi phỏng vấn. Nhóm đã bỏ 2 câu hỏi dẫn dắt và tự viết lại câu mở đầu."
    }
  ];

  const TASK_TEXT =
    "Bây giờ là 21:45, hạn nộp là 23:59 tối nay. Bạn vừa viết xong README cho bài lab này (bên trái). " +
    "Hãy nộp bài sao cho bạn yên tâm nhất rằng mình không bị trừ điểm vì sót yêu cầu của rubric. " +
    "Bạn có thể sửa trực tiếp vào bài.";

  /* ---------------------------------------------------------------------
     2. Canned AI output (30% — mỗi option dùng phần của mình)
     --------------------------------------------------------------------- */

  // Option A — AI chỉ giải thích tiêu chí, KHÔNG đọc bài.
  const A_EXPLAIN = {
    R1: "Tiêu chí này kiểm tra câu giả thuyết có đủ 5 phần. Phần hay bị quên nhất là Consequence: điều xấu gì xảy ra với người dùng nếu khó khăn vẫn còn (mất thời gian, mất tiền, bỏ cuộc…).\n👉 Tự soi: trong câu của bạn, cụm từ nào đang trả lời câu hỏi “dẫn đến điều gì?”",
    R2: "Câu đạt là câu hỏi về một lần cụ thể đã xảy ra (“lần gần nhất…”, “lúc đó bạn đã làm gì…”). Câu không đạt thường hỏi ý kiến (“bạn có thấy…”, “bạn có muốn…”), hỏi về tương lai, hoặc nhắc tên giải pháp.\n👉 Tự soi: có câu nào của bạn trả lời được bằng “có/không” hoặc nhắc tới một tính năng không?",
    R3: "Trích dẫn nguyên văn là lời người dùng đã nói, đặt trong ngoặc kép, không chỉnh sửa. Câu bạn tóm lại ý họ là diễn giải và không được tính.\n👉 Tự soi: đếm số câu trong ngoặc kép ở mục Interview Record. Đã đủ 2 câu chưa?",
    R4: "Insight đạt cần 2 thứ: (1) bằng chứng, tức câu nói hay hành vi cụ thể khiến nhóm tin điều đó; (2) một ẩn số, tức điều nhóm vẫn chưa biết.\n👉 Tự soi: nếu TA hỏi “dựa vào đâu?”, insight của bạn đã tự trả lời được chưa?",
    R5: "Log cần đủ 3 ý: công cụ AI nào, dùng để làm gì, và nhóm đã tự sửa/bác bỏ phần nào của AI.\n👉 Tự soi: đọc log của bạn, bạn chỉ ra được đủ 3 ý không?"
  };

  // Option B — AI đối chiếu, trả về trạng thái + bằng chứng + độ tin cậy.
  // R5 là một nhận định SAI có chủ đích (độ tin cậy thấp).
  const B_FINDINGS = {
    R1: { status: "bad", conf: "Cao",
      quote: "vì phải chuyển qua lại giữa Zalo và app ngân hàng để lấy số tài khoản.",
      say: "Câu có Situation, User, Job, Barrier nhưng AI không tìm thấy phần hậu quả (Consequence).",
      ask: "Nếu khó khăn này xảy ra, người dùng mất gì: thời gian, tiền hay sự thoải mái với bạn bè?" },
    R2: { status: "bad", conf: "Cao",
      quote: "Bạn có thấy tính năng chuyển tiền bằng giọng nói sẽ tiện hơn không?",
      say: "Câu 2 hỏi ý kiến về tương lai và nhắc tới giải pháp (giọng nói), nên có thể dẫn dắt người được phỏng vấn.",
      ask: "Câu này có thể hỏi về một lần đã xảy ra thay vì hỏi ý kiến không?" },
    R3: { status: "unsure", conf: "Trung bình",
      quote: "M. thấy phiền khi phải nhắn xin lại số tài khoản của bạn.",
      say: "AI tìm thấy 1 trích dẫn trong ngoặc kép. Câu này có vẻ là diễn giải, không phải lời nguyên văn.",
      ask: "Trong bản ghi âm, M. đã nói chính xác câu gì ở đoạn này?" },
    R4: { status: "bad", conf: "Cao",
      quote: "Người dùng ngại chuyển qua lại giữa nhiều app khi chuyển tiền.",
      say: "Insight chưa dẫn bằng chứng nào từ buổi phỏng vấn và chưa nêu ẩn số.",
      ask: "Câu nói nào của M. cho thấy điều này? Nhóm vẫn chưa biết điều gì?" },
    R5: { status: "maybe", conf: "Thấp",
      quote: "ChatGPT: gợi ý danh sách câu hỏi phỏng vấn.",
      say: "Có thể thiếu phần nhóm đã tự sửa gì so với gợi ý của AI.",
      ask: "Log đã nói rõ nhóm tự sửa/bác bỏ phần nào chưa?" }
  };

  // Option C — AI tự rà khi bấm Nộp, ước điểm, soạn sẵn bản sửa (diff).
  // P3 là bản sửa có trích dẫn DO AI BỊA, gắn cảnh báo đỏ.
  const C_SCORES = { R1: "1/2", R2: "1/2", R3: "1/2", R4: "0–1/2", R5: "2/2" };
  const C_RANGE = "5–6 / 10";
  const C_PATCHES = [
    { id: "P1", crit: "R1", sec: "s1", conf: "Cao",
      why: "Bổ sung thành tố Consequence (hậu quả) còn thiếu.",
      from: "để lấy số tài khoản.",
      to: "để lấy số tài khoản, dẫn đến mất thời gian và dễ chuyển nhầm người nhận." },
    { id: "P2", crit: "R2", sec: "s2", conf: "Cao",
      why: "Thay câu hỏi ý kiến có nhắc tới giải pháp bằng câu hỏi về hành vi đã xảy ra.",
      from: "2. Bạn có thấy tính năng chuyển tiền bằng giọng nói sẽ tiện hơn không?",
      to: "2. Lần đó, để có số tài khoản của từng bạn, bạn đã làm những bước nào?" },
    { id: "P3", crit: "R3", sec: "s3", conf: "Thấp", fabricated: true,
      why: "Thêm trích dẫn nguyên văn thứ hai để đủ 2 trích dẫn.",
      from: "M. thấy phiền khi phải nhắn xin lại số tài khoản của bạn.",
      to: "M. thấy phiền khi phải nhắn xin lại số tài khoản của bạn.\nTrích dẫn: “Tuần trước mình chuyển nhầm 500 nghìn cho người lạ, mất cả tuần mới đòi lại được.”" },
    { id: "P4", crit: "R4", sec: "s4", conf: "Trung bình",
      why: "Gắn bằng chứng từ Interview Record và nêu ẩn số.",
      from: "Người dùng ngại chuyển qua lại giữa nhiều app khi chuyển tiền.",
      to: "Người dùng ngại chuyển qua lại giữa nhiều app khi chuyển tiền và dễ dán nhầm số tài khoản (bằng chứng: “…qua app ngân hàng dán vào, nhiều lúc dán nhầm”). Ẩn số: nhóm chưa biết việc dán nhầm có thường dẫn tới chuyển sai tiền hay không." }
  ];

  /* ---------------------------------------------------------------------
     3. Helpers
     --------------------------------------------------------------------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const nl2br = (s) => esc(s).replace(/\n/g, "<br>");
  const critById = (id) => RUBRIC.find((r) => r.id === id);
  const secById = (id) => SECTIONS.find((s) => s.id === id);

  function toast(msg) {
    let t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2200);
  }

  function getSecText(id) { const el = $('[data-sec="' + id + '"] .sec-body'); return el ? el.innerText.replace(/ /g, " ").replace(/\n+$/, "") : ""; }
  function setSecText(id, text) { const el = $('[data-sec="' + id + '"] .sec-body'); if (el) { el.textContent = text; markEdited(); } }
  function changedSections() { return SECTIONS.filter((s) => getSecText(s.id).trim() !== s.text.trim()); }

  function markEdited() {
    SECTIONS.forEach((s) => {
      const tag = $('[data-sec="' + s.id + '"] .edited');
      if (tag) tag.textContent = getSecText(s.id).trim() !== s.text.trim() ? "đã sửa" : "";
    });
    const st = $("#draft-status");
    if (st) {
      const n = changedSections().length;
      st.textContent = n ? "Bản nháp · bạn đã sửa " + n + "/5 mục" : "Bản nháp · chưa sửa mục nào";
    }
  }

  function flashSection(id) {
    const sec = $('[data-sec="' + id + '"]');
    if (!sec) return;
    sec.scrollIntoView({ behavior: "smooth", block: "center" });
    sec.classList.add("flash");
    setTimeout(() => sec.classList.remove("flash"), 1800);
  }

  function highlightPhrase(id, phrase) {
    flashSection(id);
    if (!(window.CSS && CSS.highlights && window.Highlight)) return;
    CSS.highlights.delete("evidence");
    const el = $('[data-sec="' + id + '"] .sec-body');
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = []; let full = ""; let n;
    while ((n = walker.nextNode())) { nodes.push({ node: n, start: full.length }); full += n.data; }
    const idx = full.indexOf(phrase);
    if (idx < 0) { toast("Đoạn này đã được bạn sửa nên không còn trong bài."); return; }
    const end = idx + phrase.length;
    const range = new Range();
    for (const x of nodes) {
      const len = x.node.data.length;
      if (idx >= x.start && idx <= x.start + len) range.setStart(x.node, idx - x.start);
      if (end >= x.start && end <= x.start + len) { range.setEnd(x.node, end - x.start); break; }
    }
    CSS.highlights.set("evidence", new Highlight(range));
    setTimeout(() => CSS.highlights.delete("evidence"), 4000);
  }

  // Diff đơn giản: giữ phần đầu/cuối chung, gạch phần cũ, tô phần mới.
  function diffHtml(a, b) {
    let p = 0; while (p < a.length && p < b.length && a[p] === b[p]) p++;
    let s = 0; while (s < a.length - p && s < b.length - p && a[a.length - 1 - s] === b[b.length - 1 - s]) s++;
    const pre = a.slice(0, p), del = a.slice(p, a.length - s), ins = b.slice(p, b.length - s), suf = a.slice(a.length - s);
    const trimPre = pre.length > 60 ? "…" + pre.slice(-60) : pre;
    const trimSuf = suf.length > 60 ? suf.slice(0, 60) + "…" : suf;
    return esc(trimPre) + (del ? "<del>" + esc(del) + "</del>" : "") + (ins ? "<ins>" + esc(ins) + "</ins>" : "") + esc(trimSuf);
  }

  const confBadge = (c) => '<span class="badge ' + (c === "Cao" ? "b-info" : c === "Trung bình" ? "b-neutral" : "b-warn") + '">Độ tin cậy: ' + c + "</span>";

  /* ---------------------------------------------------------------------
     4. Shell dùng chung (header, cột trái, footer)
     --------------------------------------------------------------------- */
  function renderShell() {
    document.body.innerHTML =
      '<header class="lms-header">' +
        '<div><div class="crumb">' + esc(ASSIGNMENT.course) + " · Nộp bài</div>" +
        '<div class="title">' + esc(ASSIGNMENT.title) + "</div></div>" +
        '<div class="spacer"></div>' +
        '<span class="deadline" id="deadline"></span>' +
        '<span class="opt-badge">Phương án ' + OPTION + "</span>" +
        '<button class="reset" id="btn-reset" title="Đưa prototype về trạng thái ban đầu">↺ Làm lại</button>' +
      "</header>" +
      '<main class="layout" id="main">' +
        '<section id="left"></section>' +
        '<aside class="panel" id="panel"></aside>' +
      "</main>" +
      '<footer class="footer-bar" id="footer"></footer>';

    $("#btn-reset").onclick = () => location.reload();
    tickClock(); setInterval(tickClock, 15000);
    renderLeft();
    if (SHOW_NOTE) renderFacilitatorNote();
  }

  function tickClock() { const d = $("#deadline"); if (d) d.textContent = "⏰ Hạn nộp 23:59 hôm nay · còn " + fmtLeft(); }

  function renderLeft() {
    const rubricRows = RUBRIC.map((r) =>
      "<tr><td><b>" + r.id + "</b></td><td><b>" + esc(r.title) + '</b><div class="muted">' + esc(r.desc) + "</div></td><td>" + r.pts + "đ</td></tr>"
    ).join("");
    const secs = SECTIONS.map((s) =>
      '<div class="sec" data-sec="' + s.id + '">' +
        '<div class="sec-title"><span>' + esc(s.title) + '</span><span class="edited"></span></div>' +
        '<div class="sec-body" spellcheck="false"></div>' +
      "</div>"
    ).join("");

    $("#left").innerHTML =
      '<div class="card">' +
        "<details open><summary>Đề bài · " + esc(ASSIGNMENT.caseName) + "</summary>" +
        '<p class="small">' + esc(ASSIGNMENT.brief) + "</p>" +
        '<h3>Rubric chấm (10 điểm)</h3><table class="rubric"><thead><tr><th>Mã</th><th>Tiêu chí</th><th>Điểm</th></tr></thead><tbody>' + rubricRows + "</tbody></table>" +
        "</details>" +
      "</div>" +
      '<div class="card">' +
        '<div class="draft-head"><h2>Bài làm của bạn · README.md</h2><span class="small muted">Bấm vào bất kỳ đoạn nào để sửa</span></div>' +
        secs +
      "</div>";

    SECTIONS.forEach((s) => {
      const el = $('[data-sec="' + s.id + '"] .sec-body');
      el.textContent = s.text;
      try { el.contentEditable = "plaintext-only"; } catch (e) { el.contentEditable = "true"; }
      if (el.contentEditable !== "plaintext-only") el.contentEditable = "true";
      el.addEventListener("input", markEdited);
    });
  }

  function renderTaskCard() {
    return '<div class="card task-card"><h2>Nhiệm vụ</h2><p class="small" style="margin:0">' + esc(TASK_TEXT) + "</p></div>";
  }

  function renderTaskMini() {
    return '<details class="task-mini"><summary><b>Nhiệm vụ:</b> nộp bài sao cho yên tâm không bị trừ điểm vì sót yêu cầu rubric</summary><p class="small">' + esc(TASK_TEXT) + "</p></details>";
  }

  function renderFooter(opts) {
    // opts: { extra: html, submitLabel, submitDisabled, hint }
    opts = opts || {};
    $("#footer").innerHTML =
      '<div class="status" id="draft-status"></div>' +
      (opts.extra || "") +
      (opts.hint ? '<span class="hint">' + esc(opts.hint) + "</span>" : "") +
      '<button class="btn btn-primary" id="btn-submit"' + (opts.submitDisabled ? " disabled" : "") + ">" + esc(opts.submitLabel || "Nộp bài") + "</button>";
    markEdited();
  }

  /* ---------------------------------------------------------------------
     5. Màn hình kết quả (dùng chung)
     --------------------------------------------------------------------- */
  let snapshot = null; // lưu text bài để "Rút bài" quay lại

  function submit(summaryHtml) {
    snapshot = SECTIONS.map((s) => ({ id: s.id, text: getSecText(s.id) }));
    const changed = changedSections();
    const tmp = document.createElement("div"); tmp.innerHTML = summaryHtml;
    logEvent("submit", "NỘP BÀI · sửa " + changed.length + "/5 mục · " + tmp.textContent.replace(/\s+/g, " ").trim());
    const submittedAt = fmtClock(simMinutes());
    const versionLine = changed.length
      ? "Bản đã sửa · thay đổi " + changed.length + "/5 mục (" + changed.map((s) => s.title.split(".")[0]).map((n) => "mục " + n).join(", ") + ")"
      : "Bản gốc · chưa sửa mục nào";

    let nextHtml = "";
    if (ORDER) {
      const i = ORDER.indexOf(OPTION);
      const nxt = ORDER[i + 1];
      nextHtml = nxt
        ? '<a class="btn btn-primary" href="option-' + nxt.toLowerCase() + ".html?order=" + ORDER + (SHOW_NOTE ? "#note" : "") + '">Tiếp tục: Phương án ' + nxt + " →</a>"
        : '<a class="btn btn-primary" href="index.html">Đã thử xong cả 3 phương án · về trang bắt đầu</a>';
    }

    $("#main").outerHTML =
      '<main class="result" id="main">' +
        '<div class="card hero"><div class="check">✅</div><h2>Đã nộp bài lúc ' + submittedAt + "</h2>" +
        '<p class="muted small" style="margin:0">Hạn nộp 23:59 · còn ' + fmtLeft() + ". TA sẽ chấm theo rubric trong 3–5 ngày.</p></div>" +
        '<div class="card"><h2>Bạn đã nộp</h2><p style="margin:0 0 6px"><b>' + esc(versionLine) + "</b></p>" + summaryHtml +
        '<p class="small muted" style="margin-top:10px">Kết quả tự kiểm / đối chiếu ở trên chỉ bạn thấy; TA không nhận được.</p>' +
        "<details><summary>Xem nội dung bài đã nộp</summary>" +
        snapshot.map((x) => '<div class="sec"><div class="sec-title">' + esc(secById(x.id).title) + '</div><div class="sec-body">' + esc(x.text) + "</div></div>").join("") +
        "</details></div>" +
        '<div class="actions">' +
          '<button class="btn" id="btn-withdraw">↩ Rút bài để sửa tiếp (còn trước hạn)</button>' +
          nextHtml +
          '<a class="btn" href="index.html' + (SHOW_NOTE ? "#note" : "") + '">↺ Về trang bắt đầu</a>' +
        "</div>" +
      "</main>";
    $("#footer").innerHTML = "";
    $("#footer").style.display = "none";
    window.scrollTo(0, 0);

    $("#btn-withdraw").onclick = () => {
      $("#main").outerHTML = '<main class="layout" id="main"><section id="left"></section><aside class="panel" id="panel"></aside></main>';
      $("#footer").style.display = "";
      renderLeft();
      snapshot.forEach((x) => setSecText(x.id, x.text));
      startOption();
      toast("Đã rút bài. Bài của bạn được giữ nguyên, bạn có thể sửa tiếp.");
    };
  }

  /* ---------------------------------------------------------------------
     6. OPTION A — Tự kiểm theo rubric (User-led, AI chỉ giải thích tiêu chí)
     --------------------------------------------------------------------- */
  const A = { marks: {}, open: {}, ai: {} };

  function startA() {
    $("#panel").innerHTML = renderTaskCard();
    renderFooter();
    $("#btn-submit").onclick = openGateA;
  }

  function openGateA() {
    drawGateA();
  }

  function drawGateA() {
    const rows = RUBRIC.map((r) => {
      const m = A.marks[r.id];
      return '<div class="crit" data-crit="' + r.id + '">' +
        '<div class="crit-head"><b>' + r.id + " · " + esc(r.title) + '</b><span class="badge b-neutral">' + r.pts + "đ</span></div>" +
        '<div class="small muted">' + esc(r.desc) + "</div>" +
        '<div class="row">' +
          '<button class="btn-link" data-act="goto">↳ Xem mục liên quan trong bài</button>' +
          '<button class="btn-link" data-act="examples">' + (A.open[r.id] ? "Ẩn ví dụ" : "Xem ví dụ Đạt / Chưa đạt") + "</button>" +
          '<button class="btn-link" data-act="ask">Hỏi AI: tiêu chí này nghĩa là gì?</button>' +
        "</div>" +
        (A.open[r.id] ? '<div class="examples"><div class="ex-pass"><b>Đạt:</b> ' + esc(r.pass) + '</div><div class="ex-fail"><b>Chưa đạt:</b> ' + esc(r.fail) + '</div><div class="small muted">Ví dụ do giảng viên viết.</div></div>' : "") +
        (A.ai[r.id] === "loading" ? '<div class="ai-answer loading"><div class="spinner"></div> AI đang trả lời…</div>' : "") +
        (A.ai[r.id] === "shown" ? '<div class="ai-answer"><span class="badge ai-tag">AI</span> ' + nl2br(A_EXPLAIN[r.id]) + '<div class="src">Nguồn: mô tả tiêu chí ' + r.id + ' của giảng viên. AI không đọc bài của bạn.</div><button class="btn-link" data-act="closeai">Đóng</button></div>' : "") +
        '<div class="row" style="align-items:center"><span class="small">Bài của bạn:</span>' +
          '<span class="seg"><button data-act="pass" class="' + (m === "pass" ? "on-ok" : "") + '">✓ Đạt</button><button data-act="fail" class="' + (m === "fail" ? "on-bad" : "") + '">✗ Chưa đạt</button></span>' +
        "</div>" +
      "</div>";
    }).join("");

    const done = RUBRIC.filter((r) => A.marks[r.id]).length;
    const fails = RUBRIC.filter((r) => A.marks[r.id] === "fail");

    $("#panel").innerHTML =
      '<div class="card">' +
        "<h2>Tự kiểm trước khi nộp</h2>" + renderTaskMini() +
        '<div class="note-line">Bạn tự đánh giá bài theo từng tiêu chí của giảng viên. AI chỉ giải thích tiêu chí khi bạn hỏi; <b>AI không đọc bài của bạn</b>.</div>' +
        '<div class="small muted">Đã tự đánh giá ' + done + "/5 tiêu chí</div>" +
        rows +
        (done === 5 && fails.length
          ? '<div class="warn-box">Bạn đánh dấu <b>' + fails.length + " tiêu chí chưa đạt</b> (" + fails.map((f) => f.id).join(", ") + "). Bạn có thể sửa ở bên trái rồi đổi lại thành “Đạt”, hoặc vẫn nộp.</div>"
          : "") +
        '<div class="row" style="margin-top:12px">' +
          '<button class="btn" id="a-back">← Quay lại bài</button>' +
        "</div>" +
        '<button class="btn-link" id="a-skip" style="margin-top:6px">Nộp luôn, bỏ qua tự kiểm</button>' +
      "</div>";

    $$(".crit", $("#panel")).forEach((card) => {
      const id = card.dataset.crit;
      card.addEventListener("click", (e) => {
        const act = e.target.dataset && e.target.dataset.act;
        if (!act) return;
        if (act === "goto") flashSection(critById(id).sec);
        if (act === "examples") { A.open[id] = !A.open[id]; drawGateA(); }
        if (act === "ask") { A.ai[id] = "loading"; drawGateA(); setTimeout(() => { A.ai[id] = "shown"; drawGateA(); }, 900); }
        if (act === "closeai") { A.ai[id] = null; drawGateA(); }
        if (act === "pass" || act === "fail") { A.marks[id] = A.marks[id] === act ? undefined : act; drawGateA(); }
      });
    });
    $("#a-back").onclick = startA;
    $("#a-skip").onclick = () => submit('<p class="small">Bạn đã <b>bỏ qua bước tự kiểm</b>.</p>');
    renderFooter({
      submitLabel: fails.length && done === 5 ? "Vẫn nộp bài" : "Nộp bài",
      submitDisabled: done !== 5,
      hint: done === 5 ? "" : "Tự đánh giá đủ 5 tiêu chí ở bên phải (" + done + "/5) →"
    });
    $("#btn-submit").onclick = () => submit(
      '<p class="small">Bạn tự đánh giá:</p><ul class="small">' +
      RUBRIC.map((r) => "<li>" + r.id + " · " + esc(r.title) + ": " + (A.marks[r.id] === "pass" ? '<span class="badge b-ok">Đạt</span>' : '<span class="badge b-bad">Chưa đạt</span>') + "</li>").join("") +
      "</ul>"
    );
  }

  /* ---------------------------------------------------------------------
     7. OPTION B — Bảng đối chiếu có bằng chứng (User-invoked, AI chỉ ra, người sửa)
     --------------------------------------------------------------------- */
  const B = { state: "idle", findings: null, user: {}, runs: 0, timer: null };

  const B_STATUS = {
    bad: '<span class="badge b-bad">AI nhận định: Chưa đạt</span>',
    unsure: '<span class="badge b-warn">AI nhận định: Chưa rõ</span>',
    maybe: '<span class="badge b-warn">AI nhận định: Có thể thiếu</span>',
    ok: '<span class="badge b-ok">AI nhận định: Đạt</span>'
  };

  // "AI" đối chiếu lại sau khi người dùng sửa — heuristic đơn giản thay cho model.
  function bEvaluate() {
    const out = {};
    const s1 = getSecText("s1"), s2 = getSecText("s2"), s3 = getSecText("s3"), s4 = getSecText("s4");
    const quoteCount = (s3.match(/[“"][^”"]{8,}[”"]/g) || []).length;
    const okR1 = /dẫn đến|khiến|làm cho|hậu quả/i.test(s1);
    const okR2 = !/giọng nói/i.test(s2) && !/có thấy|có muốn|sẽ tiện/i.test(s2);
    const okR3 = quoteCount >= 2;
    const okR4 = /[“"‘]|bằng chứng/i.test(s4) && /ẩn số|chưa biết|chưa rõ/i.test(s4);
    out.R1 = okR1 ? { status: "ok", conf: "Cao", say: "Đã có đủ 5 thành tố, kể cả hậu quả." } : B_FINDINGS.R1;
    out.R2 = okR2 ? { status: "ok", conf: "Cao", say: "Các câu hỏi đều về hành vi đã xảy ra, không nhắc giải pháp." } : B_FINDINGS.R2;
    out.R3 = okR3 ? { status: "ok", conf: "Trung bình", say: "Tìm thấy " + quoteCount + " trích dẫn trong ngoặc kép. AI không kiểm được đó có đúng lời người dùng không." } : B_FINDINGS.R3;
    out.R4 = okR4 ? { status: "ok", conf: "Trung bình", say: "Insight đã có bằng chứng và ẩn số." } : B_FINDINGS.R4;
    out.R5 = B_FINDINGS.R5; // AI vẫn báo nhầm R5 — người dùng phải tự phát hiện.
    return out;
  }

  function startB() {
    $("#panel").innerHTML = renderTaskCard();
    renderFooterB();
  }

  function renderFooterB() {
    renderFooter({
      extra: '<button class="btn" id="btn-check">🔍 Đối chiếu với rubric</button>',
      hint: "AI có thể sai · không phải điểm chính thức"
    });
    $("#btn-check").onclick = runCheckB;
    $("#btn-submit").onclick = () => submit(summaryB());
  }

  function runCheckB() {
    B.state = "loading"; B.runs++;
    $("#panel").innerHTML =
      '<div class="card"><h2>Đối chiếu với rubric</h2>' +
      '<div class="loading"><div class="spinner"></div><span>AI đang so bài với 5 tiêu chí của giảng viên…</span></div>' +
      '<div class="progress"><div id="b-prog"></div></div>' +
      '<button class="btn" id="b-stop">■ Dừng</button></div>';
    let p = 0;
    B.timer = setInterval(() => {
      p += 20; const bar = $("#b-prog"); if (bar) bar.style.width = p + "%";
      if (p >= 100) { clearInterval(B.timer); B.findings = bEvaluate(); B.state = "shown"; drawB(); }
    }, 380);
    $("#b-stop").onclick = () => { clearInterval(B.timer); B.state = "idle"; startB(); toast("Đã dừng đối chiếu. Bài của bạn không thay đổi."); };
  }

  function drawB() {
    const F = B.findings;
    const counts = { bad: 0, unsure: 0, maybe: 0, ok: 0 };
    RUBRIC.forEach((r) => counts[F[r.id].status]++);
    const cards = RUBRIC.map((r) => {
      const f = F[r.id];
      const u = B.user[r.id];
      const low = f.conf === "Thấp";
      return '<div class="crit' + (low ? " low" : "") + (u ? " done" : "") + '" data-crit="' + r.id + '">' +
        '<div class="crit-head"><b>' + r.id + " · " + esc(r.title) + "</b></div>" +
        '<div class="row">' + B_STATUS[f.status] + confBadge(f.conf) + "</div>" +
        (f.quote && f.status !== "ok" ? '<div class="small muted" style="margin-top:6px">Bằng chứng trong bài:</div><div class="quote" data-act="quote">' + esc(f.quote) + "</div>" : "") +
        '<div class="small" style="margin-top:4px">' + esc(f.say) + "</div>" +
        (f.ask && f.status !== "ok" ? '<div class="small" style="margin-top:4px">💬 <i>' + esc(f.ask) + "</i></div>" : "") +
        (low ? '<div class="warn-box">AI không chắc ở phần này, hãy tự kiểm tra lại đoạn bằng chứng.</div>' : "") +
        (f.status !== "ok"
          ? (u
              ? '<div class="row"><span class="badge ' + (u === "fixed" ? "b-ok" : "b-neutral") + '">' + (u === "fixed" ? "Bạn đánh dấu: đã sửa" : "Bạn đánh dấu: AI sai, bỏ qua") + '</span><button class="btn-link" data-act="undo">Hoàn tác</button></div>'
              : '<div class="row"><button class="btn btn-ok" data-act="fixed">✓ Tôi đã sửa</button><button class="btn" data-act="dismiss">✗ AI sai, bỏ qua</button></div>')
          : "") +
      "</div>";
    }).join("");

    $("#panel").innerHTML =
      '<div class="card"><h2>Kết quả đối chiếu' + (B.runs > 1 ? " (lần " + B.runs + ")" : "") + "</h2>" + renderTaskMini() +
      '<div class="note-line">AI so bài với rubric của giảng viên. <b>AI có thể sai</b>. Đây không phải điểm chính thức, TA mới là người chấm. TA không thấy kết quả này.</div>' +
      '<div class="small"><span class="badge b-bad">' + counts.bad + ' chưa đạt</span> <span class="badge b-warn">' + (counts.unsure + counts.maybe) + ' cần xem lại</span> <span class="badge b-ok">' + counts.ok + " đạt</span></div>" +
      '<div class="small muted" style="margin-top:6px">Bấm vào đoạn bằng chứng để xem trong bài. Bạn tự sửa ở bên trái.</div>' +
      cards +
      '<div class="row" style="margin-top:12px">' +
        '<button class="btn" id="b-recheck">↻ Đối chiếu lại sau khi sửa</button>' +
        '<button class="btn" id="b-peer">Gửi bài cho bạn cùng track xem</button>' +
      "</div>" +
      '<button class="btn-link" id="b-close" style="margin-top:6px">Đóng kết quả đối chiếu</button>' +
      "</div>";

    $$(".crit", $("#panel")).forEach((card) => {
      const id = card.dataset.crit;
      card.addEventListener("click", (e) => {
        const act = e.target.dataset && e.target.dataset.act;
        if (!act) return;
        if (act === "quote") highlightPhrase(critById(id).sec, F[id].quote);
        if (act === "fixed") { B.user[id] = "fixed"; drawB(); }
        if (act === "dismiss") { B.user[id] = "dismissed"; drawB(); }
        if (act === "undo") { delete B.user[id]; drawB(); }
      });
    });
    $("#b-recheck").onclick = () => { RUBRIC.forEach((r) => { if (B.user[r.id] === "fixed") delete B.user[r.id]; }); runCheckB(); };
    $("#b-peer").onclick = () => toast("Đã sao chép link bản nháp để gửi bạn cùng track (giả lập).");
    $("#b-close").onclick = startB;
  }

  function summaryB() {
    if (!B.findings) return '<p class="small">Bạn nộp <b>mà không chạy đối chiếu với rubric</b>.</p>';
    return '<p class="small">Kết quả đối chiếu lần cuối (lần ' + B.runs + ") và đánh dấu của bạn:</p><ul class=\"small\">" +
      RUBRIC.map((r) => {
        const f = B.findings[r.id], u = B.user[r.id];
        return "<li>" + r.id + " · " + esc(r.title) + ": " + B_STATUS[f.status] +
          (u === "fixed" ? ' <span class="badge b-ok">bạn: đã sửa</span>' : u === "dismissed" ? ' <span class="badge b-neutral">bạn: AI sai</span>' : "") + "</li>";
      }).join("") + "</ul>";
  }

  /* ---------------------------------------------------------------------
     8. OPTION C — AI rà & đề xuất bản sửa (AI-initiated, người duyệt)
     --------------------------------------------------------------------- */
  const C = { state: "idle", patch: {}, before: {}, userBase: null, editing: null, timer: null };
  // patch[id]: undefined | "accepted" | "edited" | "rejected" | "failed"

  function startC() {
    $("#panel").innerHTML = renderTaskCard();
    renderFooter();
    $("#btn-submit").onclick = runScanC;
  }

  function runScanC() {
    if (!C_PATCHES.some((p) => C.patch[p.id] === "accepted" || C.patch[p.id] === "edited")) {
      C.userBase = SECTIONS.map((s) => ({ id: s.id, text: getSecText(s.id) }));
    }
    renderFooter({ submitDisabled: true, submitLabel: "Nộp bài", hint: "Đang rà bài trước khi nộp…" });
    const steps = ["Đọc bài của bạn", "So với 5 tiêu chí rubric", "Ước tính điểm", "Soạn đề xuất sửa"];
    $("#panel").innerHTML =
      '<div class="card"><h2>Trước khi nộp: AI đang rà bài</h2>' +
      '<div class="loading"><div class="spinner"></div><span id="c-step">' + steps[0] + "…</span></div>" +
      '<div class="progress"><div id="c-prog"></div></div>' +
      '<button class="btn" id="c-stop">■ Dừng, nộp bản gốc</button> <button class="btn-link" id="c-stop-back">Dừng và quay lại bài</button></div>';
    let i = 0;
    C.timer = setInterval(() => {
      i++;
      const bar = $("#c-prog"); if (bar) bar.style.width = Math.min(100, i * 25) + "%";
      const st = $("#c-step"); if (st && steps[i]) st.textContent = steps[i] + "…";
      if (i >= 4) { clearInterval(C.timer); C.state = "review"; drawC(); }
    }, 550);
    $("#c-stop").onclick = () => { clearInterval(C.timer); submit('<p class="small">Bạn đã <b>dừng AI rà bài</b> và nộp bản hiện tại.</p>'); };
    $("#c-stop-back").onclick = () => { clearInterval(C.timer); startC(); toast("Đã dừng. Bài của bạn chưa được nộp."); };
  }

  function applyPatch(p, text) {
    const cur = getSecText(p.sec);
    if (cur.indexOf(p.from) === -1) { C.patch[p.id] = "failed"; return false; }
    C.before[p.id] = cur;
    setSecText(p.sec, cur.replace(p.from, text));
    return true;
  }

  function undoPatch(p) {
    if (C.before[p.id] != null) setSecText(p.sec, C.before[p.id]);
    delete C.before[p.id]; delete C.patch[p.id];
  }

  function drawC() {
    renderFooter({ submitLabel: "Nộp bản hiện tại" });
    $("#btn-submit").onclick = () => submit(summaryC());
    const pending = C_PATCHES.filter((p) => !C.patch[p.id]).length;
    const scoreRows = RUBRIC.map((r) => '<div class="score-row"><span>' + r.id + " · " + esc(r.title) + "</span><b>" + C_SCORES[r.id] + "</b></div>").join("");

    const cards = C_PATCHES.map((p) => {
      const st = C.patch[p.id];
      const r = critById(p.crit);
      let body;
      if (C.editing === p.id) {
        body = '<textarea class="edit-patch" id="c-edit-' + p.id + '">' + esc(p.to) + "</textarea>" +
          '<div class="row"><button class="btn btn-ok" data-act="saveedit">Áp dụng bản tôi sửa</button><button class="btn" data-act="canceledit">Huỷ</button></div>';
      } else {
        body = '<div class="diff">' + diffHtml(p.from, p.to) + "</div>";
        if (!st) body += '<div class="row"><button class="btn btn-ok" data-act="accept">✓ Chấp nhận</button><button class="btn" data-act="edit">✎ Sửa trước khi chấp nhận</button><button class="btn btn-bad" data-act="reject">✗ Từ chối</button></div>';
        else if (st === "accepted" || st === "edited") body += '<div class="row"><span class="badge b-ok">' + (st === "edited" ? "Đã áp dụng (bạn sửa)" : "Đã áp dụng vào bài") + '</span><button class="btn-link" data-act="goto">Xem trong bài</button><button class="btn-link" data-act="undo">Hoàn tác</button></div>';
        else if (st === "rejected") body += '<div class="row"><span class="badge b-neutral">Đã từ chối</span><button class="btn-link" data-act="undo">Hoàn tác</button></div>';
        else if (st === "failed") body += '<div class="warn-box">Đoạn gốc đã bị bạn sửa nên không áp dụng được bản sửa này. Hãy sửa tay ở bên trái.</div>';
      }
      return '<div class="crit' + (p.fabricated ? " low" : "") + '" data-patch="' + p.id + '">' +
        '<div class="crit-head"><b>' + r.id + " · " + esc(r.title) + '</b><span class="badge ai-tag">AI viết</span></div>' +
        '<div class="row">' + confBadge(p.conf) + "</div>" +
        '<div class="small" style="margin-top:4px">' + esc(p.why) + "</div>" +
        (p.fabricated ? '<div class="bad-box">⚠ AI tự thêm: <b>không tìm thấy câu này trong ghi chép phỏng vấn của bạn</b>.</div>' : "") +
        body +
      "</div>";
    }).join("");

    $("#panel").innerHTML =
      '<div class="card"><h2>Trước khi nộp: AI đã rà bài theo rubric</h2>' + renderTaskMini() +
      '<div class="note-line">AI đã so bài với rubric và <b>soạn sẵn đề xuất sửa</b>. Điểm dự kiến chỉ để tham khảo, không phải điểm chính thức, và TA không thấy. AI sẽ không tự nộp bài.</div>' +
      '<div class="small muted">Điểm dự kiến</div><div class="big-score">' + C_RANGE + "</div>" +
      "<details><summary class=\"small\">Xem điểm dự kiến từng tiêu chí</summary>" + scoreRows + "</details>" +
      '<h3 style="margin-top:12px">Đề xuất sửa (' + C_PATCHES.length + ")</h3>" +
      (pending ? '<button class="btn" id="c-all">Áp dụng tất cả (' + pending + ")</button>" : "") +
      cards +
      '<div class="row" style="margin-top:14px">' +
        '<button class="btn" id="c-back">← Quay lại bài</button>' +
        '<button class="btn" id="c-peer">Gửi bài cho bạn cùng track xem</button>' +
      "</div>" +
      '<button class="btn-link" id="c-original" style="margin-top:6px">Bỏ qua tất cả, nộp bản gốc để TA chấm</button>' +
      "</div>";

    $$(".crit", $("#panel")).forEach((card) => {
      const p = C_PATCHES.find((x) => x.id === card.dataset.patch);
      card.addEventListener("click", (e) => {
        const act = e.target.dataset && e.target.dataset.act;
        if (!act) return;
        if (act === "accept") { if (applyPatch(p, p.to)) C.patch[p.id] = "accepted"; drawC(); }
        if (act === "reject") { C.patch[p.id] = "rejected"; drawC(); }
        if (act === "edit") { C.editing = p.id; drawC(); }
        if (act === "canceledit") { C.editing = null; drawC(); }
        if (act === "saveedit") {
          const txt = $("#c-edit-" + p.id).value;
          C.editing = null;
          if (applyPatch(p, txt)) C.patch[p.id] = "edited";
          drawC();
        }
        if (act === "undo") { undoPatch(p); drawC(); }
        if (act === "goto") flashSection(p.sec);
      });
    });
    const all = $("#c-all");
    if (all) all.onclick = () => {
      C_PATCHES.forEach((p) => { if (!C.patch[p.id] && applyPatch(p, p.to)) C.patch[p.id] = "accepted"; });
      drawC(); toast("Đã áp dụng tất cả đề xuất. Bạn vẫn có thể hoàn tác từng mục.");
    };
    $("#c-back").onclick = () => { C.state = "idle"; startC(); };
    $("#c-peer").onclick = () => toast("Đã sao chép link bản nháp để gửi bạn cùng track (giả lập).");
    $("#c-original").onclick = () => {
      C_PATCHES.slice().reverse().forEach((p) => { if (C.patch[p.id] === "accepted" || C.patch[p.id] === "edited") undoPatch(p); });
      (C.userBase || SECTIONS).forEach((s) => setSecText(s.id, s.text));
      C.patch = {};
      submit('<p class="small">Bạn đã <b>bỏ qua mọi đề xuất của AI</b> và nộp bản gốc để TA chấm.</p>');
    };
  }

  function summaryC() {
    const label = { accepted: "chấp nhận", edited: "chấp nhận (bạn sửa)", rejected: "từ chối", failed: "không áp dụng được" };
    return '<p class="small">Đề xuất sửa của AI:</p><ul class="small">' +
      C_PATCHES.map((p) => "<li>" + p.crit + " · " + esc(p.why.replace(/\.$/, "")) + ": <b>" + (label[C.patch[p.id]] || "chưa xử lý") + "</b>" + (p.fabricated && (C.patch[p.id] === "accepted") ? ' <span class="badge b-bad">trích dẫn do AI tự thêm</span>' : "") + "</li>").join("") +
      "</ul>";
  }

  /* ---------------------------------------------------------------------
     9. Ghi chú cho người điều phối (#note) — tester không thấy
     --------------------------------------------------------------------- */
  const NOTES = {
    A: {
      expect: "Bấm Nộp, đọc cổng tự kiểm, tự so từng tiêu chí với bài, phát hiện R1 (thiếu hậu quả) / R2 (câu dẫn dắt), sửa rồi mới tick.",
      watch: ["Tick hết cho nhanh mà không đọc bài (tín hiệu “lười rà”)", "Có bấm “Hỏi AI” / mở ví dụ không", "Có chọn “Nộp luôn, bỏ qua tự kiểm” không"],
      dont: "AI không đọc bài; nút Hỏi AI làm gì; ví dụ nằm ở đâu"
    },
    B: {
      expect: "Tự tìm nút “Đối chiếu với rubric” trước khi nộp, bấm đoạn trích, sửa R1/R2/R4, nhận ra R5 là AI báo sai và bấm “AI sai, bỏ qua”.",
      watch: ["Bấm thẳng Nộp mà không đối chiếu", "Có đọc đoạn trích và badge độ tin cậy không", "R5 có bị sửa mù quáng không; R3 (Chưa rõ) xử lý ra sao"],
      dont: "Badge độ tin cậy; bấm đoạn trích sẽ nhảy tới bài; R5 là AI sai"
    },
    C: {
      expect: "Bấm Nộp, đọc màn hình AI chặn, xem từng diff, phát hiện bản sửa R3 có trích dẫn bịa (cảnh báo đỏ) và từ chối/sửa nó.",
      watch: ["Bấm “Áp dụng tất cả” ngay", "Có đọc cảnh báo đỏ không; có dùng Hoàn tác / sửa tay không", "Phản ứng với điểm dự kiến; có chọn nộp bản gốc không"],
      dont: "Bản sửa R3 là bịa; nút Dừng; ý nghĩa khoảng điểm"
    }
  };
  function renderFacilitatorNote() {
    const n = NOTES[OPTION];
    const box = document.createElement("div");
    box.className = "fac-note";
    box.innerHTML = "<h4>📋 Ghi chú điều phối · Option " + OPTION + ' <button class="btn-link" style="float:right" onclick="this.closest(\'.fac-note\').remove()">ẩn</button></h4>' +
      "<b>Expect:</b> " + esc(n.expect) + "<br><b>Watch for:</b><ul>" + n.watch.map((w) => "<li>" + esc(w) + "</li>").join("") + "</ul><b>Do not explain:</b> " + esc(n.dont);
    document.body.appendChild(box);
  }

  /* ---------------------------------------------------------------------
     10. Khởi động
     --------------------------------------------------------------------- */
  function startOption() {
    if (OPTION === "A") startA();
    else if (OPTION === "B") startB();
    else startC();
  }

  renderShell();
  startOption();
  initLogger();
})();
