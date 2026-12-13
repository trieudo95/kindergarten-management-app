# Sổ quyết định cần xác nhận

[Bản đồ đặc tả](README.md) · Chỉ các yêu cầu phụ thuộc vào câu hỏi đang mở mới chờ quyết định. Khi có trả lời, ghi mã quyết định, người duyệt, nguồn, phạm vi, ngày hiệu lực và FR cần cập nhật trên dòng tương ứng.

Tất cả mục dưới đây đang OPEN. Owner là vai trò đề xuất. Agent không được chuyển trạng thái thành resolved nếu chưa có quyết định được ghi nhận.

| ID | Question / decision required | Owner | Affected scope / priority |
|---|---|---|---|
| Q-01 | Loại trường, quy mô, số cơ sở, mô hình khách hàng SaaS, quy trình thực tế và outcome pilot? | PO/Principal | P0 scope |
| Q-02 | Lịch học/ngày lễ, năm học, lịch hè và ngày hoạt động từng campus? | Principal | ORG/ATT/FIN P0 |
| Q-03 | Role, field-level access, approval, admin support, revocation SLA? | Principal/Security | IAM P0 |
| Q-04 | Giới hạn sĩ số/tuổi, lớp ghép, ngoại lệ hợp pháp, tiêu chuẩn phân công? | Principal/Legal | CLS P0 |
| Q-05 | Giờ đón trả, ca học, re-entry, late pickup, cutoff, phương thức điểm danh? | Principal/Teacher | ATT P0 |
| Q-06 | Xác minh guardian/người đón, ủy quyền tạm, tranh chấp và escalation? | Principal/Legal | STU/ATT P0 |
| Q-07 | Checklist nhập học, giữ chỗ, đặt cọc, waitlist, duyệt và hủy? | Admission/Accountant | ADM P1 |
| Q-08 | Quy trình khi offline/mất điện, sổ dự phòng, đối soát và sửa điểm danh? | Principal/Security | ATT P0 |
| Q-09 | Báo cáo ngày gồm gì, thời điểm publish, ảnh, mức duyệt, thông báo sửa? | Teacher/Principal | CAR/COM P0 |
| Q-10 | Nguồn dị ứng, xác nhận y tế, xử lý sự cố, thuốc, lịch đo tăng trưởng? | Medical/Principal | HLT/NUT P0/P1 |
| Q-11 | Thành phần, suất ăn, cut-off, thay món, nguồn lô, kiểm thực, lưu mẫu? | Kitchen/Medical | NUT P0/P1, INV P2 |
| Q-12 | Chương trình/mẫu giáo án, rubric, đánh giá, ngoại khóa và approval? | Vice Principal | EDU P1 |
| Q-13 | Căn cứ xử lý, quyền trẻ/guardian, media, retention, data request, nhà cung cấp? | Legal/Security | All P0 |
| Q-14 | Học phí, giảm/hoàn phí, tiền ăn, ngày nghỉ, kỳ, rounding và công thức? | Accountant/Owner | FIN P0 |
| Q-15 | Phương thức thanh toán, đối soát, credit, overpayment, invoice pháp lý? | Accountant | FIN P0 |
| Q-16 | Hồ sơ nhân sự, phân công, nghỉ việc, dữ liệu lương, quy định lao động? | HR/Principal | EMP P0, HRP P2 |
| Q-17 | Kênh liên lạc, fallback khẩn cấp, SLA, giờ gửi, read receipt, provider? | Principal/PO | COM P0/P1 |
| Q-18 | Workload, KPI baseline, SLO, RPO/RTO, ngân sách, thiết bị/mạng, rollout? | PO/Tech lead | NFR P0 |
| Q-19 | Kho, payroll có trong sản phẩm hay tích hợp hệ thống hiện có? | Owner/HR | P2 |
| Q-20 | Use cases AI được phép, model/provider, dữ liệu, eval, human review, opt-out? | PO/Security | AI P2 |

## Rủi ro vận hành

| Risk | Impact | Mitigation / gate |
|---|---|---|
| R-01: bàn giao sai người | Critical | Verify current authorization, manual fallback, audit, ATT negative tests |
| R-02: lộ dữ liệu trẻ/ảnh/y tế | Critical | Deny by default, resource scope, private files, privacy review |
| R-03: sai suất ăn/dị ứng | Critical | Ingredient validation, warning, human confirmation, change recheck |
| R-04: thu phí trùng/sai | High | Policy snapshot, idempotency, reconciliation, approval |
| R-05: giáo viên không sử dụng vì tốn thao tác | High | Quan sát thực tế, batch có kiểm soát, usability pilot |
| R-06: quy định thay đổi | High | Versioned policy, owner, legal verification trước release |
| R-07: mạng hoặc provider mất kết nối | High | Fallback, retry, visible failure, reconciliation |
| R-08: AI tạo nội dung không đúng | High | Human review, grounding, synthetic eval, no autonomous sensitive action |
