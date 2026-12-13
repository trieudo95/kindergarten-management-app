# HRP · Chấm công và lương

[Bản đồ đặc tả](../README.md) · Bản đề xuất 0.2.0 · P2 có điều kiện

| Phân công | Nội dung |
|---|---|
| Người duyệt nghiệp vụ đề xuất | Nhân sự và kế toán |
| Dữ liệu mô-đun chịu trách nhiệm | Bảng công và kỳ lương nếu trường chọn triển khai |
| Hợp đồng với mô-đun khác | Nhận ca từ EMP. Chỉ trao đổi dữ liệu lương với hệ thống được phép theo Q-19. |

Ưu tiên đánh giá xuất bảng công sang phần mềm trường đang dùng. Giữ hai FR để truy vết, chưa đưa phát triển bộ máy tính lương vào kế hoạch pilot.

## Yêu cầu và tiêu chí nghiệm thu

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-HRP-01 | Lịch làm, chấm công nhân viên, nghỉ phép, tăng ca và phê duyệt. | T-HRP-01: Nghỉ phép approved / lịch hiển thị vắng và cho phép điều phối thay thế; student attendance không bị chỉnh. |
| FR-HRP-02 | Payroll theo kỳ và policy version; preview, approve, lock, correction, quyền xem riêng. | T-HRP-02: Kỳ đã lock / yêu cầu sửa công / tạo adjustment được duyệt; nhân viên không xem lương người khác. |

Q-16, Q-19: công thức lương, bảo hiểm, thuế, nghĩa vụ pháp lý; chưa đặc tả tính lương theo luật.
