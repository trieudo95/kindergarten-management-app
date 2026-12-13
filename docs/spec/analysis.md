# Phân tích nghiệp vụ và tối ưu phạm vi pilot

[Bản đồ đặc tả](README.md)

## Những thay đổi có tác động trực tiếp

| Quyết định đề xuất | Căn cứ từ spec 0.1.0 | Hành vi cần đạt và tác động |
|---|---|---|
| Giữ bốn sự kiện khác nhau cho nghỉ, hiện diện, suất và phí | BR-06 đúng về nghiệp vụ, nhưng WF-03 đi qua chức năng P1 | Nâng FR-NUT-03 lên P0 ở cơ sở bán trú. Bếp có thể nhập/chốt số lượng thủ công. FIN nhận căn cứ phiên bản để giải thích từng khoản. |
| Sửa điều kiện tiếp nhận trẻ | Mở đầu mục 5.6 yêu cầu người đón được xác minh cho cả điểm danh | Trẻ đến sáng có thể chưa biết ai đón chiều. Lúc tiếp nhận kiểm tra ghi danh và nhân viên, tới lúc giao mới xác minh quyền của người đến đón. |
| Một nơi ghi phân công lớp | FR-CLS-05 và FR-EMP-02 cùng quản lý giáo viên vào lớp | EMP ghi hiệu lực làm việc tại cơ sở, CLS ghi phân công lớp, IAM xét cả hai. Tránh một lịch dạy thay còn mở sau khi giáo viên đổi cơ sở. |
| Bổ sung vòng đời sau thôi học | Có sự kiện StudentWithdrawn nhưng thiếu FR quy định đóng, nhất là khi trẻ còn tại trường | FR-CLS-06 và WF-06 giữ trách nhiệm bàn giao, ngừng xếp suất tương lai, đối soát công nợ, xét lại quyền truy cập lịch sử. |
| Làm rõ quản lý quyền của gia đình | Q-13 và NFR-03 để ngỏ cách vận hành | FR-STU-05/06 có người tiếp nhận, phạm vi ảnh, trạng thái yêu cầu và bằng chứng giải quyết. Bảo vệ, giáo viên, kế toán và gia đình nhận các phần dữ liệu khác nhau. |
| Tách khoản thu nội bộ, hỗ trợ học phí và chứng từ | FIN gốc dùng “invoice”, dễ gán cùng trạng thái cho ba quy trình | FR-FIN-08/09 cho phép đối soát tiền nhận, khoản hỗ trợ và tham chiếu hóa đơn riêng. Đối soát chênh lệch trước khi thông báo số dư. |
| Loại theo dõi tài sản cố định khỏi phạm vi hiện tại | Tên INV có “Assets”, nhưng các FR chỉ có lô và phiếu kho | Giữ FR-INV-01/02 cho nguyên vật liệu. Chỉ đặc tả tài sản nếu Q-19 xác nhận trường có nhu cầu. |
| Hoãn công cụ lương, chat hai chiều và AI sản phẩm | Q-17/19/20 chưa có kênh, hệ thống đối tác và mục đích AI đã duyệt | P0 giữ phân công, thông báo một chiều và ghi nhận liên hệ khẩn. P1 xét COM-04. P2 xét HRP và AI. Bỏ mặc định phải dùng RAG trong FR-AI-02 để tránh chốt công nghệ trước nhu cầu. |

## Khoảng cách giữa ứng dụng hiện tại và điều kiện chạy thật

| Quan sát tại mã nguồn | Hệ quả nghiệp vụ | Điểm nghiệm thu trước pilot |
|---|---|---|
| Dữ liệu lưu trong localStorage của trình duyệt. [Mô hình dữ liệu](../../src/model.ts) | Hai thiết bị tại hai cổng có thể có hai trạng thái riêng | Cùng một trạng thái có thẩm quyền giữa thiết bị, cô lập cơ sở, kiểm tra quyền ở phía xử lý và khôi phục được sau sự cố. |
| Trẻ có một trường guardian, age và roomId. [Hồ sơ hiện tại](../../src/model.ts) | Thiếu lịch sử ghi danh, khó phân biệt người xem và người đón | Xem đúng lớp tại ngày chuyển, hai người liên hệ có hai quyền khác nhau, tuổi tính theo ngày sinh và quy tắc nhóm tuổi. |
| Thao tác check-out ghi outTime lên bản ghi hiện có. [Luồng điểm danh](../../src/index.ts) | Giờ ra chưa chứng minh ai giao cho ai | Hai cổng bấm cùng lúc vẫn có một bản ghi với người giao, người nhận, quyền còn hiệu lực và thời gian thực tế. |
| Nút thu tiền đặt ngày paid, tiền hiển thị USD và cột xuất ghi USD. [Thao tác thu và xuất](../../src/index.ts) · [Định dạng tiền](../../src/i18n.ts) | Khoản thu một phần, chuyển khoản dư và phí bằng đồng không đối chiếu được | Tạo bộ dữ liệu VND mới cho pilot. Giữ nguyên đơn vị của lịch sử mẫu USD. Màn hình, biên nhận nội bộ và xuất file cùng một số dư. |
| Nhật ký mẫu gắn với lớp. [Luồng ghi nhật ký](../../src/index.ts) | Một ghi chú hoạt động chung có thể bị hiểu thành kết quả quan sát mọi trẻ | Giáo viên chọn trẻ, xem trước bản công bố, phụ huynh chỉ thấy nội dung đã duyệt cho con. |

