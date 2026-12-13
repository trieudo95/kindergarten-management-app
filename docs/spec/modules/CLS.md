# CLS · Lớp, ghi danh và phân công lớp

[Bản đồ đặc tả](../README.md) · Bản đề xuất 0.2.0 · P0

| Phân công | Nội dung |
|---|---|
| Người duyệt nghiệp vụ đề xuất | Hiệu trưởng |
| Dữ liệu mô-đun chịu trách nhiệm | Lớp chính, ghi danh, phân công giáo viên vào lớp |
| Hợp đồng với mô-đun khác | Nhận nhân sự đủ điều kiện từ EMP và lịch ORG. ATT đọc danh sách theo ngày, FIN đọc lịch sử hiệu lực. |

Xem danh sách tại một ngày trong quá khứ phải trả về lớp cũ. Chuyển lớp trong ngày khi trường đang giữ trẻ cần xác nhận bàn giao nội bộ và ghi nơi thực tế.

## Yêu cầu và tiêu chí nghiệm thu

**Actors:** PRINCIPAL, VICE_PRINCIPAL, TEACHER (read scope). **Flow:** tạo lớp → gán nhóm tuổi/capacity → phân công giáo viên → ghi danh → chuyển lớp/kết thúc. Ghi danh có effective dates; capacity tính theo khoảng hiệu lực và policy tương ứng.

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-CLS-01 | Tạo lớp theo campus/năm học/nhóm tuổi; validate sức chứa, độ tuổi, loại lớp theo policy. | T-CLS-01: Lớp đạt capacity tại ngày bắt đầu / ghi danh thêm / reject hoặc xử lý ngoại lệ được pháp luật và policy cho phép, không bypass. |
| FR-CLS-02 | Mỗi trẻ tối đa một enrollment lớp chính active tại một thời điểm. | T-CLS-02: Trẻ đã active lớp A / thêm lớp B với thời gian chồng / reject. |
| FR-CLS-03 | Chuyển lớp atomically về nghiệp vụ: đóng enrollment cũ và mở mới cùng mốc; giữ dữ liệu lịch sử. | T-CLS-03: Chuyển A→B ngày 15 / xem roster ngày 14 và 15 / lần lượt A và B; báo cáo cũ không đổi. |
| FR-CLS-04 | Kiểm soát race condition ghi danh/chuyển lớp đồng thời; không vượt capacity. | T-CLS-04: Còn một chỗ / hai yêu cầu đồng thời / tối đa một thành công. |
| FR-CLS-05 | Quản lý duy nhất phân công vào lớp, gồm vai trò chính/phụ/dạy thay và khoảng hiệu lực trong thời hạn công tác do EMP xác nhận. Hiển thị ca thiếu phân công. | T-CLS-05: Assignment hết hạn / giáo viên truy cập lớp / bị từ chối action nghiệp vụ. |
| FR-CLS-06 | Kết thúc ghi danh theo ngày hiệu lực khi thôi học, tốt nghiệp hoặc chuyển cơ sở. Hiển thị việc còn mở về bàn giao, tiền dư và quyền truy cập. | T-CLS-06: Trẻ đã tiếp nhận và đang chờ đón / đến mốc thôi học / vẫn còn trên danh sách phải bàn giao, ngừng xếp suất kỳ sau và chuyển FIN đối soát. |

**Exceptions:** lớp ghép, chuyển cơ sở, giữa năm, bảo lưu, lên lớp hàng loạt phải preview và có audit. Q-04.
