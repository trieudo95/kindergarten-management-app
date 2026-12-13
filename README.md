# Trường Mầm non Hoa Mai

Hoa Mai is a Vietnamese–English preschool management demo built with TypeScript and Vite. Its two-gate handover register uses Node.js and SQLite. Use Node.js 24 or later and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The dashboard summarizes enrollment, attendance, staffing, and outstanding tuition. Use the sidebar to open a workflow or use Quick actions to create a record.

## Diễn tập bàn giao giữa hai cổng · PMS-ATT-001

Mở **Sổ bàn giao trẻ** trên hai trình duyệt hoặc hai tab, cùng địa chỉ máy chủ. Đăng nhập một bên bằng mã `gate-a`, bên kia bằng mã `gate-b` được in trong terminal khi chạy `npm run dev` hoặc `npm start`. Mỗi mã đại diện cho một nhân viên giả. Để thử trên hai thiết bị, chạy `npm start -- --host 0.0.0.0` sau khi build và dùng cùng địa chỉ LAN của máy chủ trong mạng diễn tập. Có thể đặt ba mã riêng qua `GATE_A_CODE`, `GATE_B_CODE`, `GATE_OFFICE_CODE`.

1. Mở hồ sơ **Nguyễn Bình An** tại cả hai cổng. Đối chiếu người nhận có mặt, chọn người đón và căn cứ xác minh. Xác nhận tại cổng A rồi xác nhận trên biểu mẫu vẫn mở ở cổng B. Cả hai thấy cùng một lượt bàn giao, gồm thời điểm, người giao và người nhận.
2. Dùng nút **Đón trẻ** cho một trẻ khác. Mở biểu mẫu trả trẻ ở một cổng. Trong tab thứ ba, đăng nhập bằng mã `office`, vào **Quyền đón** và thu hồi quyền đã chọn. Khi cổng xác nhận, trẻ vẫn ở trường và văn phòng thấy ngoại lệ. Văn phòng cũng có thể cấp quyền với thời hạn cụ thể.
3. Khi mất phản hồi sau khi bấm xác nhận, giữ mã yêu cầu và chọn **Tra kết quả yêu cầu** khi có mạng. Nếu máy chủ chưa tìm thấy mã, đối chiếu sổ dự phòng và cổng còn lại trước khi xác minh lại.

Sổ diễn tập có một lớp và ba trẻ giả, dùng ngày nghiệp vụ Việt Nam. Quyền đón ban đầu có hiệu lực trong ngày tạo dữ liệu. Văn phòng có thể cấp quyền cho ngày tiếp theo. Bản thử dùng một lượt tiếp nhận mỗi ngày, ghi thời điểm xác nhận trên máy chủ và lưu sự kiện bàn giao chờ gửi thông báo. Trường còn cần duyệt quy tắc tái nhập, căn cứ xác minh và sổ dự phòng theo Q-05/06/08 trước UAT.

Dữ liệu sổ dùng chung nằm trong `.gate-data/gate.sqlite` trên máy chủ. Có thể đổi thư mục bằng `GATE_DATA_DIR`. Bản triển khai cần chạy máy chủ Node để phục vụ API. Mục **Điểm danh** giữ số liệu minh họa cũ trên trình duyệt để tra cứu. Gia đình, quyền đón và lượt đang chăm sóc trong sổ diễn tập dùng bộ dữ liệu riêng.

## Workflow comparison