## Ca kiểm chứng xuyên suốt

Giả lập cơ sở chốt bữa lúc **08:00**, theo giờ Việt Nam. Chính sách minh họa xét thời điểm trường nhận đơn trước 08:00, sau đó nhân viên xác nhận. Đây là dữ liệu test. Trường cần tự duyệt mốc giờ, cách xử lý đúng giờ chốt và điều kiện tính phí.

| Sự kiện | ATT | NUT | FIN |
|---|---|---|---|
| Nhận đơn 07:55, xác nhận trước chốt | Lưu đơn và thời điểm nhận. Trẻ chưa được tiếp nhận | Loại khỏi dự báo, lưu số chốt | Bản nháp đánh dấu ngày đủ điều kiện giảm theo quy tắc mẫu |
| Nhận 07:55, xác nhận 08:10 | Giữ cả hai mốc giờ | Giữ bản chốt, lập thay đổi có lý do | Dùng mốc nhận nếu quy tắc đã duyệt ghi như vậy. Kế toán thấy chênh với số bếp đã chốt |
| Nhận 08:05, trẻ nghỉ cả ngày | Vắng sau khi xác nhận thực tế | Giữ suất đã chốt, ghi lượng thực phục vụ | Không sinh giảm theo quy tắc mẫu |
| Đã báo nghỉ rồi trẻ tới lúc 09:00 | Ghi nhận đang ở trường và mở chênh lệch | Bếp xác nhận bổ sung suất và kiểm tra dị ứng | Tính lại nháp. Nếu đã phát hành thì chuyển kế toán duyệt điều chỉnh có liên kết chứng từ gốc |

Đối soát tiền giả lập cho FR-FIN-04/05: khoản phải thu 1.200.000 đồng, nhận lần đầu 800.000 đồng thì dư nợ 400.000 đồng. Nhận thêm 500.000 đồng thì phân bổ 400.000 đồng cho kỳ, còn 100.000 đồng chờ xử lý. Nhập lại cùng giao dịch ngân hàng phải giữ nguyên cả ba số. Kế toán chỉ hoàn khoản dư một lần sau khi được duyệt.

## Đo hiệu quả tối ưu

Trước pilot, quan sát cùng một lớp trong giờ cao điểm bằng quy trình đang dùng. Ghi số trẻ, số nhân viên, loại thiết bị và điều kiện mạng. Sau pilot, lặp lại trên ca tương đương. Chủ trường duyệt số ca và ngưỡng chấp nhận ở Q-18.

| Chỉ số | Cách đo | Quyết định từ kết quả |
|---|---|---|
| Thời gian thao tác giáo viên | Trung vị và p95 từ lúc mở danh sách đến lúc lưu điểm danh, tách trường hợp cần xử lý ngoại lệ | Nếu chậm ở tìm trẻ, ưu tiên danh sách theo ca và ghim trẻ đang chờ. Giữ bước xác minh khi trả trẻ. |
| Sai lệch suất | So sánh số chốt + điều chỉnh với số phục vụ, liệt kê lý do theo bữa | Nếu sai lệch tập trung quanh giờ chốt, chỉnh chính sách tiếp nhận đơn và thông báo bếp. |
| Khớp sổ cuối ngày | Đối chiếu trẻ đã tiếp nhận với trẻ còn được chăm sóc và trẻ đã bàn giao, kiểm tra từng lượt tái nhập | Mọi lệch chưa giải thích có người phụ trách, thời hạn xử lý và số tham chiếu. |
| Khớp thu tiền | Tại cùng mốc đối soát, tiền xác nhận trừ tiền đã đảo và tiền đã hoàn bằng số còn phân bổ trên các khoản thu cộng tiền dư chờ phân bổ. Mỗi giao dịch đảo hoặc hoàn được tính một lần. | Kế toán đối chiếu theo nguồn tiền, kỳ và cơ sở. Sai lệch chưa giải thích giữ kỳ ở trạng thái chờ rà soát. |
