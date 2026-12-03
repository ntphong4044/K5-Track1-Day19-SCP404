# K5-Track1-Day19-SCP404

Lab ngày 19: Prototype Interview. Danh sách thành viên: [TEAM.md](TEAM.md).

| Tài liệu | Nội dung |
|---|---|
| [three-option-design-sheet.md](three-option-design-sheet.md) | Chặng 1–4: Hypothesis Problem, Comparison Contract, Distance Check, Human–AI Decision Table, Prototype Annotation |
| [prototype-link.md](prototype-link.md) | Link 3 micro-prototype A/B/C |
| [test-script.md](test-script.md) | Chặng 5: kịch bản test, Observation Focus, checklist điều phối |
| `prototype-feedback-<mã học viên>.md` | Phiếu ghi phiên thử của từng thành viên (Chặng 6) |
| [group-feedback-synthesis.md](group-feedback-synthesis.md) | Tổng hợp 3 phiên và Next Change (Chặng 6) |
| [ai-support-log.md](ai-support-log.md) | Nhật ký dùng AI |

---

## 1. Case của nhóm

**Case 1: AI Tutor, chấm nhanh bài nộp** *(giữ nguyên từ ngày 17, [repo ngày 17](https://github.com/ntphong4044/K5-Track1-Day17-SCP404))*

> Trên trang học có AI Tutor ở cột bên cạnh. Khi học viên bấm "Nộp bài", AI Tutor dùng bài làm, đề bài và rubric của giảng viên để: (1) Chấm sơ bộ theo từng tiêu chí của rubric, (2) Đánh dấu những chỗ chưa đạt ngay trong bài, (3) Gợi ý cách sửa cho từng chỗ, (4) Cho học viên chọn sửa rồi nộp lại, hoặc giữ bản đã nộp để TA chấm.

---

## 2. Hypothesis Problem

> Khi **vừa làm xong bản đầu của một bài lab/bài tập mở có nhiều checkpoint, chấm theo rubric định tính, và chuẩn bị nộp lên LMS trước deadline**, **học viên các khoá học thực chiến có bài lab chấm theo rubric** gặp khó khi **rà soát để chắc chắn bài đã đáp ứng đủ từng checkpoint/tiêu chí và đi đúng hướng người chấm kỳ vọng**, bởi vì **bài có quá nhiều yêu cầu để tự dò bằng mắt, người viết bị quen mắt và ngại rà lại thủ công, còn AI bên ngoài không gắn với rubric của bài nên chủ yếu chỉ chuốt câu từ**, dẫn đến **phải xoay xở qua nhiều kênh (AI ngoài, rồi hỏi bạn cùng track) mà lúc bấm nộp vẫn không chắc bài đã đủ, và có nguy cơ sót yêu cầu, bị trừ điểm mà lẽ ra tự sửa được**.

- **Bằng chứng ngày 17:** P01: *"Mình không thể nào mà tự đọc lại và kiểm soát lại được hết. Thế nên là mình đã nhờ AI…"*. H01: *"hỏi các bạn cùng track… hướng làm của mình đang đúng chưa và cũng nhờ AI review lại câu từ"*. P02: *"làm bài xong thì mình rất là lười kiểm tra lại bài"*.
- **Ẩn số buổi thử hôm nay cần trả lời:** khi có cách đối chiếu bài với rubric ngay lúc nộp, người học có thật sự dừng lại để đọc và sửa không? Họ chọn mức tự trị nào của AI, và có kiểm tra bằng chứng không?
- **Ẩn số vẫn giữ lại (hôm nay không thử được):** workaround hiện tại có thật sự làm sót tiêu chí và khiến bị trừ điểm không. Ngày 17 chưa có ai kể một lần bị trừ điểm cụ thể.

Chi tiết và bảng bằng chứng: [three-option-design-sheet.md › Chặng 1](three-option-design-sheet.md#chặng-1--khoá-giả-thuyết-từ-insight-summary).

---

## 3. Three Solution Options

Ba option dùng chung **một bài lab mẫu, một rubric 5 tiêu chí và một bản nháp README** có 4 chỗ chưa đạt có chủ đích. Chúng chỉ khác nhau ở khoảnh khắc từ lúc quyết định nộp đến lúc bài được gửi đi.

| | **A: Tự kiểm theo rubric** | **B: Bảng đối chiếu có bằng chứng** | **C: AI rà và đề xuất bản sửa** |
|---|---|---|---|
| Mức tự trị | Thấp, User-led | Trung bình, Co-creation | Cao, AI-initiated with review |
| Cơ chế | Bấm Nộp thì hiện cổng tự kiểm. **Người học tự phán xét** từng tiêu chí, có ví dụ Đạt/Chưa đạt. AI chỉ giải thích tiêu chí khi được hỏi và **không đọc bài**. | Người học tự bấm "Đối chiếu với rubric". **AI phán xét** từng tiêu chí, kèm đoạn trích bằng chứng và độ tin cậy. **Người học tự sửa**, đánh dấu "Đã sửa" hoặc "AI sai". | Bấm Nộp thì **AI tự chặn lại để rà**, ước điểm và **viết sẵn bản sửa** (diff). Người học Chấp nhận / Sửa / Từ chối / Hoàn tác, hoặc nộp bản gốc để TA chấm. |
| AI sai có chủ đích | (không có, vì AI không phán xét bài) | Báo nhầm R5 "có thể thiếu" (độ tin cậy thấp) | Bản sửa R3 **chứa trích dẫn do AI bịa** (có cảnh báo đỏ) |
| Đánh đổi chính | Toàn quyền và hiểu rubric hơn, nhưng tốn công và vẫn bị điểm mù quen mắt | Bao phủ đủ, có bằng chứng, nhưng phải đọc nhiều và dễ tin AI khi AI sai | Ít công nhất, nhưng học ít và dễ chấp nhận mù quáng nội dung AI viết |
| Prototype | [option-a.html](prototype/option-a.html) | [option-b.html](prototype/option-b.html) | [option-c.html](prototype/option-c.html) |

**Chạy online:** https://ntphong4044.github.io/K5-Track1-Day19-SCP404/prototype/ · Thứ tự luân phiên: [prototype-link.md](prototype-link.md). Comparison Contract, Distance Check và Human–AI Decision Table đầy đủ: [three-option-design-sheet.md](three-option-design-sheet.md).

---

## 4. Đóng góp của từng thành viên

> ⚠️ Mỗi thành viên **tự viết** đoạn của mình. Theo quy tắc lab, AI không được viết hộ phần đóng góp cá nhân.

### Nguyễn Tuấn Phong (2A202603712): phụ trách Option A

Thử chéo 3 prototype, phát hiện và sửa lỗi giao diện (gộp nút Nộp trùng, giữ dòng nhiệm vụ, sửa diff R4). Điều phối phiên test với P01, ghi phiếu quan sát 7 hành vi và phỏng vấn so sánh.

### Nguyễn Đức Hải (2A202603943): phụ trách Option B

Hoàn thành Chặng 1, 2, 3, 4.

### Nguyễn Tuấn Anh (2A202604089): phụ trách Option C

Phụ trách rà soát Option C, sửa đường thoát và bảo toàn bản nháp trong app.js, test trực tiếp với P02 và tổng hợp Chặng 6

---

## 5. Dữ liệu kiểm thử & Bài học

> Kịch bản và 7 hành vi quan sát (Chặng 5): [test-script.md](test-script.md).
>
> Với Hypothesis Problem này, nhóm đã thử 3 hướng (A/B/C) với P01, H01 và P02. Cả 3 người thử đều xem trích dẫn/cảnh báo khi kiểm tra bài (P01 và P02 chặn được trích dẫn bịa ở C; P02 phát hiện R5 AI sai ở B), nhưng **3/3 người đều vướng ở điểm bắt đầu kích hoạt bước kiểm tra** và H01, P02 đều nộp bản gốc ở các phương án phải tự gõ sửa (A, B), nên vòng sau nhóm sẽ sửa điểm bắt đầu kích hoạt kiểm tra bài. *(Chưa kết luận giải pháp đã được chứng minh).*

| Tester | Người điều phối | Thứ tự | Phiếu ghi |
|---|---|---|---|
| P01 | Nguyễn Tuấn Phong | A → B → C | [prototype-feedback-2A202603712.md](prototype-feedback-2A202603712.md) |
| H01 | Nguyễn Đức Hải | B → C → A | [prototype-feedback-2A202603943.md](prototype-feedback-2A202603943.md) |
| P02 | Nguyễn Tuấn Anh | C → A → B | [prototype-feedback-2A202604089.md](prototype-feedback-2A202604089.md) |

- **Tổng hợp 3 phiên:** [group-feedback-synthesis.md](group-feedback-synthesis.md)
- **Next Change:** Làm rõ điểm bắt đầu kích hoạt bước kiểm tra bài (đưa nút kiểm tra lên đầu khung bên phải, tách khỏi nút *Nộp bài* ở chân trang) — dựa trên việc 3/3 người đều hỏi *"bấm đâu?"* hoặc bấm nhầm *Nộp bài* 3 lần ở B.
- **Still Unproven:** Người học có tự sửa bài khi làm bài thật tính điểm hay không (H01 và P02 đều nộp bản gốc ở A/B); mức tự trị nào phù hợp nhất (P01 chọn C, P02 chọn B, H01 chọn A); thiếu nhật ký máy ghi và lời nguyên văn đầy đủ ở các phiên.

---

## 6. AI Support Log

Chi tiết: [ai-support-log.md](ai-support-log.md).

| Ai dùng | Công cụ | AI hỗ trợ khâu nào | Nhóm đã sửa/bác bỏ gì |
|---|---|---|---|
| Nguyễn Đức Hải | Claude Code | Đọc đề bài lab trên LMS; soạn nháp Chặng 1–3 từ Insight Summary ngày 17; viết mã HTML/CSS/JS cho 3 micro-prototype, dữ liệu mẫu và canned AI output | Chặng 1–3: Hải kiểm tra, sửa câu từ chưa chuẩn cho tự nhiên hơn. Prototype: Tuấn Phong và Tuấn Anh sửa sau khi bấm thử chéo. Phiếu ghi của Hải: AI chép ghi chép và soạn cùng mục INTERPRETED / DECIDED, Hải kiểm tra và sửa lại câu từ. |
| Nguyễn Tuấn Phong | Claude Code + Claude in Chrome | Bấm thử 3 prototype tìm chỗ khó dùng và sửa lỗi giao diện trước khi test | Giữ cả 3 bản sửa giao diện, không bỏ đề xuất nào. Phiếu ghi: AI chép quan sát vào bảng và soạn nháp INTERPRETED / DECIDED; Phong đã rà lại và sửa câu từ. |
| Nguyễn Tuấn Anh | Google Antigravity | Rà soát checklist nộp bài; kiểm tra chéo mã nguồn Option C và sửa lỗi đường thoát / khôi phục bản nháp; chép ghi chép thực tế P02 vào phiếu và tổng hợp bảng đối chiếu Chặng 6 | Tuấn Anh đã rà lại và giữ cả 2 phần sửa ở Option C (nút hỏi bạn cùng track và C.userBase), tự viết phần đóng góp cá nhân và kiểm tra lại dữ kiện P02. |
