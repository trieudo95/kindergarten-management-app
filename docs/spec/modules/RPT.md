# RPT · Báo cáo và xuất dữ liệu

[Bản đồ đặc tả](../README.md) · Bản đề xuất 0.2.0 · P0/P1

| Phân công | Nội dung |
|---|---|
| Người duyệt nghiệp vụ đề xuất | Hiệu trưởng và kế toán |
| Dữ liệu mô-đun chịu trách nhiệm | Định nghĩa chỉ tiêu, bộ lọc, quyền xuất và thời điểm số liệu |
| Hợp đồng với mô-đun khác | Đọc dữ liệu đã xác nhận từ mô-đun sở hữu. Sai số liệu được chuyển về nơi phát sinh để hiệu chỉnh. |

Tách ‘đã đến trong ngày’ khỏi ‘đang ở trường’. Cả hai cần nhóm theo trẻ duy nhất khi có tái nhập, hiển thị mốc cập nhật.

## Yêu cầu và tiêu chí nghiệm thu

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-RPT-01 (P0) | Dashboard sĩ số active, present/absent/not recorded/checked out, trẻ chưa được đón; filter campus/date/class. | T-RPT-01: Có trẻ chưa điểm danh / dashboard không tự xếp absent; tổng từng nhóm khớp roster theo ngày. |
| FR-RPT-02 (P0) | Báo cáo phải thu, đã thu, dư nợ, khoản chưa phân bổ; filter và đối chiếu số liệu chi tiết. | T-RPT-02: Tổng hợp theo kỳ / total khớp ledger nghiệp vụ; hiển thị as-of time và phạm vi. |
| FR-RPT-03 (P0) | Export có permission riêng, scope, field masking, audit; không chứa dữ liệu ngoài bộ lọc được phép. | T-RPT-03: Teacher export lớp A / dữ liệu lớp B và tài chính không xuất hiện. |
| FR-RPT-04 (P1) | Báo cáo bếp, sức khỏe, giáo dục theo mẫu đã duyệt; hỗ trợ biểu mẫu và version. | T-RPT-04: Mẫu thay đổi / export mới theo version hiệu lực, báo cáo cũ có thể truy vết. |
| FR-RPT-05 | Định nghĩa số trẻ đã đến, đang ở trường, đã về và chưa xác định theo ngày nghiệp vụ, cơ sở và mốc truy vấn. Cho truy từ tổng xuống danh sách được phép. | T-RPT-05: Trẻ đến, về rồi quay lại trong ngày / xem cuối buổi khi đang ở trường / đã đến bằng một, đang ở trường bằng một, đã về tại thời điểm đó bằng không. |
