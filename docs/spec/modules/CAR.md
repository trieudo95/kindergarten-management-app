# CAR · Nhật ký chăm sóc

[Bản đồ đặc tả](../README.md) · Bản đề xuất 0.2.0 · P0

| Phân công | Nội dung |
|---|---|
| Người duyệt nghiệp vụ đề xuất | Giáo viên chủ nhiệm |
| Dữ liệu mô-đun chịu trách nhiệm | Quan sát của từng trẻ, bản công bố và đính chính |
| Hợp đồng với mô-đun khác | Dùng danh sách có mặt và cảnh báo cần biết. COM chỉ nhận thông tin bản đã công bố. |

Cho chọn nhiều trẻ khi cùng tham gia một hoạt động. Giáo viên xác nhận giá trị từng trẻ với ăn, ngủ và ngoại lệ trước khi công bố.

## Yêu cầu và tiêu chí nghiệm thu

**Actors:** TEACHER, ASSISTANT, GUARDIAN, PRINCIPAL. **Data:** bữa ăn (lượng/đơn vị hoặc mức độ), giấc ngủ (bắt đầu/kết thúc), vệ sinh, hoạt động, tâm trạng quan sát, ghi chú, attachment. NOT_RECORDED khác với không ăn/không ngủ. Không tự tạo nhận xét chưa quan sát.

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-CAR-01 | Ghi nhận từng trẻ hoặc batch theo roster; chỉ áp dụng giá trị do giáo viên xác nhận, cho phép chỉnh riêng. | T-CAR-01: Chọn 20 trẻ, bỏ chọn trẻ nghỉ / lưu / chỉ trẻ được chọn có log; giữ trường khác. |
| FR-CAR-02 | Daily report DRAFT → PUBLISHED → REVISED; guardian chỉ xem bản được publish cho con mình. | T-CAR-02: Report draft có ghi chú / guardian mở / không thấy; publish / thấy bản được duyệt. |
| FR-CAR-03 | Validate sleep time, meal units, dates; phân biệt unknown và zero; hiển thị cảnh báo dị ứng có quyền. | T-CAR-03: Giờ ngủ kết thúc trước bắt đầu / lưu / reject; chưa ghi bữa ăn / không hiển thị là 0%. |
| FR-CAR-04 | Sửa báo cáo đã publish bằng revision, audit và thông báo khi nội dung quan trọng thay đổi. | T-CAR-04: Report đã gửi / correction / parent thấy phiên bản mới, lịch sử được giữ theo quyền. |

Q-09: trường dữ liệu, tần suất, quy trình duyệt, tiêu chuẩn ảnh và số lần thông báo.
