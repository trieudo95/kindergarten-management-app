# ORG · Tổ chức và lịch trường

[Bản đồ đặc tả](../README.md) · Bản đề xuất 0.2.0 · P0

| Phân công | Nội dung |
|---|---|
| Người duyệt nghiệp vụ đề xuất | Hiệu trưởng |
| Dữ liệu mô-đun chịu trách nhiệm | Cơ sở, năm học, ngày hoạt động và sổ phiên bản chính sách |
| Hợp đồng với mô-đun khác | Cấp lịch theo cơ sở cho CLS, ATT, NUT, FIN. Mỗi bộ phận soạn nội dung quy tắc của mình, ORG giữ phạm vi, người duyệt và ngày hiệu lực. |

Khi nghỉ bù hoặc mở lớp hè, xem trước các lớp, suất và kỳ phí bị tác động. Ngày đổi lịch đã phát sinh thu cần danh sách đối soát.

## Yêu cầu và tiêu chí nghiệm thu

**Actors:** OWNER, PRINCIPAL, ADMIN được ủy quyền. **Preconditions:** tenant active, quyền cấu hình đúng scope. **Output:** cơ sở, năm học, lịch hoạt động, policy version dùng chung cho các module.

| ID | Requirement | Acceptance criteria (Given / When / Then) |
|---|---|---|
| FR-ORG-01 | Tạo, cập nhật, ngừng hoạt động school/campus; code duy nhất trong tenant. | T-ORG-01: Có tenant active / tạo hai campus cùng code / lần thứ hai bị từ chối; tenant khác có thể có code trùng. |
| FR-ORG-02 | Quản lý năm học, ngày học, ngày nghỉ, lịch đặc biệt theo campus; ngừng cơ sở phải xử lý các ghi danh đang hiệu lực. | T-ORG-02: Campus còn trẻ đang học / yêu cầu đóng / báo blocker và không làm mất ghi danh. |
| FR-ORG-03 | Ngày nghiệp vụ theo timezone campus; phân biệt ngày học và ngày dương lịch. | T-ORG-03: Timestamp UTC 17:30 ngày 12/12 tại VN / quy đổi / ngày nghiệp vụ 13/12; lịch nghỉ 13/12 được áp dụng. |
| FR-ORG-04 | Lưu phạm vi, nguồn, phiên bản, người duyệt và kỳ hiệu lực của chính sách. CLS, ATT, NUT và FIN quản lý nội dung quy tắc chuyên môn. | T-ORG-04: Policy A đã dùng / duyệt policy B có hiệu lực tháng sau / bản ghi cũ giữ A, dữ liệu mới chọn B đúng ngày. |
| FR-ORG-05 | Lưu lịch thay thế, phạm vi lớp/cơ sở và lý do đóng hoặc mở đột xuất. Trước khi áp dụng, liệt kê các bữa đã chốt và kỳ đã phát hành bị ảnh hưởng. | T-ORG-05: Cơ sở A nghỉ bù sau chốt bữa / duyệt lịch mới / sinh việc đối soát cho A, giữ lịch của B và giữ nguyên bản ghi đã chốt. |

**Exceptions:** thiếu lịch hoặc policy hiệu lực → không tự chọn mặc định cho tính phí hay quyết định an toàn. Q-02, Q-04, Q-05.
