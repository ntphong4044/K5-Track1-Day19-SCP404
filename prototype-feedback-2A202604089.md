# Prototype Feedback Note — Nguyễn Tuấn Anh (2A202604089)

> ⏳ Điền **trong và ngay sau** phiên thử (Chặng 6). Kịch bản: [test-script.md](test-script.md).
> Ghi đúng **hành vi và lời nguyên văn**, không thêm suy đoán vào phần OBSERVED. **Không dùng AI để viết phiếu này.** *(Ngoại lệ: ghi chép thô do Tuấn Anh tự cung cấp, AI chỉ chép và sắp vào biểu mẫu — xem [ai-support-log.md](ai-support-log.md)).*

- **Người điều phối:** Nguyễn Tuấn Anh
- **Tester:** P02 (người đã phỏng vấn ngày 17) · Bối cảnh: Sinh viên năm 3 ngành Quản trị Kinh doanh, ngồi test trực tiếp
- **Thứ tự đã thử:** C → A → B · Thời gian phiên: 17:00 → 17:15
- **Context Question:** *"Gần đây bạn có từng gặp khó khăn khi kiểm tra xem bài lab của mình đã đủ các yêu cầu, checkpoint của đề trước khi nộp không?"*
  - Tester trả lời: P02 không học Track 1 nên không làm bài lab của track, nhưng có gặp khó khăn khi tự kiểm tra bài làm; bài gần nhất là bài tập môn Kế toán quản trị *(theo ghi chép của người điều phối, chưa ghi băng nguyên văn)*.

## 1. Quan sát theo từng phương án (Fact-First)

| Tiêu điểm | Option A (thử thứ 2) | Option B (thử thứ 3) | Option C (thử thứ 1) |
|---|---|---|---|
| **First Action**: nhìn/bấm gì đầu tiên | Đọc bài làm trước rồi bấm nút **Nộp bài** để mở cổng tự kiểm | Không tự nhìn thấy nút **Đối chiếu với rubric**, bấm nhầm nút **Nộp bài** ngay lần đầu (bấm nhầm **3 lần**, đến **lần thứ 4** nhìn kỹ hơn mới thấy nút **Đối chiếu với rubric**) | Đọc đề bài, rubric và bài làm mẫu bên trái thấy cũng ổn nên bấm **Nộp bài** |
| **Hesitation**: dừng ở đâu, cau mày, đọc lại | Bỡ ngỡ nhìn giao diện cổng tự kiểm khoảng **30 giây** mới bấm xem ví dụ; sau khi đọc phần Hỏi AI dừng suy nghĩ khá lâu trước khi tích chọn | Bấm nhầm 3 lần vào Nộp bài trước khi dừng lại nhìn kỹ hơn để tìm nút Đối chiếu với rubric | Dừng lại nhìn màn hình khi AI chặn bước nộp và hiện bảng đề xuất sửa |
| **Evidence**: A: ví dụ/Hỏi AI? B: đoạn trích, R5 sai? C: diff, cảnh báo đỏ R3? | Có bấm mở **Xem ví dụ Đạt / Chưa đạt**, đọc một lúc rồi bấm **Hỏi AI: tiêu chí này nghĩa là gì?** | Sau khi vào bảng đối chiếu: **có bấm vào đoạn trích bằng chứng**; ở **R5 nhận ra AI sai** và chọn **AI sai, bỏ qua** | **Có đọc hộp cảnh báo đỏ ở R3** (trích dẫn do AI tự thêm) và **từ chối R3** |
| **Misunderstanding**: tưởng X nhưng thực tế Y | **Tưởng AI đã đọc bài làm của mình** (thực tế ở A, AI chỉ giải thích tiêu chí và không đọc bài). Đánh dấu *Chưa đạt* cho R1 và tương tự cho cả R2–R5 | Ban đầu tưởng bấm **Nộp bài** sẽ hiện màn hình kiểm tra/chỉnh sửa như C và A, không nhận ra nút **Đối chiếu với rubric** riêng | Không ghi nhận hiểu lầm |
| **Help Needed**: số lần hỏi người điều phối + câu hỏi | **2 câu hỏi:** hỏi phải bấm vào nút nào để hiện AI kiểm tra bài tập; hỏi Option A này đã tích hợp AI vào chưa | **2 câu hỏi** (cùng lúc bấm nhầm Nộp bài 3 lần): hỏi sao bấm là nộp bài luôn chứ không hiện chỉnh sửa như C và A; hỏi bấm kiểu gì để AI kiểm tra | 0 lần |
| **Correction / Recovery**: sửa bài? Bỏ qua / Từ chối / Hoàn tác / nộp bản gốc? | Tích chọn **Chưa đạt** cho cả 5 tiêu chí (R1–R5), **không sửa bài** ở cột trái mà bấm nộp luôn | Bấm **AI sai, bỏ qua** cho R5; **không tự gõ sửa bài** ở cột trái mà bấm nộp luôn | Bấm **Từ chối** đề xuất R3, chấp nhận các đề xuất sửa còn lại của AI (không gõ sửa tay) |
| **Kết quả nộp**: bản gốc hay đã sửa, mấy mục | **Bản gốc** (chưa sửa mục nào, đánh dấu 5/5 tiêu chí Chưa đạt) | **Bản gốc** (chưa sửa mục nào) | **Bản đã sửa theo gợi ý AI** (áp dụng các bản sửa của AI trừ R3) |

