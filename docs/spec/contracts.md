# Hợp đồng dùng chung

[Bản đồ đặc tả](README.md) · 0.2.0 đề xuất. Dùng ID bên dưới để tham chiếu từ ticket. Các ngưỡng vận hành chờ đo tại pilot.

## 2. Actors và access control

| Actor / role | Trách nhiệm | Phạm vi mặc định |
|---|---|---|
| OWNER | Quản trị tổ chức, xem tổng hợp | Tenant được giao; không tự động có toàn bộ hồ sơ y tế |
| PRINCIPAL | Điều hành, lớp, phê duyệt | Trường/cơ sở được giao |
| VICE_PRINCIPAL | Chuyên môn | Cơ sở/lớp được giao |
| TEACHER / ASSISTANT | Chăm sóc, điểm danh, giáo án | Lớp có phân công hiệu lực |
| GUARDIAN | Xem dữ liệu con, xin nghỉ, liên lạc | Trẻ có quan hệ giám hộ và quyền hiệu lực |
| ACCOUNTANT | Chính sách phí, thu tiền, đối soát | Cơ sở được giao; không cần hồ sơ y tế đầy đủ |
| KITCHEN | Thực đơn, suất ăn, cảnh báo dị ứng | Cơ sở được giao; dữ liệu tối thiểu cần thiết |
| MEDICAL | Sức khỏe, sự cố, kế hoạch chăm sóc | Trẻ thuộc phạm vi chăm sóc được giao |
| SECURITY | Xác minh người đón / bàn giao được ủy quyền | Cơ sở và ca làm việc; không xem học phí |
| ADMISSION | Tư vấn, hồ sơ nhập học | Cơ sở được giao |
| HR / STOREKEEPER | Hồ sơ nhân sự / kho | Cơ sở được giao, theo chức năng |
| SYSTEM_ADMIN | Cấu hình kỹ thuật, tài khoản | Quyền quản trị không mặc nhiên cho phép đọc dữ liệu trẻ |
| STUDENT | Đối tượng được chăm sóc | Không yêu cầu tài khoản trực tiếp ở MVP |

### 2.1. Permission matrix (proposed)

`M` = quản lý/thực hiện nghiệp vụ trong scope; `R` = đọc tối thiểu cần thiết; `O` = chỉ dữ liệu con của mình; `—` = không có quyền mặc định. Approval, cancellation, export, finance adjustment và access to sensitive fields là permission riêng; không suy ra từ M.

| Capability | Principal | Teacher | Guardian | Accountant | Kitchen | Medical | Security |
|---|---|---|---|---|---|---|---|
| Hồ sơ trẻ cơ bản | M | R | O | R | — | R | R* |
| Người được đón | M | R | O/request | — | — | — | R* |
| Lớp / ghi danh | M | R | O | R | R* | R | — |
| Điểm danh / bàn giao | M | M | O | R* | R* | R* | M* |
| Báo cáo sinh hoạt | R | M | O (published) | — | — | R* | — |
| Dị ứng / sức khỏe | R* | R* | O | — | R* | M | — |
| Thực đơn / suất ăn | M | R | O/R | R* | M | R* | — |
| Giáo án / đánh giá | M | M | O (published) | — | — | — | — |
| Học phí / thanh toán | R | — | O | M | — | — | — |
| Thông báo | M | M* | O | M* | — | M* | — |

`*` giới hạn trường dữ liệu hoặc thao tác, theo phân công và mục đích. Mọi request phải kiểm tra permission + tenant + scope + resource relation, không dựa vào việc ẩn nút UI. Default deny. Phạm vi OWNER, ADMIN, HR và ADMISSION được xác định theo capability và phải qua review riêng (Q-03).

## 3. Ubiquitous language & logical data model

### 3.1. Thuật ngữ

