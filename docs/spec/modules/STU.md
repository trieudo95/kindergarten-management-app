# STU · Trẻ, gia đình và người đón

[Bản đồ đặc tả](../README.md) · Bản đề xuất 0.2.0 · P0

| Phân công | Nội dung |
|---|---|
| Người duyệt nghiệp vụ đề xuất | Văn phòng trường |
| Dữ liệu mô-đun chịu trách nhiệm | Hồ sơ trẻ, quan hệ gia đình, ủy quyền đón và lựa chọn chia sẻ |
| Hợp đồng với mô-đun khác | Cung cấp cho ATT kết quả xác minh theo trẻ và thời điểm. COM tra phạm vi chia sẻ trước khi gửi. CLS giữ lịch sử lớp. |

Hai anh chị em có thể dùng chung số liên hệ. Tìm tên có dấu hoặc số điện thoại chỉ đưa ra ứng viên, nhân viên xác minh trước khi liên kết.

## Yêu cầu và tiêu chí nghiệm thu

**Actors:** PRINCIPAL, staff được giao, GUARDIAN. **Flow:** tạo hồ sơ → xác minh quan hệ → cấp quyền → ghi danh → bảo lưu/thôi học/tốt nghiệp → lưu trữ theo policy. Người đón có thể không có tài khoản. Trạng thái hồ sơ không thay thế trạng thái enrollment.

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-STU-01 | CRUD hồ sơ theo scope; validate ngày sinh, mã, dữ liệu bắt buộc; phát hiện khả năng trùng để người có quyền review. | T-STU-01: Mã đã tồn tại hoặc DOB tương lai / lưu / reject; trùng tên và DOB không tự gộp hồ sơ. |
| FR-STU-02 | Quản lý N:M student–guardian, quyền xem, quyền gửi yêu cầu và thời hạn; xác minh quan hệ trước kích hoạt. | T-STU-02: Guardian có hai con, không liên kết trẻ thứ ba / xem danh sách / chỉ thấy hai con có quyền hiệu lực. |
| FR-STU-03 | Quản lý danh sách người đón, xác minh, thời hạn và thu hồi; không suy quyền đón từ quyền xem hồ sơ. | T-STU-03: Người đón bị thu hồi lúc 15:00 / yêu cầu nhận lúc 16:00 / bị từ chối; quyền xem của guardian không tự thay đổi. |
| FR-STU-04 | Lưu lịch sử thay đổi hồ sơ, trạng thái, tài liệu; xử lý lưu trữ/xóa theo retention và legal hold. | T-STU-04: Trẻ thôi học có công nợ hoặc hồ sơ cần giữ / yêu cầu xóa / không hard-delete, ghi nhận yêu cầu xử lý. |
| FR-STU-05 | Ghi lựa chọn sử dụng ảnh theo trẻ, mục đích, kênh, người đại diện, căn cứ và thời điểm hiệu lực. Khi có yêu cầu rút, giao người xử lý nội dung đã phát hành. | T-STU-05: Gia đình cho phép chia sẻ riêng và từ chối đăng công khai / chọn ảnh nhóm có trẻ đó cho kênh công khai / chặn phát hành ảnh gốc và cho chọn ảnh khác. |
| FR-STU-06 | Tiếp nhận yêu cầu xem, sửa hoặc xóa dữ liệu. Ghi người tiếp nhận, xác minh người yêu cầu, phạm vi, quyết định và kết quả theo từng hệ thống. | T-STU-06: Có yêu cầu xóa, một chứng từ còn phải lưu / người có quyền xử lý / tách phần được xóa và phần phải giữ, ghi căn cứ và phản hồi có thể truy vết. |

**Exceptions:** tranh chấp quyền giám hộ, hồ sơ không xác minh, yêu cầu thay đổi người đón khẩn → chuyển người có thẩm quyền; không tự động cấp quyền. Q-06, Q-13.
