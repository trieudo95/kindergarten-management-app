# NUT · Thực đơn, suất ăn và bếp

[Bản đồ đặc tả](../README.md) · Bản đề xuất 0.2.0 · P0/P1

| Phân công | Nội dung |
|---|---|
| Người duyệt nghiệp vụ đề xuất | Phụ trách bếp |
| Dữ liệu mô-đun chịu trách nhiệm | Phiên bản món, sổ chốt suất, thay đổi sau chốt và bằng chứng bếp |
| Hợp đồng với mô-đun khác | Nhận lịch, đơn nghỉ và cảnh báo. Cung cấp số suất, mốc chốt và căn cứ cho FIN đối chiếu. Bếp xác nhận suất thực phục vụ. |

Đề xuất đưa FR-NUT-03 vào P0 với trường bán trú. Chốt theo bữa và cơ sở. Ưu tiên đối chiếu sổ bếp hiện hành trước khi số hóa toàn bộ kho.

## Yêu cầu và tiêu chí nghiệm thu

**Actors:** KITCHEN, MEDICAL, PRINCIPAL, TEACHER. **Flow:** draft menu → kiểm tra thành phần/dị ứng → approve/publish → dự báo suất → chốt → điều chỉnh nếu cần → phục vụ → đối soát. P0 bán trú gồm thực đơn, thành phần, xác minh suất đặc biệt, chốt suất và tham chiếu hồ sơ bếp.

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-NUT-01 (P0) | Quản lý món/thành phần/dị nguyên và thực đơn theo campus/date/meal; revision khi thay món. | T-NUT-01: Menu published thay nguyên liệu / tạo revision và chạy lại kiểm tra dị ứng trước phục vụ. |
| FR-NUT-02 (P0) | Phát hiện xung đột dị ứng với suất dự kiến; dữ liệu thành phần thiếu là UNKNOWN, không đánh dấu an toàn; suất thay thế phải được xác nhận. | T-NUT-02: Trẻ dị ứng X, món có X hoặc thành phần chưa rõ / cảnh báo và không xác nhận suất phù hợp cho trẻ khi chưa xử lý. |
| FR-NUT-03 (P0 bán trú) | Tính suất dựa trên ghi danh/đăng ký/đơn nghỉ/điểm danh và cut-off; sau chốt tạo amendment có lý do. | T-NUT-03: Đơn nghỉ trước cut-off / cập nhật dự báo; sau cut-off / tạo exception, không tự sửa số suất đã chốt. |
| FR-NUT-04 (P1) | Quản lý định lượng, nhập thực phẩm, nguồn gốc, kiểm thực, lưu mẫu và suất phục vụ theo policy. | T-NUT-04: Truy vấn bữa đã phục vụ / có thể truy xuất menu revision, lô nguyên liệu và bản ghi kiểm tra tương ứng nếu thuộc scope. |
| FR-NUT-05 (P1) | Báo cáo chênh lệch suất dự kiến/chốt/thực tế và chi phí; không đồng nhất với ngày tính phí. | T-NUT-05: Có trẻ nghỉ sau chốt / báo cáo hiển thị chênh lệch và giữ nguyên chính sách tính phí riêng. |
| FR-NUT-06 | Với bữa trong phạm vi pilot, gắn bữa đã phục vụ với nguồn suất, người nhận, phiên bản món và tham chiếu bằng chứng kiểm tra tại trường hoặc nhà cung cấp theo quy trình được duyệt. | T-NUT-06: Trường nhận suất nấu ngoài và nhà cung cấp đổi món / tiếp nhận / giữ thông tin phiếu giao và món thay, kiểm lại dị ứng trước khi xác nhận suất đặc biệt. |

Q-11: cut-off, đơn vị, công thức, nguồn thành phần, quy trình bếp và lưu mẫu.