| Term | Định nghĩa / phân biệt |
|---|---|
| Tenant | Tổ chức khách hàng có ranh giới dữ liệu độc lập |
| School / Campus | Trường / địa điểm vận hành trực thuộc |
| Student | Hồ sơ trẻ, không đồng nghĩa tài khoản đăng nhập |
| Guardian | Người có quan hệ giám hộ / chăm sóc được xác nhận; quyền xem dữ liệu và quyền đón là hai quyền khác nhau |
| Authorized pickup person | Người được phép nhận trẻ trong điều kiện và thời hạn xác định |
| Enrollment | Ghi danh trẻ vào lớp chính trong một khoảng hiệu lực |
| Attendance | Tổng hợp tình trạng trẻ trong một ngày nghiệp vụ |
| Attendance event | Lần tiếp nhận/bàn giao hoặc điều chỉnh có thể truy vết |
| Leave request | Yêu cầu nghỉ; chưa đồng nghĩa nghỉ được hoàn phí |
| Daily report | Bản tổng hợp sinh hoạt của một trẻ, có vòng đời publish |
| Meal order | Số suất ăn dự kiến/chốt; độc lập với số suất được tính phí |
| Invoice | Khoản phải thu nghiệp vụ; không mặc nhiên là hóa đơn điện tử hợp pháp |
| Payment allocation | Phân bổ tiền thanh toán vào khoản phải thu |
| Consent / legal basis | Căn cứ xử lý và ghi nhận lựa chọn/đồng ý khi phù hợp; cần xác định theo loại dữ liệu/mục đích |

### 3.2. Logical entities

Đây là data contract nghiệp vụ, không quyết định physical tables, kiểu cột SQL hoặc API payload cuối cùng. Trường `id`, tenant/scope, trạng thái, audit metadata và thời gian hiệu lực áp dụng khi thích hợp.

| Entity | Key attributes / minimum information | Relationships / invariants |
|---|---|---|
| Tenant, School, Campus | code, name, status, timezone, address | Tenant 1:N School; School 1:N Campus |
| AcademicYear, SchoolCalendar | name, start/end, date type, campus | Calendar theo campus/year; không chồng năm đang active nếu chính sách cấm |
| UserAccount, Role, Permission, RoleAssignment | identity, status, roles, scope, effective period | User có nhiều assignment, không vượt tenant |
| Student | student code, full name, DOB, profile status | Code unique trong tenant; DOB hợp lệ |
| Guardian, StudentGuardian | relationship, contact, verified, access scope, validity | Student N:M Guardian; quyền được cấp/thu hồi có lịch sử |
| PickupAuthorization | student, recipient, verifier, valid from/to, status | Không suy ra từ Guardian; kiểm tra hiệu lực khi giao |
| AdmissionApplication | child, contact, campus, desired start, status, documents | Chuyển thành enrollment tối đa một lần cho cùng application |
| Classroom | campus, academic year, age group, capacity policy, status | 1:N Enrollment, TeacherAssignment |
| Enrollment | student, classroom, start/end, status, reason | Không chồng khoảng học lớp chính của một trẻ |
| Employee, TeacherAssignment | staff code, role, qualification, employment status, assigned period | Employee N:M Classroom qua assignment |
| Attendance, AttendanceEvent | student, local date, session, type, actor, timestamp, recipient, reason | Một attendance aggregate / student / date / scope; event id unique |
| LeaveRequest | student, date range, reason category, state, requester, reviewer | Không tự thay thế sự kiện thực tế đã check-in |
| DailyReport, MealLog, SleepLog, ActivityLog | student, date, observed values, status, author | DailyReport unique per student/date; revision history khi publish |
| HealthProfile, Allergy, GrowthRecord, HealthIncident, MedicationRequest | warning, severity (do người có thẩm quyền xác nhận), measurements, incident, action, authorization | Quyền truy cập chi tiết theo mục đích; số đo giữ đơn vị |
| Menu, Meal, Ingredient, MealIngredient, MealOrder | dates, ingredients, portion, allergen, count, cut-off, revision | Meal order theo campus/date/meal; thay đổi sau chốt cần amendment |
| Curriculum, EducationPlan, LessonPlan, Assessment | age group, goals, content, approval, observations | Phân biệt draft/published và phiên bản |
| FeePolicy, FeeItem, Invoice, InvoiceItem | amount, effective period, formula, period, discount, policy version | Invoice item giữ snapshot; không âm nếu không phải loại credit/adjustment |
| Payment, PaymentAllocation, Refund, Adjustment | amount, method, external reference, state, reason | Sum allocation không vượt tiền khả dụng; hoàn phí không vượt giới hạn hợp lệ |
| Announcement, Notification, Conversation, Message | audience, content, publication, delivery, status | Audience được kiểm tra lúc truy cập; không lộ thông tin trẻ khác |
| StockItem, StockMovement, Supplier, Lot | quantity, unit, batch, expiry, source | Movement có nguồn và đích; không chỉnh số dư trực tiếp |
| Contract, WorkSchedule, EmployeeAttendance, PayrollPeriod, PayrollItem | terms, schedule, time, salary components, approval | Payroll độc lập student attendance |
| Attachment, AuditRecord, ProcessingRecord | resource scope, owner, classification, action, actor, timestamp | Kiểm tra quyền khi đọc file; audit không chứa secret/payload nhạy cảm không cần thiết |

