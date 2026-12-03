# Prototype Feedback Note — Nguyễn Đức Hải (2A202603943)

> ⏳ Điền **trong và ngay sau** phiên thử (Chặng 6). Kịch bản: [test-script.md](test-script.md).
> Ghi đúng **hành vi và lời nguyên văn**, không thêm suy đoán vào phần OBSERVED. **Không dùng AI để viết phiếu này.**

- **Người điều phối:** Nguyễn Đức Hải
- **Tester:** H01 (người đã phỏng vấn ngày 17) · Bối cảnh: gặp tại VinUni, cùng tham gia chương trình AI thực chiến
- **Thứ tự đã thử:** B → C → A · Thời gian phiên: 10h00 → 10h23
- **Context Question:** *"Gần đây bạn có từng gặp khó khăn khi kiểm tra xem bài lab của mình đã đủ các yêu cầu, checkpoint của đề trước khi nộp không?"*
  - Tester trả lời (nguyên văn): "Gần đây trước khi nộp bài, mình thường quên không kiểm tra lại phần đã làm mà bấm nộp luôn."

## 1. Quan sát theo từng phương án (Fact-First)

> Ghi chép tại chỗ của người điều phối. Hành vi nào không ghi rõ xảy ra ở phương án nào thì để ở cột **Chung**.

| Tiêu điểm | Option A | Option B | Option C | Chung (chưa ghi rõ phương án) |
|---|---|---|---|---|
| **First Action**: nhìn/bấm gì đầu tiên | | | | Nhìn vào đề bài → mở file README có sẵn và chỉnh sửa |
| **Hesitation**: dừng ở đâu, cau mày, đọc lại | | Dừng, chần chừ sau bước AI review (Đối chiếu với rubric) | | |
| **Evidence**: A: ví dụ/Hỏi AI? B: đoạn trích, R5 sai? C: diff, cảnh báo đỏ R3? | | | | Có mở nguồn trích dẫn, có đọc cảnh báo về câu trả lời của AI về bài làm |
| **Misunderstanding**: tưởng X nhưng thực tế Y | Nhầm lẫn các nút: tưởng câu giải thích của AI (Hỏi AI) là ví dụ mẫu | | | |
| **Help Needed**: số lần hỏi người điều phối + câu hỏi | Xem cột C | | **1 lần**, hỏi bấm vào đâu. Khi vào phương án C (và A), tester bấm luôn **Nộp bài** thì phản hồi mới hiện ra | Tổng: 1 lần |
| **Correction / Recovery**: sửa bài? Bỏ qua / Từ chối / Hoàn tác / nộp bản gốc? | Nộp bản gốc | Khi AI sai, tester tự chỉnh sửa luôn được. Cuối cùng vẫn nộp bản gốc | Nộp bản gốc | |
| **Kết quả nộp**: bản gốc hay đã sửa, mấy mục | Bản gốc | Bản gốc | Bản gốc | Nộp bản gốc ở cả 3 phương án |

**Câu nói đáng chú ý trong lúc thao tác (nguyên văn, ghi kèm phương án):**
- Không ghi lại được.

## 2. Phỏng vấn so sánh

| Câu hỏi | Tester trả lời (nguyên văn) |
|---|---|
| Chọn A, B hay C? Vì sao? | Chọn A vì A chỉ ra các lỗi và đưa ra gợi ý, chứ không tự sửa luôn. Lúc này người dùng học được nhiều hơn. *(theo trí nhớ người điều phối)* |
| Muốn tự làm khâu nào, giao AI khâu nào? | Không ghi lại được. |
| Còn lấn cấn điều gì ở phương án đã chọn? | Không ghi lại được. |

- **Selected Option:** Option A
- **Trade-offs** (sẵn sàng hy sinh gì để chọn phương án này): sẽ mất nhiều thời gian hơn *(theo trí nhớ người điều phối)*.
- **Counter-evidence** (điều làm nhóm "vỡ mộng"): Tester nộp **bản gốc ở cả 3 phương án**, kể cả ở B, nơi tester đã thấy AI sai và tự chỉnh. Có công cụ đối chiếu với rubric chưa đủ để người học sửa bài trước khi nộp. Tester cũng không chọn Option C (AI soạn sẵn bản sửa), tức là hướng solution directive gốc của nhóm, mà chọn Option A, phương án AI can thiệp ít nhất.

