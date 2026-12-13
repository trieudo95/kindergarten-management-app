# COM · Thông báo và liên lạc

[Bản đồ đặc tả](../README.md) · Bản đề xuất 0.2.0 · P0/P1

| Phân công | Nội dung |
|---|---|
| Người duyệt nghiệp vụ đề xuất | Văn phòng trường |
| Dữ liệu mô-đun chịu trách nhiệm | Nội dung công bố, nhóm người nhận và các lần gửi |
| Hợp đồng với mô-đun khác | Đọc đối tượng đủ quyền tại thời điểm gửi, kiểm tra lại khi mở. Các bên phát sinh sự kiện giữ dữ liệu gốc. |

Ưu tiên hộp thư trong ứng dụng và một kênh trường sử dụng được. Với sự cố, người phụ trách gọi theo danh sách liên hệ đã xác minh và ghi kết quả.

## Yêu cầu và tiêu chí nghiệm thu

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-COM-01 (P0) | Announcement theo audience, draft/publish, thông báo đón trả và học phí; chỉ gửi đúng người có quyền. | T-COM-01: Guardian đã bị thu hồi / mở thông báo cũ / không xem chi tiết; thông báo mới không gửi người đó. |
| FR-COM-02 (P0) | Theo dõi trạng thái queued/sent/failed và retry idempotent; phân biệt gửi thành công với người dùng đã đọc. | T-COM-02: Provider lỗi sau khi check-out / bàn giao vẫn thành công; thông báo retry và hiển thị lỗi gửi. |
| FR-COM-03 (P0) | Push/email chỉ mang nội dung tối thiểu; file/media riêng tư cần kiểm tra quyền và cơ sở xử lý. | T-COM-03: Người ngoài scope có URL ảnh / truy cập / bị từ chối; thông báo không chứa hồ sơ y tế đầy đủ. |
| FR-COM-04 (P1) | Nhắn tin theo quan hệ guardian–school/class; hỗ trợ giờ phản hồi, quản trị nội dung và lưu giữ theo policy. | T-COM-04: Guardian không liên kết lớp / tạo conversation / reject. |

Q-09, Q-13, Q-17: kênh gửi, nhà cung cấp, ngôn ngữ, consent, giờ liên lạc, escalation.
