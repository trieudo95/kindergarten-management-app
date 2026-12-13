# INV · Kho và truy xuất lô

[Bản đồ đặc tả](../README.md) · Bản đề xuất 0.2.0 · P2

| Phân công | Nội dung |
|---|---|
| Người duyệt nghiệp vụ đề xuất | Thủ kho |
| Dữ liệu mô-đun chịu trách nhiệm | Lô, đơn vị tính và phiếu nhập xuất |
| Hợp đồng với mô-đun khác | NUT liên kết lô với bữa khi triển khai kho. Trước đó có thể tra qua mã sổ bếp do người phụ trách lưu. |

Loại quản trị tài sản cố định khỏi đề xuất hiện tại vì FR gốc chỉ mô tả vật tư và lô. Theo dõi công cụ, khấu hao cần quyết định riêng ở Q-19.

## Yêu cầu và tiêu chí nghiệm thu

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-INV-01 | Quản lý kho, supplier, lot, hạn sử dụng, đơn vị, receipt/issue/transfer/adjustment. | T-INV-01: Xuất quá số lượng khả dụng hoặc lô hết hạn cho bếp / reject hoặc chuyển exception đúng policy, không âm tồn do race. |
| FR-INV-02 | Kiểm kê, chênh lệch, phê duyệt adjustment, truy xuất lô và chi phí. | T-INV-02: Kiểm kê lệch sổ / adjustment approved / cập nhật tồn bằng movement, không ghi đè lịch sử. |

Q-11, Q-19.