### 3.3. Core relationship diagram

```mermaid
erDiagram
    TENANT ||--o{ SCHOOL : owns
    SCHOOL ||--o{ CAMPUS : operates
    CAMPUS ||--o{ CLASSROOM : contains
    ACADEMIC_YEAR ||--o{ CLASSROOM : defines
    STUDENT ||--o{ ENROLLMENT : attends
    CLASSROOM ||--o{ ENROLLMENT : receives
    STUDENT ||--o{ STUDENT_GUARDIAN : has
    GUARDIAN ||--o{ STUDENT_GUARDIAN : relates
    STUDENT ||--o{ PICKUP_AUTHORIZATION : authorizes
    EMPLOYEE ||--o{ TEACHER_ASSIGNMENT : assigned
    CLASSROOM ||--o{ TEACHER_ASSIGNMENT : staffed
    STUDENT ||--o{ ATTENDANCE : records
    ATTENDANCE ||--o{ ATTENDANCE_EVENT : tracks
    STUDENT ||--o{ DAILY_REPORT : receives
    STUDENT ||--o{ HEALTH_INCIDENT : experiences
    STUDENT ||--o{ INVOICE : billed
    INVOICE ||--o{ INVOICE_ITEM : contains
    INVOICE ||--o{ PAYMENT_ALLOCATION : settled
    PAYMENT ||--o{ PAYMENT_ALLOCATION : allocates
```

## 4. Cross-domain business rules

| ID | Rule | Verification target |
|---|---|---|
| BR-01 | Tenant isolation áp dụng cho mọi read/write, file, export, notification, job và event. Không cấp quyền qua resource ID đơn thuần. | T-IAM-02, T-IAM-04, T-RPT-03 |
| BR-02 | Mọi hành động nhạy cảm yêu cầu quyền hiện hành; quyền đã thu hồi phải bị từ chối dù URL cũ còn tồn tại. | T-IAM-03, T-STU-03 |
| BR-03 | Khoảng hiệu lực ghi danh lớp chính không chồng nhau. Dùng quy ước [start, end) để tránh hai lớp cùng ngày/giờ hiệu lực. | T-CLS-02, T-CLS-03 |
| BR-04 | Chỉ ghi danh vào lớp hợp lệ, còn sức chứa theo policy đã duyệt; cập nhật đồng thời không được vượt capacity. | T-CLS-01, T-CLS-04 |
| BR-05 | Check-out chỉ khi trẻ đang được trường tiếp nhận và người đón đã được xác minh có quyền tại thời điểm bàn giao. | T-ATT-02, T-ATT-03 |
| BR-06 | Đơn nghỉ, tình trạng có mặt thực tế, suất ăn và điều kiện tính phí là bốn khái niệm riêng. Không tự động hoàn tiền chỉ vì đơn nghỉ được chấp thuận. | T-ATT-04, T-NUT-03, T-FIN-02 |
| BR-07 | Chỉ dữ liệu đã publish được hiển thị cho phụ huynh, trừ thông báo khẩn/các dữ liệu giao dịch được thiết kế riêng. | T-CAR-02, T-EDU-03 |
| BR-08 | Không ghi đè lịch sử tài chính, bàn giao, phê duyệt hoặc sự cố đã phát hành; dùng correction/adjustment có lý do và audit. | T-ATT-05, T-FIN-05, T-HLT-03 |
| BR-09 | Cảnh báo dị ứng và chế độ ăn đặc biệt phải hiển thị theo quyền, không thay thế xác nhận thực tế của người chăm sóc. | T-HLT-01, T-NUT-02 |
| BR-10 | Request/event retry không tạo giao dịch nghiệp vụ lặp; duplicate với payload khác bị báo conflict. | T-ATT-01, T-FIN-04, T-EVT-01 |
| BR-11 | Tiền VND biểu diễn chính xác theo đơn vị đồng; quy tắc làm tròn và cơ sở giảm phí được version hóa, không dùng số dấu phẩy động để xác định tiền. | T-FIN-01, T-FIN-02 |
| BR-12 | Ngày nghiệp vụ dùng timezone cơ sở; timestamp có thể quy đổi; ngày lịch không được dịch do UTC. | T-ORG-03, T-ATT-01 |
| BR-13 | Quyền phụ huynh chỉ giới hạn ở trẻ liên kết hợp lệ; cha/mẹ/người đón không mặc nhiên có cùng quyền. | T-STU-02, T-STU-03 |
| BR-14 | Hủy, lưu trữ, xóa dữ liệu phải theo policy retention, căn cứ xử lý và legal hold được duyệt; không hard-delete tùy ý. | T-STU-04, NFR-05 |
| BR-15 | Quy định pháp lý/chính sách trường có version, ngày hiệu lực, nguồn và người duyệt. Không dùng giá trị minh họa như mặc định production. | T-ORG-04, T-FIN-01 |
| BR-16 | Tất cả giao dịch có tác động nhiều module cần trạng thái xử lý có thể đối soát; notification thất bại không rollback việc giao trẻ đã thực hiện. | T-EVT-02, T-COM-02 |

