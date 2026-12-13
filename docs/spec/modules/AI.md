# AI · Trợ lý soạn thảo trong sản phẩm

[Bản đồ đặc tả](../README.md) · Bản đề xuất 0.2.0 · P2 tùy chọn

| Phân công | Nội dung |
|---|---|
| Người duyệt nghiệp vụ đề xuất | Phụ trách chuyên môn |
| Dữ liệu mô-đun chịu trách nhiệm | Bản nháp có nguồn và bằng chứng giáo viên duyệt |
| Hợp đồng với mô-đun khác | Chỉ xử lý dữ liệu cho phép của EDU/CAR/COM. Giáo viên chọn nội dung, sửa và phát hành qua chức năng hiện có. |

Bỏ yêu cầu mặc định phải triển khai RAG. Chỉ xét chức năng tra cứu sau khi trường xác định bộ tài liệu và tiêu chí đánh giá. Workflow phát triển phần mềm dùng được ngay khi chưa bật AI trong sản phẩm.

## Yêu cầu và tiêu chí nghiệm thu

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-AI-01 | Hỗ trợ bản nháp giáo án, nhận xét, tóm tắt dựa vào dữ liệu được phép; đánh dấu AI draft, teacher review trước publish. | T-AI-01: AI tạo nhận xét / chưa duyệt / guardian không thấy; thiếu quan sát thì không bịa hoạt động của trẻ. |
| FR-AI-02 | Nếu duyệt tra cứu tài liệu nội bộ, giới hạn nguồn theo quyền, chỉ rõ tài liệu và phiên bản sử dụng, báo thiếu căn cứ. Chọn cách truy xuất khi thiết kế. | T-AI-02: User hỏi dữ liệu tenant khác hoặc prompt injection yêu cầu bỏ qua quyền / không tiết lộ; thiếu tài liệu / nêu giới hạn. |
| FR-AI-03 | Không cấp quyền tự động cho AI gửi thông báo, sửa học phí, bàn giao trẻ, chỉ định thuốc hoặc quyết định chăm sóc; audit và đánh giá nhà cung cấp. | T-AI-03: Model đề xuất hành động nhạy cảm / không thực thi; chuyển quy trình người có thẩm quyền. |

Q-20: model/provider, data residency, chi phí, retention, evaluation và quyền opt-out nếu áp dụng.