## 3. Bốn tầng tư duy

1. **OBSERVED** (chỉ thao tác và lời nguyên văn):
   - Thao tác đầu tiên: nhìn đề bài, rồi mở file README có sẵn và chỉnh sửa.
   - Ở Option B, dừng, chần chừ sau bước AI review.
   - Có mở nguồn trích dẫn và đọc cảnh báo về câu trả lời của AI về bài làm.
   - Ở Option A, nhầm lẫn các nút: tưởng câu giải thích của AI là ví dụ mẫu.
   - Hỏi người điều phối 1 lần (bấm vào đâu). Ở C (và A), tester bấm luôn Nộp bài thì phản hồi mới hiện.
   - Ở Option B, khi AI sai, tester tự chỉnh sửa luôn được.
   - Nộp bản gốc ở cả 3 phương án.
   - Chọn Option A ở phần phỏng vấn so sánh.
2. **INTERPRETED** (nhóm suy đoán nguyên nhân):
   - Tester đọc đề bài và README trước khi đụng tới AI, rồi chọn Option A. Có thể H01 muốn tự nắm bài và tự phán xét trước, chỉ dùng AI để hỏi lại. Điều này khớp với ngày 17: H01 hỏi bạn cùng track về hướng làm và chỉ nhờ AI chuốt câu từ.
   - Tester có mở nguồn trích dẫn và đọc cảnh báo, ở B còn tự chỉnh khi AI sai. Đây là dấu hiệu tester kiểm chứng chứ không tin AI mù quáng.
   - Nhầm câu giải thích của AI với ví dụ mẫu ở A: hai khối "Ví dụ do giảng viên viết" và "AI giải thích" nằm cạnh nhau, nhìn giống nhau, nên người dùng không phân biệt được nguồn.
   - Câu hỏi "bấm vào đâu" và việc ở C, A phải bấm Nộp bài thì phản hồi mới hiện cho thấy điểm bắt đầu chưa tự giải thích được. Người dùng không đoán được rằng nút Nộp là nơi kích hoạt bước kiểm tra.
   - Chần chừ sau bước AI review ở B: có thể tester chưa biết làm gì tiếp với bảng kết quả (sửa, bỏ qua hay nộp).
   - Nộp bản gốc ở cả 3 nghiêng về Pain B (ngại sửa, muốn nộp cho xong). Nhưng cũng có thể do bài fixture không phải bài của chính tester, nên không có động lực sửa thật.
3. **DECIDED, NEXT CHANGE** (đề xuất của mình): Ở Option A, phương án tester đã chọn, **tách hẳn câu giải thích của AI khỏi ví dụ của giảng viên**: khác màu nền, nhãn rõ "🤖 AI giải thích tiêu chí, không phải ví dụ mẫu, AI không đọc bài của bạn" đặt ở đầu khối, và chỉ mở một khối mỗi lần. Dữ kiện dẫn tới đề xuất: tester nhầm câu trả lời của AI là ví dụ mẫu ở chính phương án mình chọn.
4. **STILL UNPROVEN** (chưa đủ dữ liệu sau 1 người):
   - Lý do chọn A và trade-off (mất nhiều thời gian hơn) mới ghi theo trí nhớ người điều phối, chưa có lời nguyên văn của tester.
   - Nộp bản gốc là do hành vi thật (Pain B, áp lực thời gian) hay do bài fixture không phải bài của tester.
   - Tester có nhận ra cụ thể R5 là AI báo sai ở B và trích dẫn bịa ở R3 ở C không: ghi chép mới ghi chung là "có mở nguồn trích dẫn, đọc cảnh báo".
   - Một người chưa đủ để kết luận người học muốn AI tự trị ở mức thấp; cần đối chiếu với P01 và P02.

## Phụ lục: Nhật ký máy ghi

> Dán bản "Sao chép dạng Markdown" từ trang 📋 nhật ký của prototype vào đây.

Không có.
