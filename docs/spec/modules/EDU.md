# EDU · Kế hoạch giáo dục và quan sát

[Bản đồ đặc tả](../README.md) · Bản đề xuất 0.2.0 · P1

| Phân công | Nội dung |
|---|---|
| Người duyệt nghiệp vụ đề xuất | Phó hiệu trưởng chuyên môn |
| Dữ liệu mô-đun chịu trách nhiệm | Mục tiêu theo độ tuổi, giáo án, quan sát và minh chứng |
| Hợp đồng với mô-đun khác | Đọc nhóm tuổi từ CLS. CAR có thể liên kết hoạt động đã diễn ra, tránh giáo viên gõ lại nội dung chung. |

Duyệt mẫu theo năm học, cho phép chỉnh theo nhóm tuổi. Chỉ chia sẻ phần đã chọn cho đúng gia đình.

## Yêu cầu và tiêu chí nghiệm thu

**Actors:** TEACHER, VICE_PRINCIPAL, PRINCIPAL, GUARDIAN. **Flow:** chương trình → kế hoạch năm/tháng/tuần → giáo án → review → hoạt động → quan sát/đánh giá → publish nếu phù hợp. Không xếp hạng trẻ theo điểm mặc định.

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-EDU-01 | Quản lý mục tiêu theo nhóm tuổi, lĩnh vực phát triển, kế hoạch và tài liệu học liệu có version. | T-EDU-01: Curriculum đổi / giáo án cũ vẫn tham chiếu version cũ; kế hoạch mới chọn version hiệu lực. |
| FR-EDU-02 | Giáo án DRAFT → SUBMITTED → APPROVED hoặc CHANGES_REQUESTED; sửa bản approved cần revision. | T-EDU-02: Teacher submit / reviewer yêu cầu sửa / lưu nhận xét và trạng thái; chỉ bản approved được đánh dấu sẵn sàng triển khai. |
| FR-EDU-03 | Ghi nhận quan sát theo mục tiêu phát triển, thời điểm, minh chứng; tách bản nội bộ với bản chia sẻ. | T-EDU-03: Assessment draft hoặc của trẻ khác / guardian truy cập / từ chối; bản published đúng con được xem. |
| FR-EDU-04 | Quản lý sự kiện/ngoại khóa, thông báo và đăng ký/đồng ý riêng nếu cần. | T-EDU-04: Sự kiện yêu cầu đồng ý / danh sách tham gia chỉ gồm đăng ký hợp lệ, không suy từ quyền xem thông báo. |

Q-12: mẫu giáo án, rubric, quyền duyệt, chương trình và biểu mẫu chính thức.