| Reference | Workflows reviewed | Demo implementation |
| --- | --- | --- |
| [Brightwheel](https://mybrightwheel.com/features/) | Enrollment, family communication, attendance, and daily reports | Child profiles and waitlist, message threads and replies, classroom check-in and check-out, and daily activity logs |
| [Procare](https://www.procaresoftware.com/about-us/press-room/procare-solutions-and-intellikid-systems-announce-enhanced-partnership/) | Registration, classroom and staff operations, tuition collection, and reporting | Classroom rosters and capacity, staff assignments and shifts, tuition invoices with manual paid status, and CSV exports |
| [Famly](https://www.famly.co/us/us-solutions/customizable-childcare-software) | Staff scheduling, classroom attendance, family messaging, and billing | Staff duty status, attendance by classroom, demo messaging, and a school and classroom calendar |

The browser demo seeds four classrooms, 48 enrolled children, three waitlist entries, and sample staff, attendance, invoices, conversations, and events. Its records are fictional and stored locally for the current origin. Messages and payments are simulated in the browser.

## Ngôn ngữ / Language

Tiếng Việt là ngôn ngữ mặc định. Vào **Cài đặt nhà trường → Ngôn ngữ giao diện → Lưu cài đặt** để đổi ngôn ngữ. Tiếng Anh có đường dẫn tương ứng là **School settings → Interface language → Save settings**. Ứng dụng ghi nhớ lựa chọn trong trình duyệt.

Bản dịch nằm trong [src/i18n.ts](src/i18n.ts). Mỗi khóa có hai giá trị `vi` và `en`. Để sửa một nhãn, tìm đúng khóa rồi chỉnh giá trị tương ứng. Để thêm nhãn, khai báo cả hai ngôn ngữ rồi gọi `t('nhom.tenKhoa')` từ màn hình. Các biến như `{name}` và `{count}` cần có trong cả hai bản dịch khi dùng cùng một tham số. Khi tiếng Anh cần phân biệt số ít và số nhiều, dùng `{ one, other }` và truyền `count`.

| Khóa / Key | Tiếng Việt | English |
| --- | --- | --- |
| `nav.dashboard` | Tổng quan | Dashboard |
| `role.director` | Hiệu trưởng | Preschool director |
| `role.leadTeacher` | Giáo viên phụ trách lớp | Lead teacher |
| `role.teachingAssistant` | Trợ giảng | Teaching assistant |
| `role.floatTeacher` | Giáo viên hỗ trợ các lớp | Floating teacher |

Cách gọi **Hiệu trưởng** tham chiếu [Điều lệ Trường mầm non](https://vbpl.moj.gov.vn/cantho/Pages/vbpq-van-ban-goc.aspx?ItemID=147475).

Menu, biểu mẫu, trạng thái và tiêu đề cột CSV đổi theo ngôn ngữ giao diện. Dữ liệu minh họa của trường dùng tiếng Việt. Học phí mới tính bằng đồng, ví dụ 2.400.000 ₫. Để xem khoản thu USD đã lưu từ phiên bản trước, chọn **Học phí → Dữ liệu cũ (USD)**. Khi xuất CSV, mỗi khoản thu có số tiền và đơn vị tiền riêng.

## Checks

```sh
npm run typecheck
npm test
npm run build
npm start
```

The production output is in `dist/`. `npm start` previews that build locally.

## Cấu trúc các màn hình

Mỗi mục menu có một thư mục trong `src/pages/`, với ba tệp chính theo cùng quy ước.

```text
overview-tab-component/
  overview-tab-view.ts
  overview-tab-view.html
  overview-tab-view.css
```

Tệp TypeScript chuẩn bị dữ liệu cho mẫu HTML. CSS của màn hình nằm trong tệp cùng tên. Mẫu phụ như hàng dữ liệu, biểu mẫu và hộp thoại nằm cạnh màn hình sử dụng chúng. HTML dùng cú pháp Mustache, với `{{value}}` cho văn bản và `{{{content}}}` cho HTML đã được tạo bởi component khác.

- `src/pages/index.ts` ghép đường dẫn với component. `src/navigation.ts` khai báo nhóm menu, biểu tượng và khóa dịch.
- `src/components/` có thư mục riêng cho thanh điều hướng, thanh trên, tìm kiếm, cài đặt và các thành phần dùng chung. `src/styles.css` chứa biến giao diện và các quy tắc nền tảng.
- `src/dialogs.ts` đăng ký biểu mẫu theo thao tác để cùng một biểu mẫu có thể mở từ nhiều màn hình.

<details>
<summary>Dashboard illustration</summary>

The built-in ImageGen tool created [schoolhouse.jpg](src/assets/schoolhouse.jpg) from this prompt.

> Create a polished editorial paper-cut gouache illustration for the right edge of a dark pine-green preschool director dashboard hero banner. Wide 3:2 landscape image. No text, no letters, no logos, no people. A tiny whimsical cream schoolhouse with an ochre roof and dark green door, one rounded mint-green tree, one tall sage leaf, a small warm golden sun, rolling grassy hills and three little daisies. Crisp simple shapes with a subtle paper texture, understated contemporary Scandinavian children's book art, cute without being busy. Place all artwork on the rightmost 65%, the left third softly fades into the flat solid background #173c32 so the asset can blend into a web banner. Scene is fully visible with a small margin. Flat dark pine background throughout, no white border, no framing, no photo and no perspective grid.

</details>
