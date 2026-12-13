# HLT · Sức khỏe và sự cố

[Bản đồ đặc tả](../README.md) · Bản đề xuất 0.2.0 · P0/P1

| Phân công | Nội dung |
|---|---|
| Người duyệt nghiệp vụ đề xuất | Phụ trách y tế |
| Dữ liệu mô-đun chịu trách nhiệm | Dị ứng có nguồn, cảnh báo, sự cố và tiến độ liên hệ |
| Hợp đồng với mô-đun khác | Chia sẻ cảnh báo tối thiểu cho bếp, lớp. Hồ sơ chi tiết và quyền đóng sự cố thuộc y tế theo quy trình trường. |

Khi hai nguồn báo dị ứng khác nhau, giữ cả nguồn, thời điểm và trạng thái chờ xác minh. Bếp cần biết suất nào đang chờ xử lý.

## Yêu cầu và tiêu chí nghiệm thu

**Actors:** MEDICAL, TEACHER trong phạm vi, GUARDIAN, PRINCIPAL. P0: dị ứng, cảnh báo, incident và escalation. P1: số đo tăng trưởng, khám định kỳ, medication workflow có phê duyệt. Hệ thống không chẩn đoán hoặc chỉ định thuốc.

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-HLT-01 (P0) | Quản lý cảnh báo dị ứng/sức khỏe, nguồn xác nhận, trạng thái, kế hoạch ứng phó do người có thẩm quyền cung cấp. | T-HLT-01: Trẻ có dị ứng đã xác nhận / teacher xem roster và kitchen xem suất ăn / thấy cảnh báo cần thiết nhưng không lộ bệnh sử không liên quan. |
| FR-HLT-02 (P0) | Ghi sự cố, thời điểm, quan sát, hành động thực tế, người phụ trách, liên hệ phụ huynh, trạng thái follow-up. | T-HLT-02: Incident nghiêm trọng được ghi / tạo cảnh báo khẩn, hiển thị trạng thái gửi; không chờ hệ thống để xử lý cấp cứu. |
| FR-HLT-03 (P0) | Sửa incident bằng bổ sung/correction, lưu nguồn, actor, thời điểm; quyền xem chi tiết được giới hạn. | T-HLT-03: Incident đã hoàn tất / bổ sung thông tin / event gốc còn, không gửi cho lớp/phụ huynh khác. |
| FR-HLT-04 (P1) | Theo dõi cân nặng, chiều cao, ngày đo, đơn vị, tuổi/giới tính và reference growth chart được xác minh. | T-HLT-04: Nhập số đo / hiển thị đúng đơn vị, biểu đồ và phiên bản chuẩn; dữ liệu thiếu không tạo kết luận tự động. |
| FR-HLT-05 (P1) | Nếu trường cho phép hỗ trợ dùng thuốc: lưu yêu cầu, chỉ dẫn đã xác nhận, quyền, thời điểm thực hiện, kết quả và exception. | T-HLT-05: Thiếu authorization hợp lệ / yêu cầu ghi nhận cấp thuốc theo workflow / chặn xác nhận thông thường và chuyển quy trình xử lý của trường. |

Q-10, Q-13: quy trình y tế, sự cố, lịch đo, người xác nhận, retention. Không đưa chi tiết y tế vào push notification ngoài mức cần thiết.
