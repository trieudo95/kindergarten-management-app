# FIN · Khoản thu, thu tiền và đối soát

[Bản đồ đặc tả](../README.md) · Bản đề xuất 0.2.0 · P0

| Phân công | Nội dung |
|---|---|
| Người duyệt nghiệp vụ đề xuất | Kế toán trường |
| Dữ liệu mô-đun chịu trách nhiệm | Biểu phí, kỳ thu, khoản phải thu, tiền nhận, phân bổ và điều chỉnh |
| Hợp đồng với mô-đun khác | Đọc sự kiện từ ATT và sổ chốt suất của NUT. RPT tổng hợp số đã ghi sổ, COM báo kết quả sau ghi nhận. |

Tách ticket biểu phí, phát hành, nhận tiền và đối soát. Khi chuyển khoản thiếu mã, giữ tiền chờ xác minh. Một khoản tiền có thể trả cho nhiều con sau khi phân bổ rõ.

## Yêu cầu và tiêu chí nghiệm thu

**Actors:** ACCOUNTANT, PRINCIPAL/approver, GUARDIAN. **Flow:** fee policy approved → calculate draft → review → issue → collect payment → allocate → reconcile → adjustment/refund if needed. Invoice ở đây là khoản phải thu nội bộ; hóa đơn điện tử pháp lý là tích hợp ngoài scope ban đầu.

**Calculation contract:** `total = sum(charge items) - sum(eligible discounts) + sum(adjustments)`; tiền ăn theo số ngày/suất **được tính phí**; discount có base, thứ tự, cap, effective period; invoice snapshot bất biến sau issue. Tiền đã phân bổ và hoàn tiền được đối soát bằng các giao dịch riêng. Không dùng float cho số tiền.

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-FIN-01 | Quản lý version policy theo campus/program/effective period; tính phí định kỳ, một lần, theo sử dụng, giảm phí. | T-FIN-01: Policy minh họa 4 triệu học phí, 20 ngày tính tiền ăn × 50.000, phụ phí 300.000, giảm 5% học phí / calculate / 5.100.000 VND và giữ breakdown. |
| FR-FIN-02 | Tính hoàn/giảm tiền ăn theo điều kiện nghỉ, cut-off và lịch; không suy từ attendance đơn thuần. | T-FIN-02: Hai đơn nghỉ, một đủ điều kiện / tính kỳ / chỉ ngày đủ điều kiện được trừ; lưu căn cứ. |
| FR-FIN-03 | Sinh invoice draft theo trẻ/kỳ/loại charge; chặn phát hành trùng; phát hành có số tham chiếu và due date. | T-FIN-03: Job billing chạy lại cùng scope/kỳ / không tạo khoản thu trùng; issue tạo snapshot và audit. |
| FR-FIN-04 | Ghi nhận payment, partial payment, allocation, overpayment/unallocated, đối soát reference; idempotent. | T-FIN-04: Invoice 5,1 triệu, thanh toán 3 triệu / còn 2,1 triệu và PARTIALLY_PAID; retry payment không cộng thêm. |
| FR-FIN-05 | Adjustment, void, refund dùng giao dịch riêng và approval; giữ chứng từ gốc; ngăn hoàn vượt số tiền hợp lệ. | T-FIN-05: Đã thu 3 triệu / yêu cầu hoàn 4 triệu không có căn cứ / reject; hoàn hợp lệ có audit và cập nhật công nợ. |
| FR-FIN-06 | Parent xem khoản phí, breakdown, lịch sử payment và phiếu thu đúng con; accountant export theo scope. | T-FIN-06: Guardian có quyền một trẻ / xem invoice của trẻ khác bằng ID / bị từ chối. |
| FR-FIN-07 | Dashboard công nợ và quá hạn theo due date, thời điểm báo cáo; đối chiếu tổng với item/payment allocation. | T-FIN-07: Invoice partial qua hạn / hiển thị số dư quá hạn; total theo bộ lọc bằng tổng chi tiết. |
| FR-FIN-08 | Khi có chương trình hỗ trợ áp dụng, theo dõi riêng mức được duyệt, người nhận kinh phí, kỳ áp dụng, khoản thực nhận và đối soát. Chỉ trừ vào công nợ khi trường có căn cứ bù trừ. | T-FIN-08: Hồ sơ hỗ trợ đang chờ hoặc chi trực tiếp cho gia đình / lập kỳ / tách trạng thái hỗ trợ, không tự giảm số phải thu. Khi trường được bù trừ hợp lệ, ghi đúng một điều chỉnh có nguồn. |
| FR-FIN-09 | Theo dõi liên kết giữa khoản phải thu và chứng từ do quy trình hóa đơn điện tử của trường xử lý, gồm bên phụ trách, mã tham chiếu và tình trạng đối soát. | T-FIN-09: Đã thu tiền, bên phát hành chưa trả kết quả / kế toán xem khoản thu / vẫn thấy tiền đã thu và tác vụ chứng từ đang chờ. Ghi nhận lại cùng mã không tạo khoản thu thứ hai. |

**States:** Invoice DRAFT → ISSUED → PARTIALLY_PAID → PAID; VOID chỉ theo điều kiện được duyệt, không xóa lịch sử. OVERDUE là thuộc tính tính từ số dư và due date, không thay thế payment status. Payment PENDING/CONFIRMED/FAILED/REVERSED; chỉ CONFIRMED được phân bổ theo policy. Q-14, Q-15.