## 7. Domain events & integration contracts

Không yêu cầu message broker ở MVP. Khi có asynchronous processing, contract sau áp dụng. Event đại diện cho sự kiện đã xảy ra, không phải command hoặc yêu cầu chưa phê duyệt.

| Event | Producer | Consumer / purpose |
|---|---|---|
| StudentEnrolled / StudentTransferred / StudentWithdrawn | CLS | ATT cập nhật danh sách, bảo toàn lượt đang chăm sóc. NUT dự báo lại suất tương lai. FIN xét kỳ phí, STU/IAM rà quyền liên quan, COM xử lý thông báo. |
| MealOrderClosed / MealOrderAmended | NUT | FIN nhận mã bữa, cơ sở, ngày, phiên bản chốt và tham chiếu điều chỉnh để xét điều kiện tính phí. RPT đối chiếu chốt với thực phục vụ. |
| CampusCalendarChanged | ORG | ATT cập nhật ngày hoạt động. NUT và FIN đưa bữa đã chốt hoặc kỳ đã phát hành chịu tác động vào danh sách rà soát. |
| GuardianAccessRevoked / PickupAuthorizationRevoked | STU | IAM/COM invalidate access; ATT recheck authorization |
| StudentCheckedIn / StudentCheckedOut | ATT | COM notify, NUT forecast (check-in) |
| AttendanceCorrected / LeaveRequestConfirmed / LeaveRequestCancelled | ATT | NUT/FIN reconciliation |
| AllergyUpdated | HLT | NUT recheck menu/meal, CAR warning |
| HealthIncidentReported | HLT | Authorized staff/COM escalation |
| DailyReportPublished | CAR | COM notify guardian |
| InvoiceIssued / PaymentConfirmed / RefundApproved | FIN | COM/RPT updates |

**Minimum envelope:** event_id, event_type, schema_version, tenant_id, aggregate_id, aggregate_version (nếu cần ordering), occurred_at, correlation_id, causation_id, payload tối thiểu. Không đưa tên trẻ, địa chỉ, ảnh hoặc hồ sơ y tế đầy đủ vào payload nếu consumer không cần.

- T-EVT-01: cùng event ID được xử lý lại → không phát sinh tác dụng nghiệp vụ trùng; cùng ID khác payload → conflict/quarantine.
- T-EVT-02: business commit thành công, downstream lỗi → trạng thái xử lý có thể truy vết, retry/reconcile; không rollback hành động thực tế đã diễn ra.
- T-EVT-03: event phiên bản cũ đến sau event mới → không ghi đè trạng thái mới; xử lý theo contract của aggregate.

## 8. Interface & UX requirements (technology-neutral)

| View | Minimum behavior |
|---|---|
| Admin / Principal | Navigation theo quyền; filter campus/year/class; dashboard exception; preview và confirm thao tác hàng loạt |
| Teacher | Roster theo ngày, cảnh báo an toàn, quick entry/batch, chỉnh riêng, trạng thái lưu rõ ràng; check-out cần xác minh riêng |
| Parent | Chuyển giữa các con có quyền, timeline ngày, đơn nghỉ, báo cáo, phí, thông báo; không hiển thị dữ liệu trẻ khác |
| Kitchen | Menu, suất ăn theo ngày, danh sách cảnh báo tối thiểu, chốt/amendment, trạng thái xác minh |
| Accountant | Fee policy, invoice preview, payment allocation, reconciliation, export và approval queue |

