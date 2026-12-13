# Giao việc cho AI và theo dõi thay đổi

[Bản đồ đặc tả](README.md) · Đơn vị theo dõi là một thay đổi có kết quả quan sát được. Một mô-đun có thể đi qua nhiều ticket. Một ticket liên miền có một mô-đun chịu trách nhiệm chính và nêu rõ bên nhận kết quả.

## Từ nhu cầu tới nghiệm thu

| Bước | Đầu vào cần đọc | AI bàn giao | Ai quyết định và căn cứ chuyển bước |
|---|---|---|---|
| 1. Khảo sát | Mục tiêu pilot, câu hỏi Q liên quan, biểu mẫu trống hoặc dữ liệu giả | Luồng hiện tại, ngoại lệ, thời điểm chốt, còn thiếu quyết định nào | Người làm việc tại trường xác nhận tình huống thực tế. PO chốt phạm vi ticket. |
| 2. Chốt hành vi | Một mô-đun chủ trì, phần hợp đồng dùng chung và quy trình bị ảnh hưởng | Thay đổi FR/T có mã, bảng quyết định cho các nhánh, ảnh hưởng bên đọc và lịch sử | Người phụ trách nghiệp vụ duyệt quy tắc và ngày hiệu lực. Ghi quyết định cạnh Q. |
| 3. Thiết kế | Spec đã duyệt, mã nguồn liên quan, hợp đồng dữ liệu/sự kiện | Plan mô tả đường vào hiện tại, nơi kiểm tra quyền, giao dịch, retry, dữ liệu cũ, cách kiểm thử và phục hồi | Phụ trách kỹ thuật xác nhận thiết kế giữ được các điều kiện nghiệp vụ. |
| 4. Xây dựng | Plan, bộ ví dụ và phạm vi sửa có tên cụ thể | Diff gắn mã FR, kiểm thử và kết quả chạy thực, các sai khác với thiết kế | Người review độc lập tái kiểm tra ca lỗi và tác động liên miền. |
| 5. Nghiệm thu tại trường | Bản thử, kịch bản T, tài khoản giả từng vai trò | Biên bản đầu vào, kết quả mong đợi/thực tế, vấn đề còn mở, phiên bản thử | Người phụ trách tại trường ký UAT. PO ghi quyết định đưa vào pilot hoặc trả về bước cần sửa. |

Mỗi ticket ghi trạng thái **Đề xuất → Sẵn sàng → Đang làm → Chờ nghiệm thu → Hoàn tất**. Khi thiếu quyết định, ghi **Chờ Q-xx**, người trả lời và phần việc bị ảnh hưởng. Có thể khảo sát hoặc bổ sung test giả ở phần độc lập. Khi tiêu chí đổi, cập nhật FR và trường hợp thử trong cùng thay đổi để reviewer thấy chính xác hành vi nào đổi.

## Backlog pilot đề xuất

Các dòng dưới gom ticket theo kết quả bàn giao. Hiện tất cả ở trạng thái **Đề xuất**. Chỉ tách các FR con thành ticket triển khai khi người phụ trách đã duyệt phạm vi.

| Gói | Kết quả nghiệm thu | Phụ thuộc | FR và kiểm tra chính | Quyết định ưu tiên |
|---|---|---|---|---|
| S0 · Hồ sơ một lớp | Giáo viên mở đúng danh sách ngày học. Gia đình xem đúng con, khi đổi lớp xem lại được lịch sử | ORG/IAM nền, STU/EMP trước CLS | ORG-01..05, IAM-01..05, STU-01..06, EMP-01..02, CLS-01..06. T-CLS-03/04, T-IAM-05, T-STU-05 | Q-01..04, Q-06/13/16 |
| S1a · Một ca đón trả | Tiếp nhận, báo nghỉ, giao đúng người và đối chiếu khi rớt mạng | S0, thông báo tối thiểu | ATT-01..09, COM-01..03, RPT-01/03/05. T-ATT-08/09, T-EVT-01/02 | Q-05/06/08/17 |
| S1b · Bữa ăn và chăm sóc | Có cảnh báo dị ứng, chốt bữa, tra được món thay, ghi sự cố và xuất bản nhật ký | S0, hiện diện S1a | HLT-01..03, NUT-01..03/06, CAR-01..04. T-NUT-02/03/06, T-CAR-02, T-HLT-02 | Q-09..11/13 |
| S2 · Khóa một kỳ thu | Kế toán tính kỳ, phân bổ tiền thu, giải thích dư nợ và đối soát chứng từ | S0, dữ liệu ngày và suất đã xác nhận hoặc nhập có kiểm tra | FIN-01..09, RPT-02/03. T-FIN-02/04/05/08/09, T-EVT-03 | Q-14/15 và văn bản địa phương |
| S3 · Mở rộng theo nhu cầu | Tuyển sinh, chương trình giáo dục, tăng trưởng, bếp chi tiết, chat và biểu mẫu | Sau đánh giá pilot | ADM, EDU, HLT-04/05, NUT-04/05, COM-04, RPT-04 | Q-07/10..12/17 |
| S4 · Tùy chọn | Quyết định tích hợp kho hoặc lương, thí điểm trợ lý soạn nháp | Có nhu cầu và người vận hành | INV, HRP, AI | Q-19/20 |

