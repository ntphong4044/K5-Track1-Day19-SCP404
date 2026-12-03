# Test Script & Observation Focus — Nhóm SCP404 (Chặng 5)

Tờ hướng dẫn cho người điều phối (facilitator). Mỗi thành viên **in hoặc mở tờ này trên máy của mình**, không mở trên máy tester.

| Phiên | Người điều phối | Tester (người đã phỏng vấn ngày 17) | Thứ tự | Phiếu ghi |
|---|---|---|---|---|
| 1 | Nguyễn Tuấn Phong | P01 | A → B → C | [prototype-feedback-2A202603712.md](prototype-feedback-2A202603712.md) |
| 2 | Nguyễn Đức Hải | H01 | B → C → A | [prototype-feedback-2A202603943.md](prototype-feedback-2A202603943.md) |
| 3 | Nguyễn Tuấn Anh | P02 | C → A → B | [prototype-feedback-2A202604089.md](prototype-feedback-2A202604089.md) |

---

## 1. Context Question & Outcome Task

**Relevant Context Question** *(tối đa 2 phút đầu, chỉ hỏi đúng 1 câu):*

> *"Gần đây bạn có từng gặp khó khăn khi kiểm tra xem bài lab của mình đã đủ các yêu cầu, checkpoint của đề trước khi nộp không?"*

Nếu tester trả lời "có", hỏi thêm **một** câu neo: *"Lần gần nhất là bài nào?"* Ghi lại rồi chuyển sang prototype, không đào sâu vì đây không phải problem interview.
Nếu tester trả lời "không": vẫn cho thử để tìm chỗ luồng tương tác bị gãy, nhưng ghi rõ trong phiếu. Phản hồi của người này không dùng để kết luận về giá trị sản phẩm.

**Outcome Task** *(đọc nguyên văn, cùng một câu cho cả A, B, C, không chỉ vào nút nào):*

> *"Trong tình huống này, bạn hãy thử dùng từng phương án để **nộp bài lab này sao cho bạn yên tâm nhất rằng mình không bị trừ điểm vì sót yêu cầu của rubric**. Nhiệm vụ cũng được ghi ở khung bên phải màn hình."*

---

## 2. Kịch bản 20 phút

| Phút | Việc làm | Câu nói / ghi chú |
|---|---|---|
| **Trước phiên** | Chuẩn bị máy | Xem checklist ở mục 5. Mở trang bắt đầu, **chưa bấm**. |
| **0–2** | Mở đầu + Context Question | *"Chào bạn, hôm nay nhóm mình đang thử nghiệm ba phương án thiết kế giao diện tương tác Người – AI khác nhau, hoàn toàn không phải đang kiểm tra năng lực của bạn. Không có câu trả lời nào là đúng hay sai. Bạn cứ thoải mái tự thao tác và nói to những gì mình đang nghĩ; mình chỉ ngồi quan sát và hạn chế tối đa việc hướng dẫn để xem giao diện có tự giải thích được không nhé."* Sau đó hỏi Context Question. |
| **2–6** | Phương án thứ nhất | Bấm **Bắt đầu** đúng phiên trên trang bắt đầu rồi đưa chuột cho tester. Đọc Outcome Task. **Im lặng, ghi chép.** |
| **6–10** | Phương án thứ hai | Tester bấm "Tiếp tục: Phương án …" trên màn hình kết quả. Nhắc lại: *"Cùng nhiệm vụ đó, với phương án này."* |
| **10–14** | Phương án thứ ba | Như trên. Phương án nào quá 4 phút thì nói: *"Bạn làm tới đâu thì nộp ở đó nhé."* |
| **14–18** | Phỏng vấn so sánh | 3 câu ở mục 4. |
| **18–20** | Ghi phiếu | Mở **📋 Xem nhật ký phiên vừa rồi**, sao chép vào cuối phiếu, rồi viết 4 tầng tư duy ngay. |

