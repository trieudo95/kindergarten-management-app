# ADM · Tuyển sinh

[Bản đồ đặc tả](../README.md) · Bản đề xuất 0.2.0 · P1

| Phân công | Nội dung |
|---|---|
| Người duyệt nghiệp vụ đề xuất | Phụ trách tuyển sinh |
| Dữ liệu mô-đun chịu trách nhiệm | Hồ sơ ứng tuyển, hàng chờ và thời hạn giữ chỗ |
| Hợp đồng với mô-đun khác | Đề nghị STU đối chiếu hồ sơ, CLS quyết định chỗ tại thời điểm nhập học, FIN xử lý tiền đặt cọc. |

Trong P0, văn phòng nhập trực tiếp trẻ đã được trường tiếp nhận. Hoãn quản lý khách tiềm năng giúp ghi danh hoạt động độc lập với CRM.

## Yêu cầu và tiêu chí nghiệm thu

**Actors:** ADMISSION, PRINCIPAL, GUARDIAN, ACCOUNTANT. **Lifecycle:** NEW → CONSULTING → APPLIED → APPROVED → ENROLLED; VISITED là milestone tùy chọn; WAITLISTED/REJECTED/CANCELLED có lý do. Approval và enrollment là hai bước riêng.

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-ADM-01 | Quản lý lead, lịch tư vấn, hồ sơ, ngày nhập học dự kiến, danh sách chờ. | T-ADM-01: Hồ sơ thiếu tài liệu theo checklist / yêu cầu duyệt / hiển thị mục thiếu và không duyệt nếu bắt buộc. |
| FR-ADM-02 | Duyệt/từ chối và giữ chỗ theo policy; enrollment kiểm tra lại capacity và điều kiện thanh toán nếu có. | T-ADM-02: Hồ sơ approved nhưng lớp hết chỗ / nhập học / không vượt capacity, đề xuất waitlist/chọn lớp. |
| FR-ADM-03 | Chuyển hồ sơ thành student/enrollment đúng một lần; đối chiếu khoản đặt cọc qua FIN. | T-ADM-03: Retry yêu cầu nhập học / không tạo trẻ, ghi danh hoặc khoản thu thứ hai. |

**Exceptions:** hồ sơ trùng, hủy sau đặt cọc, đổi cơ sở, quá hạn giữ chỗ. Q-07.
