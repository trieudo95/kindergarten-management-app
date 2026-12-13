# EMP · Nhân sự và điều động cơ sở

[Bản đồ đặc tả](../README.md) · Bản đề xuất 0.2.0 · P0

| Phân công | Nội dung |
|---|---|
| Người duyệt nghiệp vụ đề xuất | Hiệu trưởng hoặc nhân sự |
| Dữ liệu mô-đun chịu trách nhiệm | Hồ sơ nhân viên, thời gian làm việc, điều động cơ sở và ca |
| Hợp đồng với mô-đun khác | Cấp tình trạng làm việc cho CLS, IAM và HRP. CLS là nơi duy nhất ghi phân công vào lớp. |

Khi giáo viên dạy thay, lưu ngày và ca hiệu lực. Quyền xem lớp phải kết thúc cùng phân công.

## Yêu cầu và tiêu chí nghiệm thu

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-EMP-01 | Quản lý mã nhân viên, contact, chức danh, qualification, trạng thái, hồ sơ có hạn theo scope. | T-EMP-01: Mã trùng tenant / lưu / reject; hồ sơ nhân sự không hiển thị cho phụ huynh. |
| FR-EMP-02 | Quản lý nhiệm vụ theo cơ sở, ca và thời gian làm việc. Khi kết thúc nhiệm vụ, báo CLS và IAM rà soát phân công và thu hồi quyền công tác liên quan. | T-EMP-02: Nhân viên nghỉ việc / đóng phân công và quyền công tác liên quan theo policy; lịch sử công việc giữ nguyên. |

Q-16: danh mục nhân sự, quy trình phê duyệt, giấy tờ và thời hạn.
