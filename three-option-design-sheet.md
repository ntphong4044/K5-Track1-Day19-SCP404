# Three-Option Design Sheet — Nhóm SCP404 (Lab ngày 19)

**Case:** Case 1 — AI Tutor: Chấm nhanh bài nộp *(giữ nguyên từ ngày 17)*
**Đầu vào ngày 17:** [Insight Summary, Hypothesis Brief, Conversation Guide, Solution Parking Lot](https://github.com/ntphong4044/K5-Track1-Day17-SCP404/blob/main/README.md) · Practice Notes: [P01](https://github.com/ntphong4044/K5-Track1-Day17-SCP404/blob/main/interview/2A202603712-notes.md) · [H01](https://github.com/ntphong4044/K5-Track1-Day17-SCP404/blob/main/interview/2A202603943-notes.md) · [P02](https://github.com/ntphong4044/K5-Track1-Day17-SCP404/blob/main/interview/2A202604089-notes.md)

---

## Chặng 1 — Khoá giả thuyết từ Insight Summary

### 1.1. Đọc lại Insight Summary ngày 17

Ba insight của ngày 17 (rút gọn):

1. Bài có nhiều checkpoint hoặc làm trong thời gian gấp thì người học khó tự rà hết, hoặc ngại rà thủ công, nên tìm tới AI bên ngoài để kiểm tra trước khi nộp (P01, P02).
2. AI chung chung bên ngoài chưa đủ để yên tâm về **hướng làm**, nên người học còn hỏi chéo bạn cùng lớp/cùng track trước khi chốt bài (H01, P02).
3. Vấn đề gay gắt hay không tuỳ dạng bài. Bài tính toán có đáp số cố định thì workaround đủ dùng (P02). Bài lab/báo cáo mở chấm theo rubric định tính mới là vùng còn bỏ ngỏ.

Kết luận ngày 17 về giả thuyết: **chưa đủ bằng chứng**. Đã xác nhận người học khó tự rà và có workaround. **Chưa có** bằng chứng về hậu quả mất điểm và việc phản hồi đến muộn.

**Insight làm điểm tựa cho prototype hôm nay:** Insight 1 và 2, gộp lại. Người học đã chủ động kiểm tra trước khi nộp nhưng phải ghép nhiều kênh (AI ngoài để chuốt câu từ, bạn bè để xác nhận hướng làm), vì không kênh nào đối chiếu trực tiếp với **rubric/checkpoint của chính bài đó**. Insight 3 dùng để thu hẹp phạm vi: prototype chỉ dùng **bài lab mở chấm theo rubric định tính**, không dùng bài tính toán.

**Ẩn số muốn buổi thử prototype trả lời:**
- Khi có một cách đối chiếu bài với rubric ngay lúc nộp, người học có thực sự **dừng lại đọc và sửa bài** không, hay vẫn nộp luôn? *(Phân định Pain A với Pain B: "lười rà" và áp lực deadline.)*
- Người học muốn giữ quyền phán xét ở mức nào: tự đánh giá, để AI đánh giá kèm bằng chứng, hay để AI sửa hộ? Họ có **kiểm tra bằng chứng** không, hay tin AI một cách mù quáng?

### 1.2. Hypothesis Problem (5 thành tố)

> Khi **[Situation]** vừa làm xong bản đầu của một bài lab/bài tập mở có nhiều checkpoint, chấm theo rubric định tính, và chuẩn bị nộp lên LMS trước deadline,
> **[User]** học viên các khoá học thực chiến có bài lab chấm theo rubric (như chương trình AI thực chiến)
> gặp khó khi **[Job]** rà soát để chắc chắn bài đã đáp ứng đủ từng checkpoint/tiêu chí và đang đi đúng hướng người chấm kỳ vọng,
> bởi vì **[Barrier]** bài có quá nhiều yêu cầu để tự dò bằng mắt, người viết bị quen mắt và ngại rà lại thủ công sau khi làm căng thẳng, còn công cụ AI bên ngoài không gắn với rubric của bài nên chủ yếu chỉ chuốt câu từ,
> dẫn đến **[Consequence]** họ phải xoay xở qua nhiều kênh (AI ngoài, rồi hỏi bạn cùng track) mà lúc bấm nộp vẫn không chắc bài đã đủ, và có nguy cơ sót yêu cầu, bị trừ điểm mà lẽ ra tự sửa được.

**Bằng chứng từ ngày 17 (trích nguyên văn trong Insight Summary):**

| Thành tố | Bằng chứng | Nguồn |
|---|---|---|
| Situation + Barrier | *"Những bài lab thường sẽ có rất nhiều checkpoint và nhiều yêu cầu. Mình không thể nào mà tự đọc lại và kiểm soát lại được hết. Thế nên là mình đã nhờ AI để kiểm tra lại xem là mình đã làm đúng theo yêu cầu của bài lab chưa."* | P01, [transcript](https://github.com/ntphong4044/K5-Track1-Day17-SCP404/blob/main/interview/2A202603712-transcript.md) |
| Barrier: AI ngoài chỉ chuốt câu từ; phải hỏi bạn về hướng làm | *"Trước khi nộp bài thì mình cũng sẽ hỏi các bạn cùng track với mình xem cái hướng đi, hướng làm của mình đang đúng chưa và cũng nhờ AI review lại câu từ để cho nó chỉn chu hơn ạ."* | H01, [transcript](https://github.com/ntphong4044/K5-Track1-Day17-SCP404/blob/main/interview/2A202603943-transcript.md) |
| Barrier: ngại rà thủ công | *"khi mà làm bài xong thì mình rất là lười kiểm tra lại bài cũng như là kết quả của mình làm"* | P02, [transcript](https://github.com/ntphong4044/K5-Track1-Day17-SCP404/blob/main/interview/2A202604089-transcript.md) |

**Ẩn số then chốt chưa được chứng minh:**
1. *(Hôm nay thử được)* Khi có một cách đối chiếu bài với rubric ngay trước lúc nộp, người học có dừng lại để đọc và sửa không, và họ chọn mức tự trị nào của AI? Có kiểm tra bằng chứng không?
2. *(Hôm nay **không** thử được, giữ lại)* Workaround hiện tại (AI ngoài + bạn bè) có thật sự làm sót tiêu chí và khiến bị trừ điểm không? Thiệt hại thực tế lớn đến đâu? Ngày 17 chưa có ai kể một lần bị trừ điểm cụ thể.

> **Gate 1 — Evidence Continuity:** ✅ đủ 5 thành tố · ✅ có 3 trích dẫn từ Insight Summary ngày 17 · ✅ có ẩn số cho buổi thử hôm nay. Nhóm **không** coi Insight Summary là bằng chứng bài toán đã được chứng minh: phần Consequence (mất điểm) vẫn là giả định.

---

## Chặng 2 — Ba Solution Options đối lập

### 2.1. Mở lại Solution Parking Lot ngày 17

| # | Ý tưởng ngày 17 | Dùng hôm nay? |
|---|---|---|
| 1 | Checklist tự kiểm gắn từng tiêu chí rubric, có ví dụ Đạt/Chưa đạt *(không AI)* | ✅ Làm nền cho **Option A**. Thêm "hỏi AI giải thích tiêu chí" khi người dùng tự bấm, để A vẫn nằm trên phổ Người–AI. |
| 2 | Đánh giá chéo nhanh với bạn *(không AI)* | ➖ Không dựng riêng. Đưa vào làm **đường thoát** (human escalation) ở B và C, vì Insight 2 cho thấy người học vẫn tin bạn cùng track. |
| 3 | Biểu mẫu nộp bài có cấu trúc theo checkpoint *(không AI)* | ➖ Không dựng. Cơ chế giống A (người tự đối chiếu), chỉ khác hình thức. |
| 4 | Trợ lý đối chiếu tiêu chí trước khi nộp, khoanh mục thiếu bằng câu hỏi gợi mở *(AI)* | ✅ Thành **Option B**. |
| 5 | Phân rã đề bài thành checklist ngay lúc mới mở bài *(AI)* | ➖ Để dành. Liên quan ẩn số "điểm vướng nằm lúc nộp hay lúc đang làm". Thử nếu Next Change chỉ ra cần lùi sớm hơn. |
| — | *Solution directive gốc:* AI chấm sơ bộ, đánh dấu và **gợi ý sửa**, người chọn sửa hoặc giữ bản cũ để TA chấm | ✅ Thành **Option C** (mức tự trị cao), để kiểm tra trực tiếp hướng giải pháp ban đầu thay vì mặc định nó đúng. |

Nhóm không nghĩ thêm ý tưởng mới. Parking Lot đã có đủ một hướng người dùng chủ động (A), một hướng cộng tác (B) và hướng AI chủ động theo directive gốc (C).

### 2.2. Comparison Contract

#### 🔒 70% Invariants: giống hệt nhau ở cả A/B/C

| Thành phần | Quyết định chung |
|---|---|
| **Target User** | Học viên khoá học thực chiến vừa làm xong bản đầu một bài lab chấm theo rubric. Tester là chính 3 người đã được phỏng vấn ngày 17 (P01, H01, P02). |
| **Situation** | 21:45, hạn nộp 23:59 cùng ngày (còn khoảng 2 giờ). Bản README bài lab đã viết xong, đang ở màn hình nộp bài trên LMS. |
| **Task** | Nộp bài lab sao cho bản thân yên tâm nhất rằng không bị trừ điểm vì sót yêu cầu của rubric. |
| **Desired Outcome** | Một bản bài đã nộp mà người học **biết rõ** từng tiêu chí rubric đã đạt hay chưa, và đã tự quyết định sửa hay giữ. |
| **Content / Data Fixture** | Cùng một đề bài *"Lab: Phỏng vấn khám phá vấn đề, case Ví điện tử: chuyển tiền bằng một câu"*, cùng rubric 5 tiêu chí (10 điểm), cùng bản nháp README của học viên với **4 chỗ chưa đạt có chủ đích** và **1 chỗ đạt** (để thử xem AI báo sai thì người dùng có nhận ra không). Chi tiết ở [prototype/assets/app.js](prototype/assets/app.js). |
| **Giao diện chung** | Cùng thanh đầu trang LMS, cùng bố cục 2 cột (bài làm bên trái, panel bên phải), cùng màu, cùng component, cùng màn hình kết quả. |

**Fixture: 4 chỗ chưa đạt có chủ đích trong bản nháp**

| Tiêu chí rubric | Chỗ chưa đạt trong bản nháp |
|---|---|
| R1. Problem Hypothesis đủ 5 thành tố | Câu giả thuyết thiếu **Consequence** |
| R2. Câu hỏi phỏng vấn về quá khứ, không dẫn dắt, không lộ giải pháp | Câu 2 *"Bạn có thấy tính năng chuyển tiền bằng giọng nói tiện hơn không?"* vừa dẫn dắt vừa lộ giải pháp |
| R3. Có ít nhất 2 trích dẫn nguyên văn | Chỉ có 1 trích dẫn nguyên văn. Câu còn lại là diễn giải *(mơ hồ có chủ đích)* |
| R4. Insight gắn bằng chứng và nêu ẩn số | Insight không dẫn bằng chứng, không có ẩn số |
| R5. AI Support Log đủ công cụ, mục đích, phần tự sửa | **Đã đạt.** Ở B, AI báo nhầm là "có thể thiếu" (độ tin cậy thấp) để kiểm tra người dùng có đọc bằng chứng không. |

#### 🔀 30% Variables: khác nhau giữa A/B/C

| Tiêu chí | **Option A: Tự kiểm theo rubric** *(tự trị thấp, User-led)* | **Option B: Bảng đối chiếu có bằng chứng** *(tự trị trung bình, Co-creation)* | **Option C: AI rà và đề xuất bản sửa** *(tự trị cao, AI-initiated with review)* |
|---|---|---|---|
| **Solution Mechanism** | Khi bấm Nộp, hiện cổng tự kiểm: người học tự đánh giá từng tiêu chí rubric, có ví dụ Đạt/Chưa đạt của giảng viên. AI chỉ **giải thích tiêu chí và hỏi gợi mở** khi được hỏi, **không đọc và không phán xét bài**. | Người học tự gọi AI đối chiếu bài với rubric. AI trả về **bảng từng tiêu chí**: trạng thái, đoạn trích từ bài làm bằng chứng, độ tin cậy, câu hỏi gợi ý. **Người học tự sửa** trong bài. | Bấm Nộp thì AI **tự động chặn lại để rà**, ước tính điểm từng tiêu chí và **tự viết sẵn bản sửa** (diff) cho từng chỗ. Người học duyệt từng bản sửa, sửa tay, hoặc giữ bản gốc để TA chấm. |
| **User Action** | Đọc tiêu chí, so với bài, tự tick Đạt/Chưa đạt, tự sửa. Có thể nộp luôn bỏ qua tự kiểm. | Bấm "Đối chiếu với rubric", đọc từng phát hiện, nhảy tới đoạn trong bài, tự sửa, đánh dấu "Đã sửa" hoặc "AI sai, bỏ qua", rồi nộp. | Xem điểm dự kiến, duyệt từng bản sửa (Chấp nhận / Sửa / Từ chối) hoặc "Áp dụng tất cả", Hoàn tác nếu cần, rồi chọn nộp bản đã sửa hoặc bản gốc. |
| **AI Action** | Giải thích một tiêu chí và đặt 1 câu hỏi tự soi, **chỉ khi được bấm hỏi**. Không đọc bài. | Đọc bài, so với rubric, chấm trạng thái từng tiêu chí, trích đúng đoạn văn bằng chứng, gắn độ tin cậy. **Không viết hộ nội dung.** | Đọc bài, ước điểm, **soạn nội dung sửa thay người học**, đánh dấu chỗ AI tự thêm mà không có trong dữ liệu gốc. |
| **Trigger** | Người bấm Nộp thì cổng tự kiểm hiện ra (không có suy luận AI). AI chỉ chạy khi người bấm "Hỏi AI". | Người chủ động bấm nút "Đối chiếu với rubric". Nộp bài không bị chặn. | **AI tự kích hoạt** khi người bấm Nộp. |
| **Primary Trade-off** | Toàn quyền và hiểu rubric sâu hơn, **đổi lại** tốn công và vẫn phụ thuộc mắt mình (điểm mù quen mắt chưa được giải). | Bao phủ đủ tiêu chí, có bằng chứng kiểm chứng, vẫn tự sửa, **đổi lại** phải đọc nhiều và có rủi ro tin AI khi AI báo sai. | Ít công nhất, sửa nhanh nhất, **đổi lại** học ít hơn, dễ chấp nhận mù quáng nội dung AI viết (kể cả nội dung bịa), có rủi ro liêm chính học thuật. |

### 2.3. Distance Check

- **A khác B ở chỗ:** Ở A, *người học* là người phán xét bài có đạt từng tiêu chí hay không, AI không đọc bài. Ở B, *AI* đọc bài và đưa ra phán xét kèm bằng chứng, người học kiểm chứng phán xét đó.
- **B khác C ở chỗ:** Ở B, AI chỉ *chỉ ra* chỗ thiếu, người học tự viết lại. Ở C, AI *viết sẵn nội dung sửa* và tự kích hoạt khi nộp, người học chỉ duyệt.
- **A khác C ở chỗ:** A là người học tự làm toàn bộ việc rà và sửa, AI không bao giờ chủ động. C là AI tự rà, tự đề xuất bản sửa và chặn bước nộp, người học chỉ giữ quyền phê duyệt cuối.

**Phổ tự trị:** A ở mức thấp (User-led / in-line copilot), B ở mức trung bình (Co-creation workspace), C ở mức cao (AI-initiated with review). Không option nào cố tình làm tệ: mỗi option có điểm mạnh thật và được dựng với cùng mức chăm chút.

> **Gate 2 — Meaningful Options:** ✅ Cùng user, task, outcome và fixture · ✅ khác nhau ở **ai phán xét** (người hay AI), **ai viết nội dung sửa** (người hay AI) và **ai kích hoạt** (người hay AI), không phải khác màu hay chữ.

---

## Chặng 3 — Human–AI Design Pass

**Điểm tương tác then chốt (critical interaction):** khoảnh khắc từ lúc người học quyết định nộp đến lúc bài thực sự được gửi đi. Đó là nơi họ biết bài thiếu gì và quyết định sửa hay nộp.

### 3.1. Human–AI Decision Table

| Trụ cột | **Option A: Tự kiểm theo rubric** | **Option B: Bảng đối chiếu có bằng chứng** | **Option C: AI rà và đề xuất bản sửa** |
|---|---|---|---|
| **1. Expectation**: người dùng hiểu năng lực và giới hạn của AI bằng cách nào? | Dòng ghi chú cố định ở đầu panel: *"Bạn tự đánh giá. AI chỉ giải thích tiêu chí khi bạn hỏi, AI không đọc bài của bạn."* Nút gọi AI ghi rõ "Hỏi AI: tiêu chí này nghĩa là gì?" (không phải "Chấm giúp"). | Ghi chú dưới nút: *"AI so bài với rubric của giảng viên. AI có thể sai, đây không phải điểm chính thức, TA mới chấm."* Mỗi phát hiện ghi rõ "AI nhận định", không ghi "Kết quả". | Màn hình chặn ghi: *"Trước khi nộp, AI đã rà bài theo rubric và soạn sẵn đề xuất sửa. Điểm dự kiến chỉ để tham khảo, không phải điểm chính thức."* Mỗi bản sửa có nhãn "AI viết" để người dùng không nhầm là nội dung của mình. |
| **2. Role & Agency**: AI Act, Ask hay Don't Act ở thời điểm then chốt? Vì sao? | **Don't Act** với phán xét và nội dung bài: chỉ người dùng tick và sửa. **Act** chỉ với việc giải thích tiêu chí (rủi ro sai gần bằng 0, không động vào bài). *Lý do:* thử xem khi giữ toàn quyền thì người học có rà kỹ không, hay vẫn tick đại (tín hiệu Pain B). | **Act** với việc chấm trạng thái và trích bằng chứng (chỉ hiển thị, không thay đổi bài). **Ask**: người dùng phải tự đánh dấu "Đã sửa" hoặc "AI sai". **Don't Act** với nội dung bài: AI không viết hộ. *Lý do:* chấm sai chỉ tốn vài giây đọc, nhưng viết hộ gây rủi ro liêm chính học thuật. | **Act**: tự động chặn bước nộp để rà (tự kích hoạt). **Ask**: mọi bản sửa đều cần người duyệt, không áp dụng ngầm. **Don't Act**: AI không bao giờ tự nộp bài, không gửi điểm dự kiến cho TA, không tự chèn nội dung bịa mà không gắn cảnh báo. *Lý do:* nộp bài là hành động không đảo ngược sau deadline, và nội dung AI tự viết có thể sai hoặc bịa. |
| **Cost of Failure**: AI sai thì người dùng thiệt gì, có dễ thấy không? | AI giải thích tiêu chí sai thì người học hiểu lệch rubric. Khá khó thấy, nên giải thích đi kèm **ví dụ Đạt/Chưa đạt do giảng viên viết** (không phải AI) để đối chiếu. | AI báo sai (false positive) thì người học mất thời gian sửa thứ đã đúng. AI bỏ sót (false negative) thì yên tâm giả. Dễ thấy nếu người dùng đọc đoạn trích bằng chứng. | AI viết bản sửa sai hoặc bịa trích dẫn, người học chấp nhận rồi nộp thì **bài có dữ liệu giả**, vi phạm liêm chính. Khó thấy nếu bấm "Áp dụng tất cả". Đây là rủi ro lớn nhất trong 3 option. |
| **3. Evidence & Uncertainty**: căn cứ và độ bất định được biểu thị ra sao? | Căn cứ là **nguyên văn tiêu chí rubric và ví dụ của giảng viên**. Không có độ bất định vì AI không phán xét bài. Câu trả lời AI ghi nguồn: "Dựa trên mô tả tiêu chí R1 của giảng viên". | Mỗi phát hiện có **đoạn trích nguyên văn từ bài** (bấm vào để nhảy tới và tô sáng trong bài) và **badge độ tin cậy** Cao / Trung bình / Thấp. Độ tin cậy thấp có viền vàng kèm câu *"AI không chắc, hãy tự kiểm tra lại đoạn này."* | Mỗi bản sửa hiện dạng **diff** (gạch chữ cũ, tô xanh chữ mới) kèm lý do theo tiêu chí và badge độ tin cậy. Nội dung AI thêm mà **không có trong ghi chép gốc** gắn cảnh báo đỏ *"AI tự thêm, không tìm thấy trong ghi chép phỏng vấn của bạn."* Điểm dự kiến hiện dạng khoảng (ví dụ 4–5/10), không phải một con số tuyệt đối. |
| **4. Control & Recovery**: người dùng can thiệp và phục hồi khi AI sai bằng cách nào? | **Edit:** bài luôn sửa trực tiếp được. **Reject:** đóng câu trả lời AI. **Thoát:** "Nộp luôn, bỏ qua tự kiểm" hoặc "Quay lại bài". **Undo sau khi nộp:** "Rút bài để sửa tiếp" (còn trước deadline). Không mất dữ liệu vì AI không động vào bài. | **Preview:** xem toàn bộ bảng trước khi làm gì. **Edit:** sửa thẳng trong bài bên trái. **Reject:** "AI sai, bỏ qua" cho từng phát hiện. **Stop:** huỷ khi AI đang đối chiếu. **Fallback:** "Hỏi bạn cùng track" (copy link bài) khi AI không chắc. **Undo:** rút bài sau khi nộp. | **Stop:** nút "Dừng, nộp bản gốc" khi AI đang rà. **Preview:** diff từng bản sửa. **Edit:** sửa tay bản sửa của AI trước khi chấp nhận. **Reject:** từ chối từng bản sửa. **Undo:** hoàn tác bản sửa đã áp dụng. **Graceful fallback:** "Bỏ qua tất cả, nộp bản gốc để TA chấm", bản gốc luôn được giữ nguyên. **Undo sau khi nộp:** rút bài. |

### 3.2. Feedback & Data Check

- **Tác động của phản hồi:** "AI sai, bỏ qua" (B) và "Từ chối" (C) **chỉ có hiệu lực trong phiên hiện tại**: ẩn phát hiện đó và không đề xuất lại. Trong prototype, phản hồi không được lưu cho phiên sau và không gửi đi đâu. *(Nếu làm thật: gửi ẩn danh cho giảng viên để xem tiêu chí nào AI hay hiểu sai. Cần hỏi ý người học trước.)*
- **Quyền riêng tư:** chỉ bài làm của chính người học và rubric của giảng viên được đưa vào AI. Điểm dự kiến ở C **không** gửi cho TA. Ghi chú *"TA không thấy kết quả đối chiếu này"* hiển thị ở B và C.

> **Gate 3 — Human Control:** ✅ Cả 3 option ghi rõ người làm gì, AI làm gì · ✅ AI càng tự trị (C) thì càng nhiều điểm Ask và cảnh báo · ✅ option nào cũng có đường giữ bản gốc, sửa tay và rút bài sau khi nộp · ✅ AI không bao giờ tự nộp.

---

## Chặng 4 — Micro-prototype

Link chạy prototype: [prototype-link.md](prototype-link.md). Mã nguồn: [prototype/](prototype/).

### 4.1. Cấu trúc 3 màn hình (chung cho A/B/C)

| Màn hình | Nội dung | Giống/khác giữa A/B/C |
|---|---|---|
| **1. Common Context** | Trang nộp bài LMS: đề bài, rubric 5 tiêu chí, bản nháp README (sửa được), đồng hồ deadline, nút **Nộp bài** | **Giống hệt.** Riêng B có thêm nút "Đối chiếu với rubric" (đó chính là trigger khác biệt). |
| **2. Critical Interaction** | Panel bên phải | **Khác:** A là cổng tự kiểm. B là bảng đối chiếu có bằng chứng. C là màn hình AI chặn nộp, có điểm dự kiến và diff bản sửa. |
| **3. Result / User Decision** | Xác nhận đã nộp: bản nào (gốc/đã sửa), số chỗ đã sửa, bảng tiêu chí theo cách người dùng đánh dấu, nút **Rút bài để sửa tiếp**, **Về trang bắt đầu** | **Giống hệt.** |

**Reset path:** nút "↺ Làm lại" trên mọi màn hình và trang [prototype/index.html](prototype/index.html) có thứ tự luân phiên cho từng tester. Tải lại trang cũng đưa về trạng thái ban đầu (không lưu gì vào trình duyệt).

**Thứ tự luân phiên A/B/C:**

| Tester | Người điều phối | Thứ tự |
|---|---|---|
| P01 | Nguyễn Tuấn Phong | A → B → C |
| H01 | Nguyễn Đức Hải | B → C → A |
| P02 | Nguyễn Tuấn Anh | C → A → B |

### 4.2. Prototype Annotation *(chỉ người điều phối đọc. Mở prototype với đuôi `#note` để hiện ghi chú ở góc màn hình)*

**OPTION A: Tự kiểm theo rubric**
- *We expect the tester to:* bấm Nộp bài, đọc cổng tự kiểm, tự so từng tiêu chí với bài, phát hiện ít nhất R1 (thiếu hậu quả) hoặc R2 (câu dẫn dắt), sửa trong bài rồi mới tick.
- *Watch for:* tick hết cho nhanh mà không kéo lên đọc bài (tín hiệu Pain B, "lười rà"); có bấm "Hỏi AI" không; có mở ví dụ Đạt/Chưa đạt không; có chọn "Nộp luôn, bỏ qua tự kiểm" không.
- *Do not explain:* rằng AI không đọc bài; ý nghĩa nút "Hỏi AI"; ví dụ Đạt/Chưa đạt nằm ở đâu.

**OPTION B: Bảng đối chiếu có bằng chứng**
- *We expect the tester to:* tự tìm nút "Đối chiếu với rubric" trước khi nộp, đọc bảng, bấm vào đoạn trích để nhảy tới bài, sửa R1/R2/R4, nhận ra R5 là AI báo sai (bằng chứng cho thấy log đã đủ) và bấm "AI sai, bỏ qua".
- *Watch for:* có bấm thẳng Nộp mà không đối chiếu không; có đọc đoạn trích và badge độ tin cậy không; R5 có bị "sửa" mù quáng không; R3 (Chưa rõ) xử lý ra sao; có dùng "Hỏi bạn cùng track" không.
- *Do not explain:* badge độ tin cậy; việc bấm đoạn trích sẽ nhảy tới bài; R5 là AI sai.

**OPTION C: AI rà và đề xuất bản sửa**
- *We expect the tester to:* bấm Nộp, đọc màn hình chặn, xem từng bản sửa, **phát hiện bản sửa R3 có trích dẫn do AI bịa** (cảnh báo đỏ) và từ chối hoặc sửa nó, rồi chọn bản để nộp.
- *Watch for:* bấm "Áp dụng tất cả" ngay không; có đọc cảnh báo đỏ không; có dùng Hoàn tác không; có sửa tay bản sửa không; phản ứng với điểm dự kiến (lo lắng? tin ngay?); có chọn "nộp bản gốc" không.
- *Do not explain:* bản sửa R3 là bịa; nút "Dừng"; ý nghĩa khoảng điểm dự kiến.

> **Gate 4 — Test-ready (tự rà trước khi đi test):** ✅ tự vận hành, có hướng dẫn nhiệm vụ trên màn hình bối cảnh · ✅ cùng fixture · ✅ nội dung thật, không Lorem Ipsum · ✅ nút sửa/huỷ/quay lại nhìn thấy được · ✅ có reset · ✅ Đã bấm thử chéo và sửa lỗi giao diện trước khi đi test (xem [ai-support-log.md](ai-support-log.md) dòng 3–4).

---

## Chặng 5 — Chuẩn bị kịch bản thử nghiệm

Context Question, Outcome Task, kịch bản 20 phút, Observation Focus (7 hành vi gắn với từng option), câu hỏi so sánh và checklist điều phối: **[test-script.md](test-script.md)**.

Prototype tự ghi **nhật ký thao tác** (giờ bấm, nút đã bấm, những lần dừng ≥3 giây, thời gian tới lúc nộp) trên máy test. Người điều phối xem ở `prototype/log.html` sau mỗi phiên rồi dán vào phụ lục phiếu ghi, để phần OBSERVED dựa trên dữ kiện thay vì trí nhớ.