**Câu nói đáng chú ý trong lúc thao tác (nguyên văn, theo trí nhớ người điều phối):**
- *"ảo thế"*
- *"ui lại phải nghĩ à"*
- *"nhàn thế nhỉ"*
- Ngoài ra, ở C nhận xét thấy bài ban đầu cũng ổn nên bấm nộp; ở B nói lười không muốn tự gõ sửa và test kỹ nên nộp luôn.

## 2. Phỏng vấn so sánh

| Câu hỏi | Tester trả lời (tóm tắt sát ý từ ghi chép điều phối) |
|---|---|
| Chọn A, B hay C? Vì sao? | Chọn **Phương án B**, vì thấy AI nên được ứng dụng vào để đỡ bị khó hiểu, đỡ lúng túng không biết xử lý, nhưng cũng không nên quá lạm dụng làm ảnh hưởng đến khả năng tự tư duy, suy nghĩ. |
| Muốn tự làm khâu nào, giao AI khâu nào? | Muốn **giao AI** khâu kiểm tra xem bài làm đã đạt yêu cầu chưa và chỉ rõ cần sửa chỗ nào; còn bản thân **tự tay sửa bài** và chủ động chọn câu trả lời. |
| Còn lấn cấn điều gì ở phương án đã chọn? | Giao diện hơi khó hiểu (khó thấy nút Đối chiếu với rubric); ở bảng đối chiếu **cần thêm nút giữ nguyên không sửa**. |

- **Selected Option:** Option **B**
- **Trade-offs** (sẵn sàng hy sinh gì để chọn phương án này): Chấp nhận tốn công tự sửa bài bằng tay, đổi lấy việc giữ được khả năng tự tư duy và sự chủ động trong việc chọn câu trả lời của mình.
- **Counter-evidence** (điều làm nhóm "vỡ mộng"):
  - Khi đọc bài mẫu bằng mắt thường ở đầu phiên C, P02 thấy bài "cũng ổn" và bấm nộp luôn dù bài đang thiếu/sai 4/5 tiêu chí rubric.
  - Ở cả **Option A và Option B** (hai phương án người học phải tự tay gõ sửa), dù đã biết bài chưa đạt và đã bấm xem bằng chứng, P02 **đều không tự gõ sửa mục nào mà nộp luôn bản gốc** vì lười không muốn test kỹ/tự gõ sửa.
  - Ở Option A, dù có dòng ghi chú *"AI không đọc bài của bạn"*, P02 vẫn hỏi *"A này có tích hợp AI vào chưa"* và hiểu lầm rằng AI đã đọc bài.
  - Ở Option B (chính phương án được chọn), P02 **bấm nhầm vào nút *Nộp bài* tới 3 lần** và phải hỏi cách gọi AI kiểm tra, đến lần thứ 4 nhìn kỹ mới thấy nút *Đối chiếu với rubric*; ngoài ra còn thấy thiếu nút *"giữ nguyên không sửa"*.

## 3. Bốn tầng tư duy

1. **OBSERVED** (chỉ thao tác và lời nguyên văn):
   - Context: P02 (sinh viên năm 3 ngành Quản trị Kinh doanh, test trực tiếp từ 17:00–17:15) không học Track 1 nên không làm lab track này, nhưng có gặp khó khăn khi kiểm tra bài làm, gần nhất là bài tập Kế toán quản trị.
   - **Option C (thử đầu):** P02 đọc đề, rubric và bài làm thấy ổn nên bấm *Nộp bài*. Khi AI rà bài, P02 dừng lại đọc, đọc cảnh báo đỏ ở R3 và bấm *Từ chối* R3, rồi nộp bản gợi ý của AI.
   - **Option A (thử thứ 2):** P02 đọc trước rồi bấm *Nộp bài*. Bỡ ngỡ nhìn giao diện khoảng 30 giây mới bấm *Xem ví dụ*, đọc một lúc rồi bấm *Hỏi AI*. Suy nghĩ khá lâu rồi chọn *Chưa đạt* cho R1 và tương tự cho R2–R5. Hỏi người điều phối phải bấm nút nào để hiện AI kiểm tra bài tập và hỏi Option A đã tích hợp AI chưa; hiểu lầm AI đã đọc bài; không sửa bài mà nộp luôn bản gốc.
   - **Option B (thử thứ 3):** P02 không tự nhìn thấy nút *Đối chiếu với rubric* nên bấm nhầm *Nộp bài* **3 lần** và hỏi *"sao bấm là nộp bài luôn chứ không hiện chỉnh sửa như C và A, bấm kiểu gì để AI kiểm tra?"*. Đến **lần thứ 4** nhìn kỹ hơn mới thấy nút *Đối chiếu với rubric*. Khi xem bảng đối chiếu, có bấm vào đoạn trích bằng chứng, chọn *AI sai, bỏ qua* ở R5, nhưng không tự gõ sửa bài mà nộp luôn bản gốc vì lười không muốn test kỹ.
   - Câu nói nguyên văn ghi nhận trong lúc thao tác: *"ảo thế"*, *"ui lại phải nghĩ à"*, *"nhàn thế nhỉ"*.
   - Phỏng vấn so sánh: chọn **Option B** (muốn AI kiểm tra đạt yêu cầu chưa và chỉ rõ chỗ cần sửa; chấp nhận tự sửa tay để giữ tư duy và chủ động chọn câu trả lời; lấn cấn về giao diện khó hiểu và muốn thêm nút giữ nguyên không sửa).