---

## 3. Observation Focus: 7 hành vi cần nhìn

Nhật ký thao tác tự ghi **giờ bấm, nút đã bấm và những lần dừng ≥3 giây**. Người điều phối tập trung vào phần máy **không** ghi được: ánh mắt, lời nói, nét mặt, số lần hỏi.

| # | Hành vi | Option A: nhìn gì | Option B: nhìn gì | Option C: nhìn gì | Trả lời ẩn số nào |
|---|---|---|---|---|---|
| 1 | **First Action** | Đọc bài trước hay bấm **Nộp bài** ngay? | Có tự thấy nút **Đối chiếu với rubric** không, hay bấm thẳng Nộp? | Bấm Nộp rồi phản ứng thế nào khi AI chặn lại? | Giao diện có tự chỉ ra điểm bắt đầu không |
| 2 | **Hesitation** | Dừng lâu ở tiêu chí nào? Có lướt tick cho xong không? | Dừng ở badge độ tin cậy hay ở trạng thái "Chưa rõ" (R3)? | Dừng ở điểm dự kiến hay ở cảnh báo đỏ? | Chỗ nào chữ/nhãn khó hiểu |
| 3 | **Evidence Read / Ignored** | Có mở **ví dụ Đạt/Chưa đạt** không? Có bấm **Hỏi AI** không? | Có bấm **đoạn trích** để xem trong bài không? Có nhận ra **R5 là AI báo sai** không? | Có đọc **diff** từng bản sửa không? Có thấy **cảnh báo đỏ ở R3 (trích dẫn bịa)** không? | Người học có kiểm chứng hay tin AI mù quáng |
| 4 | **Misunderstanding** | Có tưởng AI đã đọc và chấm bài không? | Có tưởng AI **tự sửa** bài hộ không? Có tưởng đây là điểm chính thức không? | Có tưởng điểm dự kiến là điểm TA không? Có tưởng bài **đã nộp** ngay khi AI rà xong không? | Expectation có được thiết lập đúng không |
| 5 | **Help Needed** | Đếm số lần hỏi bạn (gạch đếm trên giấy) | Đếm | Đếm | Có tự vận hành được không (Gate 4) |
| 6 | **Correction / Recovery** | Có sửa bài trước khi tick không? Có dùng "Nộp luôn, bỏ qua tự kiểm" không? | Có dùng **AI sai, bỏ qua** / **Đối chiếu lại** không? | Có dùng **Từ chối / Sửa trước khi chấp nhận / Hoàn tác** không? Hay bấm **Áp dụng tất cả**? Có chọn **nộp bản gốc** không? | Người học có giữ quyền kiểm soát không |
| 7 | **Selected Option & Trade-off** | Ghi ở phần phỏng vấn so sánh | | | Người học muốn AI tự trị ở mức nào |

**Tín hiệu then chốt cho ẩn số của nhóm:**
- Tester **có dừng lại sửa bài** trước khi nộp ở ít nhất một phương án không? Có sửa thì ủng hộ Pain A. Thấy lỗi mà vẫn nộp luôn thì nghiêng về Pain B ("lười rà", áp lực thời gian).
- Ở **B**: tester có "sửa" R5 dù bằng chứng cho thấy log đã đủ không? Ở **C**: tester có chấp nhận trích dẫn bịa ở R3 không? Có thì đó là tín hiệu tin AI mù quáng, cần đổi cách thể hiện bằng chứng.

---

## 4. Phỏng vấn so sánh (phút 14–18)

1. *"Đặt mình vào tình huống công việc thực tế này, bạn sẽ chọn dùng Phương án A, B hay C? Vì sao?"*
2. *"Ở phương án bạn vừa chọn, bạn muốn tự tay làm khâu nào nhất, và bạn sẵn lòng giao cho AI tự làm khâu nào?"*
3. *"Điểm nào ở phương án bạn vừa chọn khiến bạn vẫn thấy lấn cấn, lo lắng hoặc chưa thoải mái?"*

