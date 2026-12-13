# Đặc tả vận hành trường mầm non tư thục Việt Nam

**PMS-SPEC-001 · 0.2.0 đề xuất · 13/12/2026.** Phạm vi phân tích là trường tư thục có thể có nhiều cơ sở. Để xác định thứ tự pilot, bản này giả định một cơ sở có bán trú. Địa phương, hình thức tổ chức bếp và biểu phí chờ trường xác nhận.

Ưu tiên chạy trọn một ngày của một lớp, từ nhận trẻ tới đối chiếu cuối ngày, rồi mới mở thu tiền thật. Nếu chỉ chọn một ticket để kiểm chứng thiết kế, chọn **bàn giao trẻ ở hai cổng**. Ticket này buộc hồ sơ người đón, quyền nhân viên, trạng thái hiện diện và thông báo phải khớp nhau.

| Khi cần | Tài liệu |
|---|---|
| Xem điểm yếu của spec và demo, lý do giữ/sửa/bỏ, cách đo | [Phân tích và tối ưu](analysis.md) |
| Giao một thay đổi cho AI, chọn thứ tự và theo dõi trạng thái | [Workflow và backlog pilot](workflow.md) |
| Xác định quy tắc của Việt Nam, hồ sơ và xử lý trường hợp địa phương khác nhau | [Điều kiện áp dụng tại Việt Nam](vietnam.md) |
| Kiểm tra quyền, mô hình dữ liệu, BR, sự kiện, UX và NFR | [Hợp đồng dùng chung](contracts.md) |
| Chạy thử từ đầu đến cuối qua nhiều bộ phận | [Sáu quy trình vận hành](journeys.md) |
| Tra 20 câu hỏi chưa quyết định, người phụ trách và rủi ro | [Sổ quyết định](discovery.md) |

## Mô-đun nghiệp vụ

Mỗi dòng dẫn đến nơi sửa yêu cầu và tiêu chí nghiệm thu của mô-đun đó. Mã FR và T của bản 0.1.0 được giữ để ticket cũ vẫn tra được. Có 69 yêu cầu kế thừa và 11 yêu cầu bổ sung. P0 là phạm vi pilot đề xuất, P1 là mở rộng nghiệp vụ, P2 là tùy chọn sau khi trường có nhu cầu. Đây là ranh giới nghiệp vụ trong một sản phẩm, có thể cùng triển khai trong một ứng dụng.

| Mã | Mô-đun | Phạm vi | Người duyệt đề xuất |
|---|---|---|---|
| [ORG](modules/ORG.md) | Tổ chức và lịch trường | P0 | Hiệu trưởng |
| [IAM](modules/IAM.md) | Tài khoản và phân quyền | P0 | Quản trị quyền |
| [STU](modules/STU.md) | Trẻ, gia đình và người đón | P0 | Văn phòng trường |
| [ADM](modules/ADM.md) | Tuyển sinh | P1 | Phụ trách tuyển sinh |
| [CLS](modules/CLS.md) | Lớp, ghi danh và phân công lớp | P0 | Hiệu trưởng |
| [ATT](modules/ATT.md) | Điểm danh, nghỉ và bàn giao | P0 | Giáo viên phụ trách và hiệu trưởng |
| [CAR](modules/CAR.md) | Nhật ký chăm sóc | P0 | Giáo viên chủ nhiệm |
| [HLT](modules/HLT.md) | Sức khỏe và sự cố | P0/P1 | Phụ trách y tế |
| [NUT](modules/NUT.md) | Thực đơn, suất ăn và bếp | P0/P1 | Phụ trách bếp |
| [EDU](modules/EDU.md) | Kế hoạch giáo dục và quan sát | P1 | Phó hiệu trưởng chuyên môn |
| [FIN](modules/FIN.md) | Khoản thu, thu tiền và đối soát | P0 | Kế toán trường |
| [EMP](modules/EMP.md) | Nhân sự và điều động cơ sở | P0 | Hiệu trưởng hoặc nhân sự |
| [COM](modules/COM.md) | Thông báo và liên lạc | P0/P1 | Văn phòng trường |
| [INV](modules/INV.md) | Kho và truy xuất lô | P2 | Thủ kho |
| [HRP](modules/HRP.md) | Chấm công và lương | P2 có điều kiện | Nhân sự và kế toán |
| [RPT](modules/RPT.md) | Báo cáo và xuất dữ liệu | P0/P1 | Hiệu trưởng và kế toán |
| [AI](modules/AI.md) | Trợ lý soạn thảo trong sản phẩm | P2 tùy chọn | Phụ trách chuyên môn |

## Mục tiêu pilot từ bản gốc

| ID | Outcome | Cách kiểm chứng tại pilot |
|---|---|---|
| OBJ-01 | Có nguồn dữ liệu nhất quán cho hồ sơ, ghi danh và sĩ số | So sánh danh sách từng lớp với hồ sơ nhập học và điểm danh |
| OBJ-02 | Giảm thao tác nhập liệu của giáo viên | Đo thời gian điểm danh và báo cáo trước/sau; xác lập baseline trước pilot |
| OBJ-03 | Tăng khả năng truy vết bàn giao trẻ | Kiểm tra mọi lượt check-out có người giao, người nhận và thời điểm |
| OBJ-04 | Phụ huynh xem đúng thông tin của con | UAT với nhiều con, nhiều người giám hộ, thu hồi quyền |
| OBJ-05 | Thu phí minh bạch, không thu trùng | Đối chiếu invoice, phiếu thu, công nợ và hoàn phí |
| OBJ-06 | Bảo vệ dữ liệu và hỗ trợ kiểm tra | Kiểm thử truy cập chéo tenant, lớp, trẻ; kiểm tra audit |

## Quản lý phiên bản

Mốc đối chiếu là `spec.md` 0.1.0 do người dùng cung cấp, SHA-256 `84D5E7E925C6DEFC3D079F7803C28688E7E0242962DB58C5657F2A3A84D7C3B1`. Bộ 0.2.0 là bản làm việc để review. Khi duyệt thay đổi, cập nhật FR trong đúng mô-đun, ghi quyết định vào ticket, liên kết ca kiểm thử và cập nhật hợp đồng chung nếu thay đổi ảnh hưởng bên tiêu thụ. FR ngừng dùng giữ nguyên mã và ghi phiên bản ngừng.
