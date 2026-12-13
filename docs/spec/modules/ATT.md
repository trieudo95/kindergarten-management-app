# ATT · Điểm danh, nghỉ và bàn giao

[Bản đồ đặc tả](../README.md) · Bản đề xuất 0.2.0 · P0

| Phân công | Nội dung |
|---|---|
| Người duyệt nghiệp vụ đề xuất | Giáo viên phụ trách và hiệu trưởng |
| Dữ liệu mô-đun chịu trách nhiệm | Sự kiện nhận và trả trẻ, đơn nghỉ, biên bản đối chiếu |
| Hợp đồng với mô-đun khác | Đọc ghi danh từ CLS và quyền đón từ STU. Cấp hiện diện cho RPT, biến động cho bếp và kế toán. COM xử lý việc gửi sau khi lưu. |

Phân ba ticket độc lập cho tiếp nhận, bàn giao và đối soát. Bảng cuối ngày ưu tiên trẻ đang ở trường và những lượt ghi tay chưa khớp.

## Yêu cầu và tiêu chí nghiệm thu

**Người tham gia** gồm giáo viên, trợ giảng, bảo vệ được giao quyền, phụ huynh và hiệu trưởng. Khi tiếp nhận, kiểm tra ghi danh, lịch và phân công có hiệu lực. Khi trả, kiểm tra lượt đang được chăm sóc, quyền của nhân viên và người đón tại thời điểm giao. Nếu ghi danh vừa kết thúc, giữ lượt đang mở trong danh sách phải bàn giao của cơ sở cho tới khi có kết quả đối chiếu.

```mermaid
stateDiagram-v2
    [*] --> NOT_RECORDED
    NOT_RECORDED --> PRESENT: check-in
    NOT_RECORDED --> ABSENT: record absence
    ABSENT --> PRESENT: arrival + correction
    PRESENT --> CHECKED_OUT: verified handover
    CHECKED_OUT --> PRESENT: authorized re-entry (if policy allows)
```

Đơn nghỉ: SUBMITTED → CONFIRMED / REJECTED / CANCELLED; đơn đã xác nhận không được ghi đè sự kiện check-in thực tế. Hệ thống không thay cho xác minh trực tiếp của nhân viên.

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-ATT-01 | Check-in theo trẻ/ngày/ca; lưu actor, thời gian thực tế, request ID, scope; chống trùng. | T-ATT-01: Một check-in được gửi lại do mất mạng / chỉ một event nghiệp vụ; thời điểm gốc được giữ. |
| FR-ATT-02 | Check-out chỉ khi trẻ đang được tiếp nhận, người đón có quyền hiệu lực, staff xác minh và ghi nhận bàn giao. | T-ATT-02: Trẻ PRESENT và người đón hợp lệ / check-out / ghi event và cập nhật trạng thái CHECKED_OUT. |
| FR-ATT-03 | Từ chối bàn giao khi thiếu xác minh; ghi incident/exception tối thiểu và hướng dẫn escalation theo policy. | T-ATT-03: Không có check-in hoặc người đón đã bị thu hồi / check-out / reject, không tạo bàn giao thành công. |
| FR-ATT-04 | Guardian gửi/cancel đơn nghỉ; staff xác nhận; cập nhật roster và phát event; không xóa hiện diện thực tế. | T-ATT-04: Đơn nghỉ đã confirmed nhưng trẻ được tiếp nhận / trạng thái PRESENT, hiển thị discrepancy cần xử lý. |
| FR-ATT-05 | Correction bởi quyền riêng, lý do, old/new value và người duyệt khi cần; không xóa event gốc. | T-ATT-05: Nhân viên sửa giờ đón / có correction liên kết event gốc; người không quyền bị từ chối. |
| FR-ATT-06 | Dashboard trẻ chưa tới, đang ở trường, đã về, vắng, quá giờ đón; cảnh báo theo giờ campus. | T-ATT-06: Đến ngưỡng quá giờ, trẻ vẫn PRESENT / cảnh báo đúng người; retry không gửi lặp ngoài policy. |
| FR-ATT-07 | Hỗ trợ thao tác hàng loạt cho điểm danh không nhạy cảm, báo kết quả từng trẻ; không xác nhận đón hàng loạt thiếu xác minh. | T-ATT-07: Batch có một trẻ ngoài scope / không thay đổi trẻ đó; kết quả chỉ rõ bản ghi thành công/thất bại. |
| FR-ATT-08 | Ghi số dòng sổ dự phòng, thời điểm giao thực tế, người giao/nhận, người nhập bù và kết quả đối chiếu. Bản ghi mâu thuẫn cần người có thẩm quyền xử lý. | T-ATT-08: Hai người nhập lại cùng một dòng sổ / lần thứ hai gửi / chỉ có một lượt bàn giao, giờ nhập khác giờ thực tế. Nếu khác người nhận thì mở ngoại lệ. |
| FR-ATT-09 | Tuần tự hóa việc trả một trẻ giữa các cổng. Kiểm tra quyền đón và trạng thái đang ở trường tại lần xác nhận cuối. | T-ATT-09: Hai cổng cùng mở hồ sơ một trẻ / cổng A hoàn tất trước cổng B / chỉ có một bàn giao, cổng B thấy đã giao. Nếu quyền bị thu hồi trước khi ghi thì cả hai bị từ chối. |

**Failure mode:** hệ thống/mạng lỗi → thực hiện quy trình xác minh và sổ bàn giao dự phòng của trường; đồng bộ có đối chiếu, không hiển thị thành công giả. Q-05, Q-06, Q-08.