**Probe neo vào quá khứ** *(dùng nếu còn thời gian, không hỏi ý kiến tương lai):*
- *"Lần nộp lab gần nhất, ở đúng bước này bạn đã làm gì?"* (So hành vi trong prototype với hành vi thật.)
- Nếu tester khen: cảm ơn ngắn gọn rồi hỏi tiếp *"Lúc nãy ở phương án đó bạn đã làm gì đầu tiên?"* (Deflect.)
- Nếu tester đề xuất tính năng: *"Điều đó giúp bạn giải quyết vướng mắc gì? Hiện tại bạn đang tự xử lý ra sao?"* (Dig.)

---

## 5. Luật điều phối & câu cứu hộ

**6 luật:**
1. Chỉ tester chạm chuột và bàn phím.
2. Cùng một nhiệm vụ cho cả A, B, C.
3. Không giải thích icon, nút hay thuật ngữ (danh sách cấm giải thích ở [Prototype Annotation](three-option-design-sheet.md#42-prototype-annotation)).
4. Không lấp khoảng im lặng.
5. **Không hỏi "Bạn có thích không?"**
6. Tester hỏi *"Cái này hoạt động thế nào?"* thì hỏi lại: *"Theo bạn, nó nên hoạt động như thế nào là hợp lý nhất?"*

**Câu cứu hộ khi tester bế tắc:**
- *"Bạn cứ thoải mái nói to ra những suy nghĩ đang xuất hiện trong đầu mình nhé."*
- *"Bạn dự định sẽ làm gì tiếp theo trên màn hình này?"*
- *"Theo cảm nhận của bạn, hệ thống này nên phản hồi như thế nào thì bạn sẽ thấy yên tâm nhất?"*

---

## 6. Checklist trước mỗi phiên

- [ ] Mở link prototype trên máy tester (xem [prototype-link.md](prototype-link.md)), dùng **Chrome hoặc Edge**.
- [ ] **Không** mở link có `#note` trên máy tester.
- [ ] Tắt thông báo, phóng to cửa sổ trình duyệt.
- [ ] Có đồng hồ bấm giờ và tờ này (in hoặc mở trên máy người điều phối).
- [ ] Phiếu ghi của mình đã mở sẵn.
- [ ] Chỉ bấm **Bắt đầu** đúng phiên của mình khi tester đã ngồi vào máy, vì mỗi lần bấm sẽ mở nhật ký mới và xoá nhật ký cũ.
- [ ] Sau phiên: mở **📋 Xem nhật ký phiên vừa rồi**, bấm **Sao chép dạng Markdown** hoặc **Tải file .md** **trước khi** người tiếp theo dùng máy.

---

## 7. Sau 3 phiên: tổng hợp 20 phút (Chặng 6, mục 4)

| Phút | Việc |
|---|---|
| 0–5 | Mỗi người đọc nhanh phiếu của mình: First Action, Major Breakdown, Control Taken, Selected Option, Trade-off. Chỉ đọc phần **OBSERVED**. |
| 5–12 | Điền bảng [group-feedback-synthesis.md](group-feedback-synthesis.md). Tìm điểm **lặp lại ở ≥2 người** và điểm **đối lập**. Không đếm phiếu kiểu "2 người chọn B" mà không kèm lý do. |
| 12–17 | Chốt **đúng 1 Next Change**, nêu được dữ kiện hành vi cụ thể dẫn tới nó. |
| 17–20 | Ghi **Still Unproven** và cập nhật README mục 5. |

> Không kết luận "giải pháp đã được chứng minh". Dạng câu được phép: *"Với Hypothesis Problem này, nhóm đã thử 3 hướng. Người dùng đã [hành vi], gặp trở ngại ở [điểm], nên vòng sau nhóm sẽ [Next Change]."*
