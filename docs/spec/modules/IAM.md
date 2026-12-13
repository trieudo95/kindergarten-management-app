# IAM · Tài khoản và phân quyền

[Bản đồ đặc tả](../README.md) · Bản đề xuất 0.2.0 · P0

| Phân công | Nội dung |
|---|---|
| Người duyệt nghiệp vụ đề xuất | Quản trị quyền |
| Dữ liệu mô-đun chịu trách nhiệm | Tài khoản, phiên và quyền theo cơ sở, lớp, trẻ |
| Hợp đồng với mô-đun khác | Nhận quan hệ từ STU và phân công từ CLS/EMP. Bên xử lý hành động kiểm tra quan hệ hiện hành ngay lúc ghi. |

Một người vừa là giáo viên vừa là phụ huynh cần chọn ngữ cảnh. Khi nghỉ việc chỉ đóng quyền công tác, quyền xem con còn căn cứ riêng.

## Yêu cầu và tiêu chí nghiệm thu

**Actors:** ADMIN, PRINCIPAL, người dùng đã xác thực. **Flow:** invite → verify identity → assign role/scope → active → suspend/revoke. Tài khoản và hồ sơ nhân viên/phụ huynh độc lập.

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-IAM-01 | Xác thực, mời tài khoản, cấp/thu hồi quyền theo scope; ghi audit khi quyền thay đổi. | T-IAM-01: Giáo viên chưa active / truy cập / từ chối; sau khi kích hoạt và cấp quyền lớp / chỉ truy cập lớp đó. |
| FR-IAM-02 | Enforce tenant, role, scope, resource relation trên server cho mọi endpoint, export và file. | T-IAM-02: User tenant A / yêu cầu student ID tenant B / từ chối, không trả dữ liệu hoặc gợi ý tồn tại. |
| FR-IAM-03 | Thu hồi quyền có hiệu lực theo SLA bảo mật đã duyệt; action nhạy cảm kiểm tra quyền hiện hành. | T-IAM-03: Teacher hết phân công / gọi API bằng phiên cũ / từ chối thao tác lớp cũ. |
| FR-IAM-04 | Không mặc nhiên cấp quyền đọc dữ liệu trẻ cho admin kỹ thuật; truy cập hỗ trợ đặc biệt có phê duyệt, hạn dùng, audit. | T-IAM-04: Admin kỹ thuật không có scope / mở hồ sơ y tế hoặc file / bị từ chối. |
| FR-IAM-05 | Thu hồi từng vai trò và từng quan hệ độc lập. Xác minh lại khi đổi số điện thoại hoặc khôi phục tài khoản dùng trên máy chung. | T-IAM-05: Một giáo viên cũng là mẹ của trẻ / kết thúc phân công / phiên đang mở mất quyền lớp, tài khoản vẫn xem được phần đã công bố cho con. |

**Errors:** UNAUTHENTICATED, ACCESS_DENIED, RESOURCE_NOT_FOUND (không tiết lộ tài nguyên ngoài scope), ACCOUNT_DISABLED. Q-03, Q-13.
