# Prototype Feedback Note — Nguyễn Tuấn Phong (2A202603712)

> ⏳ Điền **trong và ngay sau** phiên thử (Chặng 6). Kịch bản: [test-script.md](test-script.md).
> Ghi đúng **hành vi và lời nguyên văn**, không thêm suy đoán vào phần OBSERVED. **Không dùng AI để viết phiếu này.**

- **Người điều phối:** Nguyễn Tuấn Phong
- **Tester:** P01 (người đã phỏng vấn ngày 17) · Bối cảnh: ……
- **Thứ tự đã thử:** A → B → C · Thời gian phiên: …… → ……
- **Context Question:** *"Gần đây bạn có từng gặp khó khăn khi kiểm tra xem bài lab của mình đã đủ các yêu cầu, checkpoint của đề trước khi nộp không?"*
  - Tester trả lời (nguyên văn): ……

## 1. Quan sát theo từng phương án (Fact-First)

> Ghi chép tại chỗ của người điều phối. Hành vi nào không ghi rõ xảy ra ở phương án nào thì để ở cột **Chung**.

| Tiêu điểm | Option A | Option B | Option C | Chung (chưa ghi rõ phương án) |
|---|---|---|---|---|
| **First Action**: nhìn/bấm gì đầu tiên | | | | Nhìn đề bài trước → thấy có file README sẵn → bấm luôn **Nộp bài** theo phản xạ |
| **Hesitation**: dừng ở đâu, cau mày, đọc lại | | | | Không chần chừ đáng kể, luồng nút rõ ràng |
| **Evidence**: A: ví dụ/Hỏi AI? B: đoạn trích, R5 sai? C: diff, cảnh báo đỏ R3? | | Có mở nguồn trích dẫn, bấm vào thì nhảy tới đúng câu trong bài | Đọc cảnh báo đỏ "AI tự thêm" → **không dám chấp nhận** | |
| **Misunderstanding**: tưởng X nhưng thực tế Y | Không nhầm: hiểu rõ AI chỉ giải thích tiêu chí, **không đọc bài** (giao diện có ghi rõ) | | Tưởng nút **"Áp dụng tất cả"** là nộp luôn | |
| **Help Needed**: số lần hỏi người điều phối + câu hỏi | Xem cột Chung | | Xem cột Chung | **1 lần**, hỏi "bấm đâu?". Ở C và A phải bấm **Nộp bài** thì bước review / tự kiểm mới hiện ra |
| **Correction / Recovery**: sửa bài? Bỏ qua / Từ chối / Hoàn tác / nộp bản gốc? | | Dùng nút **"AI sai, bỏ qua"** | Dùng nút **Hoàn tác** | AI sai thì tự sửa được ngay, không phải tải lại trang |
| **Kết quả nộp**: bản gốc hay đã sửa, mấy mục | | | | *(chưa ghi lại cụ thể)* |

**Câu nói đáng chú ý trong lúc thao tác (nguyên văn, ghi kèm phương án):**
- …… *(Phong bổ sung nếu có ghi được)*

## 2. Phỏng vấn so sánh

| Câu hỏi | Tester trả lời (nguyên văn) |
|---|---|
| Chọn A, B hay C? Vì sao? | Chọn **C** vì nhanh, có sẵn bản sửa; nhưng tự thấy C dễ làm mình lười đọc, bấm đại. B thì bắt mình tự rà kỹ hơn. *(theo ghi chép người điều phối, chưa có lời nguyên văn)* |
| Muốn tự làm khâu nào, giao AI khâu nào? | …… *(chưa ghi lại)* |
| Còn lấn cấn điều gì ở phương án đã chọn? | Ở C: dễ lười đọc, bấm đại. *(theo ghi chép người điều phối)* |

- **Selected Option:** Option C
- **Trade-offs** (sẵn sàng hy sinh gì để chọn phương án này): chọn C để nhanh và đỡ công, đổi lại hy sinh sự kỹ lưỡng — dễ bị lười đọc, bấm đại.
- **Counter-evidence** (điều làm nhóm "vỡ mộng"): chính tester tự nhận C — phương án AI soạn sẵn bản sửa, tức hướng solution gốc của nhóm — làm mình **dễ chấp nhận mà không đọc**, và thấy B (tự rà) bắt mình kỹ hơn. Mức tự trị cao của AI có nguy cơ khiến người học bấm theo quán tính.

## 3. Bốn tầng tư duy

1. **OBSERVED** (chỉ thao tác và lời nguyên văn):
   - Thao tác đầu tiên: nhìn đề bài, thấy README có sẵn, phản xạ bấm Nộp bài ngay.
   - Không chần chừ đáng kể giữa các bước; thấy luồng nút rõ ràng.
   - Ở B: mở nguồn trích dẫn, bấm vào thì nhảy tới đúng câu trong bài.
   - Ở C: đọc cảnh báo đỏ "AI tự thêm" và không dám chấp nhận bản sửa.
   - Ở A: hiểu rõ AI chỉ giải thích tiêu chí, không đọc bài.
   - Ở C: tưởng nút "Áp dụng tất cả" là nộp luôn.
   - Hỏi người điều phối 1 lần ("bấm đâu?"). Ở C và A, phải bấm Nộp bài thì bước review / tự kiểm mới hiện.
   - AI sai thì tự sửa được ngay: B dùng "AI sai, bỏ qua", C dùng Hoàn tác, không phải tải lại trang.
   - Chọn Option C ở phần phỏng vấn so sánh.
2. **INTERPRETED** (nhóm suy đoán nguyên nhân) — *bản nháp, Phong rà lại*:
   - Phản xạ bấm Nộp ngay cho thấy người học coi "nộp" là hành động mặc định, chưa quen dừng lại rà. Điều này khớp Pain B ngày 17 (lười kiểm tra lại bài).
   - Tester đọc cảnh báo đỏ ở C rồi không dám chấp nhận, và tự thấy C dễ khiến mình lười đọc: dấu hiệu tester có ý thức kiểm chứng nhưng cũng tự biết mình dễ bị cuốn theo bản AI soạn sẵn.
   - Nhầm "Áp dụng tất cả" là "Nộp luôn" ở C: nhãn nút chưa tách bạch giữa "áp dụng bản sửa vào bài" và "nộp bài".
   - Việc phải bấm Nộp thì bước kiểm mới hiện (ở A, C) khiến điểm bắt đầu chưa tự giải thích được — giống hệt điều H01 gặp.
3. **DECIDED, NEXT CHANGE** (đề xuất của mình) — *bản nháp, Phong rà lại*: Ở Option C, **tách bạch nút "Áp dụng bản sửa" khỏi hành động "Nộp bài"**, và buộc người học xem/đối chiếu diff trước khi áp dụng, để không bấm "Áp dụng tất cả" theo quán tính như nộp luôn. Dữ kiện dẫn tới đề xuất: tester tưởng "Áp dụng tất cả" là nộp luôn, và tự nhận C dễ làm mình lười đọc, bấm đại.
4. **STILL UNPROVEN** (chưa đủ dữ liệu sau 1 người):
   - Chưa có lời nguyên văn của tester cho lý do chọn C và các câu phỏng vấn so sánh.
   - Chưa ghi lại kết quả nộp cuối cùng (bản gốc hay đã sửa, ở mỗi phương án).
   - Một người chưa đủ để kết luận; cần đối chiếu với H01 và P02.

## Phụ lục: Nhật ký máy ghi

> Dán bản "Sao chép dạng Markdown" từ trang 📋 nhật ký của prototype vào đây.

Không có.