**Interface behavior:** pagination, filter/sort/search theo quyền; empty/loading/error states; validation từng field với thông điệp tiếng Việt; không mất dữ liệu form do lỗi có thể retry; confirm destructive action; không dùng màu làm tín hiệu duy nhất. Batch phải trả kết quả từng mục nếu partial success được cho phép. Thao tác tài chính hoặc chuyển lớp cần invariant atomic phù hợp.

**Logical error categories:** VALIDATION_ERROR, ACCESS_DENIED, CONFLICT, INVALID_STATE, POLICY_NOT_CONFIGURED, CAPACITY_EXCEEDED, PICKUP_NOT_AUTHORIZED, DUPLICATE_REQUEST, SERVICE_UNAVAILABLE. API HTTP mapping, endpoint và schema chi tiết được xác định trong plan/design; không trả stack trace, PII hoặc secret cho client.

## 9. Non-functional requirements (NFR)

Các ngưỡng số dưới đây là **đề xuất để đo/duyệt**, không phải SLA đã cam kết. Xác lập tải, ngân sách và phạm vi trước design (Q-18).

| ID | Requirement | Verification evidence |
|---|---|---|
| NFR-01 | Security: authentication, least privilege, server-side authorization, secure sessions, protection against common web attacks. | Negative auth tests, dependency scan, security review; không còn critical finding chưa xử lý. |
| NFR-02 | Tenant isolation: dữ liệu, cache, search, file, notification, job, event, export có scope. | Cross-tenant integration tests cho từng capability; test truy cập bằng ID giả lập. |
| NFR-03 | Privacy: phân loại dữ liệu, tối thiểu hóa, kiểm soát quyền hình ảnh/y tế, ghi nhận căn cứ xử lý và yêu cầu của chủ thể dữ liệu. | Data inventory, access review, privacy assessment, synthetic fixtures. |
| NFR-04 | Audit: ghi actor/action/resource/time/scope/reason, correlation; chống sửa audit trái phép; không log dữ liệu nhạy cảm thừa. | Kiểm tra correction, revoke, export, finance action; log redaction. |
| NFR-05 | Retention, backup và xóa: policy theo loại dữ liệu, legal hold, backup lifecycle và xử lý yêu cầu quyền dữ liệu. | Retention tests, restore test, documented deletion/hold procedure. |
| NFR-06 | Integrity: chống duplicate, concurrency, transaction consistency, reconciliation. | Concurrent enrollment, retry payment/check-in, event failure tests. |
| NFR-07 | Performance đề xuất: p95 đọc roster/chi tiết ≤ 2s, p95 thao tác core ≤ 3s trong workload pilot đã thống nhất; export lớn chạy theo job. | Load test theo dataset/cơ sở/đỉnh đón trả thực tế; đo server và UX riêng. |
| NFR-08 | Availability đề xuất: 99,9%/tháng cho core; có quy trình fallback đón trả ngoài hệ thống. | Monitoring, incident drill, documented SLA exclusions và fallback UAT. |
| NFR-09 | Recovery đề xuất: RPO ≤ 15 phút, RTO ≤ 4 giờ nếu hạ tầng và chi phí cho phép. | Restore drill có thời gian và kiểm tra toàn vẹn; nếu không đạt phải review target. |
| NFR-10 | Accessibility/usability: keyboard, contrast, text labels, responsive mobile; core teacher flows giảm thao tác nhập. | UAT giáo viên/phụ huynh, accessibility checks; target thao tác dựa baseline. |
| NFR-11 | Observability: metrics cho lỗi, latency, notification backlog, reconciliation failures, audit health; alert có owner. | Dashboards, synthetic failure test, runbook, incident ownership. |
| NFR-12 | Maintainability: module boundaries, requirement-to-test traceability, migration/version compatibility, documented rollback. | Code review, CI results, migration dry-run, ADR/plan. |
| NFR-13 | Data protection: mã hóa khi truyền và lưu theo phân loại, secret management, private attachments, hạn chế download/export. | Configuration review, access test, key/secret inventory. |
| NFR-14 | Localization: tiếng Việt, VND, timezone theo campus, Unicode, date formats rõ ràng. | Test tên có dấu, ngày giao năm, timezone, tiền và PDF/export. |