Mã rút gọn trong backlog dùng tiền tố FR của mô-đun. Trước khi dùng S1a để bàn giao trẻ thật, phải đối chiếu cả các cảnh báo chăm sóc và quy trình khẩn của S1b, phân quyền, sổ dự phòng và diễn tập cuối ca. S0/S1/S2 có thể nghiệm thu độc lập trên dữ liệu giả. Q-18 quyết định tải, thiết bị, tiêu chí vận hành và điều kiện mở rộng cho từng gói.

## Ticket mẫu có thể dùng ngay khi khảo sát cổng trường

**PMS-ATT-001 · Xác nhận người nhận ở lần bàn giao cuối · Đề xuất.** Người duyệt nghiệp vụ là hiệu trưởng, người nghiệm thu là một giáo viên và người trực cổng. Mục tiêu là tra được ai giao trẻ, giao cho ai, vào thời điểm nào, kể cả khi hai cổng cùng mở một hồ sơ.

| Trường theo dõi | Giá trị của ticket |
|---|---|
| Phiên bản và phạm vi | 0.2.0. FR-ATT-02/03/09, FR-STU-03, BR-02/05/08/10/16, NFR-02/04/06. COM-02 nhận kết quả. FR-ATT-08 là ticket đối soát sổ riêng có chung ca UAT mất mạng. |
| Giới hạn | Nhân viên kiểm tra từng trẻ. Tái nhập sau bàn giao theo Q-05. Nhận diện khuôn mặt, GPS và thu phí nằm ngoài thay đổi. |
| Dữ liệu thử | Trẻ A đang ở trường, người X được đón trong ngày, người Y đã bị thu hồi, nhân viên hai cổng thuộc cùng cơ sở, nhân viên Z thuộc cơ sở khác. |
| Khi thành công | Một lượt giao có thời điểm thực tế, trẻ, người nhận, nhân viên và căn cứ xác minh theo Q-06. Bảng đang ở trường giảm một. COM được phép gửi sau khi lưu. |
| Khi bị từ chối | X bị thu hồi trước lúc bấm xác nhận, Y đến đón hoặc Z thao tác → từ chối, trẻ vẫn đang ở trường, ghi nhận ngoại lệ đúng quyền. |
| Khi cạnh tranh hoặc retry | Hai cổng gửi đồng thời → một lượt giao. Gửi lại cùng yêu cầu → cùng kết quả. Mất mạng sau khi máy chủ đã lưu → tra trạng thái theo mã yêu cầu trước khi nhập bù. |
| Bằng chứng cần điền khi thực hiện | Phiên bản bản thử, lệnh và kết quả T-ATT-02/03/09, T-IAM-02, T-EVT-01/02, đối chiếu danh sách cuối ca, người review, quyết định UAT và việc chưa xử lý. |
| Quyết định còn mở | Q-05 giờ/ca, Q-06 cách xác minh và tranh chấp, Q-08 sổ dự phòng. Trường cung cấp mẫu sổ trống và diễn tập tình huống thu hồi ở giờ cao điểm. |

**Câu giao việc mẫu cho AI:** “Dựa trên ticket PMS-ATT-001, tài liệu ATT, STU và BR được dẫn, hãy lập bảng các nhánh trước khi viết plan. Với mỗi nhánh, nêu người được thao tác, trạng thái trẻ sau thao tác, sự kiện và mã test. Trả riêng các điều cần trường quyết định ở Q-05/06/08. Dùng dữ liệu giả của ticket.”

## Bảo trì khi chính sách đổi

Ví dụ trường đề nghị đổi giờ chốt suất từ 08:00 sang 07:45 kể từ đầu tháng tới. Tạo ticket do bếp chủ trì, liên kết ORG-04, NUT-03, ATT-04 và FIN-02. Ghi rõ lấy giờ gửi hay giờ trường nhận, cách xử lý đơn đến đúng thời điểm chốt và đơn nhiều ngày. Chủ bếp và kế toán duyệt bảng ví dụ cho 07:44, 07:45, 07:46 ở cả hai phía ngày hiệu lực. Chạy lại ví dụ kỳ cũ, kiểm tra bản chốt và số tiền đã phát hành. Nếu cần sửa khoản cũ, mở điều chỉnh riêng có người duyệt. Khi nghiệm thu xong, gắn kết quả test, quyết định và phiên bản vào cùng ticket. Các mô-đun tham chiếu một chính sách qua phiên bản đã lưu.