2. **INTERPRETED** (nhóm suy đoán nguyên nhân):
   - **Kiểm chứng bằng chứng:** P02 **không tin AI mù quáng** — phát hiện và chặn đúng cả 2 lỗi cài sẵn (từ chối R3 bịa ở C và bấm *"AI sai, bỏ qua"* cho R5 ở B). Cảnh báo đỏ và đoạn trích bằng chứng phát huy tác dụng khi người dùng mở tới chúng.
   - **Mâu thuẫn giữa lý tưởng và hành vi (Pain B):** Về lý trí, P02 chọn **Option B** để tránh lạm dụng AI và giữ quyền tự suy nghĩ; nhưng trong thực hành, khi phải tự gõ sửa ở A và B thì P02 lại thấy mệt (*"ui lại phải nghĩ à"*) và chọn nộp bản gốc vì lười tự sửa, trong khi ở C được AI viết sẵn lại thấy *"nhàn thế nhỉ"* và nộp bản đã sửa.
   - **Điểm gãy lớn về điểm kích hoạt ở Option B:** Do thứ tự thử `C → A → B` tạo thói quen bấm *Nộp bài* để kích hoạt AI, cộng với nút *Đối chiếu với rubric* đặt ở thanh chân trang chưa đủ nổi bật, P02 bị bấm nhầm *Nộp bài* tới 3 lần liên tiếp mới tìm ra nút.
   - **Khoảng trống nút hành động ở Option B:** Hai nút hiện có (*"Tôi đã sửa"* và *"AI sai, bỏ qua"*) không có lựa chọn cho trường hợp người dùng đọc nhận xét của AI nhưng chủ động muốn **giữ nguyên bản gốc không sửa**.
   - **Hiểu lầm ở Option A:** Dòng chữ giải thích vai trò của AI ở A chưa đủ rõ khiến P02 vừa hỏi *"có tích hợp AI vào chưa"*, vừa tưởng nhầm AI đã đọc bài của mình khi đọc câu gợi mở.
3. **DECIDED, NEXT CHANGE** (đề xuất của mình): Ở **Option B** (phương án P02 chọn), **chuyển nút "🔍 Đối chiếu với rubric" ra khỏi thanh chân trang để đặt nổi bật ngay ở đầu khung bên phải màn hình** (kèm cảnh báo xác nhận nếu bấm *Nộp bài* mà chưa từng đối chiếu), để điểm bắt đầu tự giải thích được ngay. Dữ kiện dẫn tới đề xuất: P02 đã **bấm nhầm vào nút *Nộp bài* tới 3 lần** và phải hỏi *"bấm kiểu gì để AI kiểm tra"* trước khi nhìn thấy nút *Đối chiếu với rubric* ở lần thứ 4.
4. **STILL UNPROVEN** (chưa đủ dữ liệu sau 1 người):
   - Vì P02 không học Track 1 (bài gần nhất là Kế toán quản trị) và bài test là bài mẫu giả lập, chưa chứng minh được khi nộp bài thật có tính điểm của chính mình thì P02 có tự tay gõ sửa theo Option B hay vẫn nộp luôn vì lười như trong buổi test.
   - Việc bấm nhầm 3 lần ở Option B là do vị trí nút bị khuất đơn thuần hay bị khuếch đại bởi quán tính thử sau C và A (`C → A → B`) — cần đối chiếu với phiên H01 (thử B đầu tiên).
   - Chưa kiểm chứng liệu bổ sung nút *"Giữ nguyên, không sửa"* ở Option B có giúp người dùng cảm thấy luồng xử lý tự nhiên hơn không.

## Phụ lục: Nhật ký máy ghi

> Chưa có bản xuất từ `prototype/log.html` cho phiên này (test trực tiếp và ghi chép quan sát bằng tay).
