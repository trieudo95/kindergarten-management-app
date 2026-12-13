# Quy trình xuyên mô-đun

[Bản đồ đặc tả](README.md) · 0.2.0 đề xuất

### WF-01 — Nhập học

1. Staff xác minh hồ sơ trẻ và guardian; tạo hồ sơ hoặc liên kết hồ sơ hiện có.
2. Kiểm tra năm học, lớp, độ tuổi, sức chứa và điều kiện ghi danh theo policy hiệu lực.
3. Tạo enrollment và gán điều kiện tính phí; tạo quyền guardian đã xác minh.
4. Phát StudentEnrolled; cập nhật roster; FIN tạo draft khoản phí nếu cần; COM gửi thông báo.
5. Reconcile các tác vụ downstream thất bại. Không tạo enrollment trùng khi retry.

**Exceptions:** lớp đầy, hồ sơ trùng, phí chưa đủ, guardian chưa xác minh. **Trace:** FR-STU-01..03, FR-CLS-01..04, FR-ADM-03 (P1), FR-FIN-03.

### WF-02 — Một ngày vận hành trường

| Step | Actor | Action | Output / handoff |
|---|---|---|---|
| 1 | Teacher | Mở roster và kiểm tra cảnh báo | Trẻ cần lưu ý, đơn nghỉ |
| 2 | Teacher | Tiếp nhận/check-in hoặc ghi vắng | Attendance thực tế, thông báo |
| 3 | Kitchen | Dự báo/chốt suất, xác minh dị ứng | Suất ăn phù hợp, exception |
| 4 | Teacher | Ghi nhận ăn, ngủ, hoạt động | Daily report draft |
| 5 | Medical/Teacher | Xử lý sự cố nếu có | Health incident, cảnh báo |
| 6 | Teacher/Security | Xác minh người đón và bàn giao | Check-out event |
| 7 | Teacher | Review/publish báo cáo ngày | Parent report, notification |
| 8 | Principal | Đối soát trẻ chưa bàn giao và dữ liệu thiếu | Danh sách xử lý cuối ngày |

**Trace:** ATT, CAR, HLT, NUT, COM, RPT. Không bỏ qua xác minh khi thao tác hàng loạt.

### WF-03 — Xin nghỉ và ảnh hưởng đến phí/suất ăn

```mermaid
flowchart TD
    A[Guardian submits leave] --> B[Authorized staff reviews]
    B --> C{Confirmed?}
    C -->|No| D[Notify decision]
    C -->|Yes| E[LeaveRequestConfirmed]
    E --> F[Attendance: planned absence]
    E --> G[Kitchen: evaluate cutoff]
    E --> H[Billing: evaluate eligibility]
    F --> I[Reconcile actual attendance]
    G --> J[Update forecast or amendment]
    H --> K[Draft eligible credit or no credit]
```

**Invariant:** đơn nghỉ, hiện diện, suất ăn và phí khác nhau. Việc hủy đơn/đến trường bất ngờ tạo reconciliation theo policy, không tự rollback giao dịch đã phát hành. Trace BR-06, FR-ATT-04, FR-NUT-03, FR-FIN-02.

### WF-04 — Thu phí tháng

Lập kỳ → chốt dữ liệu tính phí theo policy → preview breakdown và exception → accountant review → issue → thông báo → xác nhận payment → allocation → đối soát → xử lý credit/refund theo quyền. Nếu dữ liệu attendance hoặc policy chưa đủ, giữ draft và ghi blocker; không phát hành ước lượng thành khoản phải thu thực tế.

### WF-05 — Sự cố sức khỏe và an toàn

Nhân viên thực hiện quy trình chăm sóc/cấp cứu của trường trước; ghi nhận sự cố và người phụ trách; liên hệ phụ huynh bằng kênh phù hợp; lưu kết quả liên hệ, hành động, follow-up; review và đóng sự cố. Nếu thông báo điện tử lỗi, chuyển kênh dự phòng đã xác định. Hệ thống không quyết định cấp cứu, điều trị hoặc tự đóng incident vì đã gửi tin.

### WF-06 — Thôi học giữa kỳ

Văn phòng xác minh yêu cầu và ngày kết thúc → CLS đóng khoảng ghi danh → ATT giữ các lượt đang bàn giao → NUT rà suất đã chốt và dừng dự báo sau ngày kết thúc → FIN lập bảng còn nợ, tiền dư hoặc đặt cọc → kế toán duyệt xử lý → IAM/STU rà từng quyền xem lịch sử theo căn cứ đã duyệt. Khi một bước lỗi, người phụ trách mở lại bước đó theo mã hồ sơ, giữ kết quả những bước đã hoàn tất. Nghiệm thu bằng FR-CLS-06, FR-FIN-05, FR-STU-04 và T-EVT-02.
