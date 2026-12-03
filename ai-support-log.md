# AI Support Log — Nhóm SCP404 (Lab ngày 19)

| # | Ai dùng | Công cụ | Mục đích | Kết quả AI tạo ra | Phần nhóm đã tự chỉnh sửa / bác bỏ |
|---|---|---|---|---|---|
| 1 | Nguyễn Đức Hải | Claude Code (Claude Opus 5.5) | Đọc đề bài Lab ngày 19 trên LMS; soạn nháp Chặng 1–3 (Hypothesis Problem, 3 options, Comparison Contract, Distance Check, Human–AI Decision Table) từ Insight Summary và Solution Parking Lot ngày 17 | Bản nháp [three-option-design-sheet.md](three-option-design-sheet.md) và các mục 1–3 của README | *(Nhóm điền sau khi thảo luận: giữ/sửa/bỏ gì, vì sao)* |
| 2 | Nguyễn Đức Hải | Claude Code (Claude Opus 5.5) | Viết mã HTML/CSS/JS cho 3 micro-prototype; sinh dữ liệu mẫu (đề bài, rubric, bản nháp README có lỗi cài sẵn) và canned AI output, gồm 1 nhận định sai (B) và 1 trích dẫn bịa có cảnh báo (C) để thử phản ứng khi AI sai | Thư mục [prototype/](prototype/) | *(Nhóm điền sau khi bấm thử chéo)* |
| 3 | Nguyễn Tuấn Phong | Claude Code (Claude Opus 5.5) + Claude in Chrome | Bấm thử cả 3 prototype như một tester để tìm chỗ khó dùng; sửa lỗi giao diện trước khi test | Phát hiện và sửa: (1) A/C có 2 nút Nộp, nút ở chân trang bị khoá dù đã xong bước kiểm → gộp về nút chân trang; (2) khung Nhiệm vụ biến mất sau khi bấm Nộp → thêm dòng nhiệm vụ thu gọn ở đầu panel A/B/C; (3) dấu chấm bị gạch trong diff đề xuất R4 trông như lỗi chính tả → viết lại câu | *(Phong điền: giữ/bỏ đề xuất nào)* |
| 4 | Nguyễn Tuấn Anh | Google Antigravity | Rà soát checklist các chặng Lab ngày 19; đối chiếu mã nguồn Option C với bản thiết kế Human–AI và sửa lỗi đường thoát / khôi phục bản nháp | Phát hiện và sửa ở Option C (`prototype/assets/app.js`): (1) bổ sung nút đường thoát *"Gửi bài cho bạn cùng track xem"* khớp với thiết kế Chặng 2; (2) lưu bản nháp trước khi AI rà (`C.userBase`) để khi bấm *"Bỏ qua tất cả, nộp bản gốc"* không làm mất phần người dùng đã tự sửa thủ công trước đó | *(Tuấn Anh điền: giữ/bỏ đề xuất nào)* |

**Không dùng AI cho:** trích dẫn tester, quan sát hành vi, Feedback Notes, phần đóng góp cá nhân và bài học. Các phần này do từng thành viên tự ghi sau phiên thử.

> Lưu ý: các trích dẫn của P01/H01/P02 trong Chặng 1 được **sao chép nguyên văn** từ transcript ngày 17, AI không viết lại. Trích dẫn trong bản nháp mẫu của prototype (người dùng "M.") là **dữ liệu giả lập**, không phải dữ liệu phỏng vấn thật.
