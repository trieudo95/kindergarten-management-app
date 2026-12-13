import { gateLabels } from './pages/gate-tab-component/gate-labels.js';
type Plural = { one: string; other: string };
type Translation = string | Plural;
export type Language = 'vi' | 'en';
export type Currency = 'VND' | 'USD';
export type MessageParams = Record<string, string | number>;

export const translations = {
  ...gateLabels,
  'app.description': { vi: 'Ứng dụng quản lý trường mầm non Hoa Mai', en: 'Hoa Mai preschool management demo' },
  'app.navigation': { vi: 'Điều hướng quản lý nhà trường', en: 'School navigation' },
  'nav.workspace': { vi: 'Nhà trường', en: 'Workspace' },
  'nav.operations': { vi: 'Vận hành', en: 'Operations' },
  'nav.dashboard': { vi: 'Tổng quan', en: 'Dashboard' },
  'nav.children': { vi: 'Hồ sơ trẻ', en: 'Children' },
  'nav.classrooms': { vi: 'Lớp học', en: 'Classrooms' },
  'nav.attendance': { vi: 'Điểm danh', en: 'Attendance' },
  'nav.staff': { vi: 'Giáo viên và nhân viên', en: 'Staff' },
  'nav.billing': { vi: 'Học phí', en: 'Billing' },
  'nav.messages': { vi: 'Tin nhắn', en: 'Messages' },
  'nav.calendar': { vi: 'Lịch', en: 'Calendar' },
  'nav.dailyLog': { vi: 'Nhật ký lớp', en: 'Daily log' },
  'nav.reports': { vi: 'Báo cáo', en: 'Reports' },
  'nav.settings': { vi: 'Cài đặt nhà trường', en: 'School settings' },
  'nav.management': { vi: 'Quản lý mầm non', en: 'School management' },
  'nav.demo': { vi: 'Bản dùng thử', en: 'Demo workspace' },
  'nav.fictionalData': { vi: 'Dữ liệu minh họa', en: 'Fictional school data' },
  'nav.skipToContent': { vi: 'Đến nội dung chính', en: 'Skip to content' },
  'nav.openMenu': { vi: 'Mở menu', en: 'Open menu' },
  'nav.closeMenu': { vi: 'Đóng menu', en: 'Close menu' },
  'nav.notifications': { vi: 'Thông báo', en: 'Notifications' },
  'nav.caughtUp': { vi: 'Bạn đã xem hết thông báo.', en: 'You’re all caught up.' },
  'nav.unread': { vi: '{count} tin chưa đọc', en: '{count} unread' },
  'nav.unreadMessages': { vi: '{count} tin nhắn chưa đọc', en: { one: '{count} unread message', other: '{count} unread messages' } },
  'search.workspace': { vi: 'Tìm kiếm trong ứng dụng', en: 'Search workspace' },
  'search.anything': { vi: 'Tìm kiếm…', en: 'Search anything…' },
  'search.pagesOrChildren': { vi: 'Tìm mục hoặc hồ sơ trẻ', en: 'Search pages or children' },
  'search.noResults': { vi: 'Không tìm thấy kết quả', en: 'No results' },
  'search.tryName': { vi: 'Thử tên một mục, tên trẻ hoặc tên người giám hộ.', en: 'Try a page, child, or guardian name.' },
  'common.actions': { vi: 'Thao tác', en: 'Actions' },
  'common.edit': { vi: 'Chỉnh sửa', en: 'Edit' },
  'common.cancel': { vi: 'Hủy', en: 'Cancel' },
  'common.closeDialog': { vi: 'Đóng hộp thoại', en: 'Close dialog' },
  'common.saveChanges': { vi: 'Lưu thay đổi', en: 'Save changes' },
  'common.today': { vi: 'Hôm nay', en: 'Today' },
  'common.date': { vi: 'Ngày', en: 'Date' },
  'common.time': { vi: 'Giờ', en: 'Time' },
  'common.viewDate': { vi: 'Chọn ngày xem', en: 'View date' },
  'common.dateAndTime': { vi: '{date}, {time}', en: '{date}, {time}' },
  'common.child': { vi: 'Trẻ', en: 'Child' },
  'common.classroom': { vi: 'Lớp học', en: 'Classroom' },
  'common.allClassrooms': { vi: 'Tất cả lớp học', en: 'All classrooms' },
  'common.wholeSchool': { vi: 'Toàn trường', en: 'Whole school' },
  'common.chooseClassroom': { vi: 'Chọn lớp học', en: 'Choose a classroom' },
  'common.filterClassroom': { vi: 'Lọc theo lớp', en: 'Filter by classroom' },
  'common.status': { vi: 'Trạng thái', en: 'Status' },
  'common.filterStatus': { vi: 'Lọc theo trạng thái', en: 'Filter by status' },
  'common.allStatuses': { vi: 'Tất cả trạng thái', en: 'All statuses' },
  'common.noRecords': { vi: 'Không có hồ sơ phù hợp', en: 'No matching records' },
  'common.changeFilters': { vi: 'Thay đổi từ khóa hoặc bộ lọc để xem kết quả khác.', en: 'Change your search or filters to see more results.' },
  'common.details': { vi: 'Chi tiết', en: 'Details' },
  'common.description': { vi: 'Nội dung', en: 'Description' },
  'common.fullName': { vi: 'Họ và tên', en: 'Full name' },
  'common.downloadCsv': { vi: 'Tải CSV', en: 'Download CSV' },
  'common.csvExported': { vi: 'Đã xuất tệp CSV.', en: 'CSV exported.' },
  'common.unknownChild': { vi: 'Không rõ tên trẻ', en: 'Unknown child' },
  'dashboard.quickActions': { vi: 'Thao tác nhanh', en: 'Quick actions' },
  'dashboard.welcome': { vi: 'Xin chào, {name}!', en: 'Welcome back, {name}.' },
  'dashboard.presentToday': { vi: 'Hiện có {count} trẻ đã đến trường.', en: { one: '{count} child is checked in today.', other: '{count} children are checked in today.' } },
  'dashboard.presentOtherDay': { vi: 'Có {count} trẻ đến trường vào ngày này.', en: { one: '{count} child was checked in on this date.', other: '{count} children were checked in on this date.' } },
  'dashboard.takeAttendance': { vi: 'Điểm danh', en: 'Take attendance' },
  'dashboard.enrollment': { vi: 'Trẻ đang theo học', en: 'Total enrollment' },
  'dashboard.waitlist': { vi: '{count} trẻ trong danh sách chờ', en: '{count} on the waitlist' },
  'dashboard.checkedInToday': { vi: 'Đã đến hôm nay', en: 'Checked in today' },
  'dashboard.enrolledPercent': { vi: '{percent} số trẻ đang theo học', en: '{percent} of enrolled children' },
  'dashboard.onDuty': { vi: 'Đang làm việc', en: 'Staff on duty' },
  'dashboard.acrossRooms': { vi: 'Tại {count} lớp học', en: { one: 'Across {count} classroom', other: 'Across {count} classrooms' } },
  'dashboard.outstandingTuition': { vi: 'Học phí chưa thu', en: 'Outstanding tuition' },
  'dashboard.overdueCount': { vi: '{count} hóa đơn quá hạn', en: { one: '{count} overdue invoice', other: '{count} overdue invoices' } },
  'dashboard.attendanceOverview': { vi: 'Tổng quan điểm danh', en: 'Attendance overview' },
  'dashboard.attendanceSubtitle': { vi: 'Số trẻ đến trường theo ngày', en: 'Daily check-ins across all classrooms' },
  'dashboard.attendanceTimeframe': { vi: 'Khoảng thời gian điểm danh', en: 'Attendance timeframe' },
  'dashboard.lastDays': { vi: '{count} ngày gần nhất', en: 'Last {count} days' },
  'dashboard.averageCheckIns': { vi: 'trẻ đến trường trung bình mỗi ngày', en: 'average daily check-ins' },
  'dashboard.attendanceByDay': { vi: 'Điểm danh theo ngày', en: 'Attendance by day' },
  'dashboard.attendanceDayDetail': { vi: '{date}: {count} trẻ đã đến', en: '{date}: {count} checked in' },
  'dashboard.childrenCheckedIn': { vi: 'Trẻ đã đến', en: 'Children checked in' },
  'dashboard.classroomAttendance': { vi: 'Điểm danh theo lớp', en: 'Classroom attendance' },
  'dashboard.checkedInEnrolled': { vi: 'Đã đến / đang theo học', en: 'Checked in / enrolled' },
  'dashboard.viewAll': { vi: 'Xem tất cả', en: 'View all' },
  'dashboard.recentActivity': { vi: 'Hoạt động gần đây', en: 'Recent activity' },
  'dashboard.upcomingEvents': { vi: 'Sự kiện sắp tới', en: 'Upcoming events' },
  'children.subtitle': { vi: 'Quản lý ghi danh, xếp lớp và thông tin liên hệ của gia đình.', en: 'Manage enrollment, classroom assignments, and family contacts.' },
  'children.add': { vi: 'Thêm hồ sơ trẻ', en: 'Add child' },
  'children.edit': { vi: 'Sửa hồ sơ trẻ', en: 'Edit child' },
  'children.searchChildren': { vi: 'Tìm tên trẻ', en: 'Search children' },
  'children.searchFamily': { vi: 'Tìm trẻ hoặc người giám hộ', en: 'Search children or guardians' },
  'children.fullName': { vi: 'Họ và tên trẻ', en: 'Child’s full name' },
  'children.ageYears': { vi: 'Tuổi (năm)', en: 'Age in years' },
  'children.age': { vi: 'Tuổi', en: 'Age' },
  'children.guardian': { vi: 'Người giám hộ', en: 'Guardian' },
  'children.guardianName': { vi: 'Họ và tên người giám hộ', en: 'Guardian’s full name' },
  'children.guardianEmail': { vi: 'Email người giám hộ', en: 'Guardian email' },
  'children.enrollmentStatus': { vi: 'Trạng thái ghi danh', en: 'Enrollment status' },
  'children.enrolled': { vi: 'Đang theo học', en: 'Enrolled' },
  'children.waitlisted': { vi: 'Danh sách chờ', en: 'Waitlist' },
  'children.roster': { vi: 'Danh sách trẻ', en: 'Children roster' },
  'children.count': { vi: 'Hiển thị {count}/{total} trẻ', en: '{count} of {total} children' },
  'children.choose': { vi: 'Chọn trẻ', en: 'Choose a child' },
  'children.updated': { vi: 'Đã cập nhật hồ sơ trẻ.', en: 'Child profile updated.' },
  'children.added': { vi: 'Đã thêm hồ sơ trẻ.', en: 'Child added.' },
  'classrooms.subtitle': { vi: 'Xem sĩ số, điểm danh và giáo viên được phân công.', en: 'View room capacity, attendance, and assigned teachers.' },
  'classrooms.onDuty': { vi: 'Giáo viên đang làm việc', en: 'Teachers on duty' },
  'classrooms.viewRoster': { vi: 'Xem danh sách trẻ', en: 'View roster' },
  'attendance.subtitle': { vi: 'Theo dõi giờ đón và trả trẻ theo từng lớp.', en: 'Track arrivals and departures for each classroom.' },
  'attendance.checkedIn': { vi: 'Đã đến', en: 'Checked in' },
  'attendance.checkedOut': { vi: 'Đã về', en: 'Checked out' },
  'attendance.notCheckedIn': { vi: 'Chưa đến', en: 'Not checked in' },
  'attendance.checkIn': { vi: 'Đón trẻ', en: 'Check in' },
  'attendance.checkOut': { vi: 'Trả trẻ', en: 'Check out' },
  'attendance.checkInTime': { vi: 'Giờ đến', en: 'Check-in' },
  'attendance.checkOutTime': { vi: 'Giờ về', en: 'Check-out' },
  'attendance.currentlyPresent': { vi: 'Đang có mặt', en: 'Currently checked in' },
  'attendance.recordedArrivals': { vi: 'Lượt đến đã ghi nhận', en: 'Recorded arrivals' },
  'attendance.dailyAttendance': { vi: 'Điểm danh trong ngày', en: 'Daily attendance' },
  'attendance.recordCount': { vi: '{count} bản ghi', en: { one: '{count} record', other: '{count} records' } },
  'attendance.checkedInNotice': { vi: 'Đã đón {name}.', en: '{name} checked in.' },
  'attendance.checkedOutNotice': { vi: 'Đã trả {name}.', en: '{name} checked out.' },
  'staff.subtitle': { vi: 'Quản lý đội ngũ, phân công lớp và ca làm việc.', en: 'Manage the teaching team, classroom assignments, and shifts.' },
  'staff.add': { vi: 'Thêm nhân sự', en: 'Add staff member' },
  'staff.edit': { vi: 'Sửa hồ sơ nhân sự', en: 'Edit staff member' },
  'staff.search': { vi: 'Tìm nhân sự', en: 'Search staff' },
  'staff.member': { vi: 'Họ và tên', en: 'Staff member' },
  'staff.role': { vi: 'Chức danh', en: 'Role' },
  'staff.shift': { vi: 'Ca làm việc', en: 'Shift' },
  'staff.shiftExample': { vi: '08:00 – 16:00', en: '8:00 AM – 4:00 PM' },
  'staff.dutyStatus': { vi: 'Trạng thái làm việc', en: 'Duty status' },
  'staff.onDuty': { vi: 'Đang làm việc', en: 'On duty' },
  'staff.offDuty': { vi: 'Ngoài ca', en: 'Off duty' },
  'staff.floating': { vi: 'Không cố định lớp', en: 'Floating' },
  'staff.directory': { vi: 'Danh sách giáo viên và nhân viên', en: 'Staff directory' },
  'staff.updated': { vi: 'Đã cập nhật hồ sơ nhân sự.', en: 'Staff member updated.' },
  'staff.added': { vi: 'Đã thêm hồ sơ nhân sự.', en: 'Staff member added.' },
  'role.director': { vi: 'Hiệu trưởng', en: 'Preschool director' },
  'role.leadTeacher': { vi: 'Giáo viên phụ trách lớp', en: 'Lead teacher' },
  'role.teachingAssistant': { vi: 'Trợ giảng', en: 'Teaching assistant' },
  'role.floatTeacher': { vi: 'Giáo viên hỗ trợ các lớp', en: 'Floating teacher' },
  'billing.subtitle': { vi: 'Tạo hóa đơn học phí và ghi nhận các khoản thanh toán mô phỏng.', en: 'Create tuition invoices and record demo payments.' },
  'billing.create': { vi: 'Tạo hóa đơn', en: 'Create invoice' },
  'billing.invoice': { vi: 'Hóa đơn', en: 'Invoice' },
  'billing.search': { vi: 'Tìm hóa đơn', en: 'Search invoices' },
  'billing.dueDate': { vi: 'Hạn thanh toán', en: 'Due date' },
  'billing.amount': { vi: 'Số tiền', en: 'Amount' },
  'billing.amountVnd': { vi: 'Số tiền (đồng)', en: 'Amount (VND)' },
  'billing.currency': { vi: 'Đơn vị tiền', en: 'Currency' },
  'billing.vnd': { vi: 'Việt Nam đồng', en: 'Vietnamese đồng' },
  'billing.legacyUsd': { vi: 'Dữ liệu cũ (USD)', en: 'Historical records (USD)' },
  'billing.paid': { vi: 'Đã thanh toán', en: 'Paid' },
  'billing.open': { vi: 'Chưa thanh toán', en: 'Open' },
  'billing.overdue': { vi: 'Quá hạn', en: 'Overdue' },
  'billing.paidOn': { vi: 'Đã thu ngày {date}', en: 'Paid {date}' },
  'billing.paidDate': { vi: 'Ngày thanh toán', en: 'Paid date' },
  'billing.markPaid': { vi: 'Ghi nhận đã thu', en: 'Mark paid' },
  'billing.outstanding': { vi: 'Tổng chưa thu', en: 'Outstanding balance' },
  'billing.recordedPayments': { vi: 'Tổng đã thu', en: 'Recorded payments' },
  'billing.overdueInvoices': { vi: 'Hóa đơn quá hạn', en: 'Overdue invoices' },
  'billing.tuitionInvoices': { vi: 'Hóa đơn học phí', en: 'Tuition invoices' },
  'billing.created': { vi: 'Đã tạo hóa đơn.', en: 'Invoice created.' },
  'billing.markedPaid': { vi: 'Đã ghi nhận thanh toán hóa đơn {id}.', en: '{id} marked paid.' },
  'messages.subtitle': { vi: 'Quản lý trao đổi với gia đình trong hộp thư mô phỏng.', en: 'Manage family conversations in the demo inbox.' },
  'messages.inbox': { vi: 'Hộp thư gia đình', en: 'Family inbox' },
  'messages.inboxTitle': { vi: 'Hộp thư', en: 'Inbox' },
  'messages.new': { vi: 'Soạn tin nhắn', en: 'New message' },
  'messages.send': { vi: 'Gửi tin nhắn', en: 'Send message' },
  'messages.recipient': { vi: 'Người nhận', en: 'Recipient' },
  'messages.chooseGuardian': { vi: 'Chọn người giám hộ', en: 'Choose a guardian' },
  'messages.subject': { vi: 'Tiêu đề', en: 'Subject' },
  'messages.body': { vi: 'Nội dung tin nhắn', en: 'Message' },
  'messages.unread': { vi: 'Chưa đọc', en: 'Unread' },
  'messages.reply': { vi: 'Nội dung trả lời', en: 'Your reply' },
  'messages.writeReply': { vi: 'Soạn câu trả lời…', en: 'Write a reply…' },
  'messages.sendReply': { vi: 'Gửi trả lời', en: 'Send reply' },
  'messages.selectConversation': { vi: 'Chọn cuộc trò chuyện', en: 'Select a conversation' },
  'messages.openConversation': { vi: 'Mở một cuộc trò chuyện để đọc và trả lời.', en: 'Open a thread to read and reply.' },
  'messages.sent': { vi: 'Đã gửi tin nhắn mô phỏng.', en: 'Demo message sent.' },
  'messages.replySent': { vi: 'Đã gửi trả lời mô phỏng.', en: 'Demo reply sent.' },
  'calendar.subtitle': { vi: 'Lên lịch sự kiện, hoạt động của lớp và cuộc họp.', en: 'Plan school events, classroom activities, and team meetings.' },
  'calendar.add': { vi: 'Thêm sự kiện', en: 'Add event' },
  'calendar.title': { vi: 'Tên sự kiện', en: 'Event title' },
  'calendar.previousMonth': { vi: 'Tháng trước', en: 'Previous month' },
  'calendar.nextMonth': { vi: 'Tháng sau', en: 'Next month' },
  'calendar.monthly': { vi: 'Lịch tháng', en: 'Monthly calendar' },
  'calendar.shortMonth': { vi: 'T{month}', en: '{month}' },
  'calendar.eventsThisMonth': { vi: 'Sự kiện trong tháng', en: 'Events this month' },
  'calendar.noEvents': { vi: 'Chưa có sự kiện', en: 'No events scheduled' },
  'calendar.addToSee': { vi: 'Sự kiện mới sẽ hiển thị tại đây.', en: 'Add an event to see it here.' },
  'calendar.added': { vi: 'Đã thêm sự kiện.', en: 'Event added.' },
  'dailyLog.subtitle': { vi: 'Ghi lại hoạt động học tập, bữa ăn, giấc ngủ và ghi chú của lớp.', en: 'Record classroom learning, meals, naps, and notes.' },
  'dailyLog.add': { vi: 'Thêm mục nhật ký', en: 'Add log entry' },
  'dailyLog.save': { vi: 'Lưu nhật ký', en: 'Save entry' },
  'dailyLog.type': { vi: 'Loại hoạt động', en: 'Entry type' },
  'dailyLog.activityDate': { vi: 'Ngày diễn ra', en: 'Activity date' },
  'dailyLog.learning': { vi: 'Hoạt động học tập', en: 'Learning' },
  'dailyLog.meal': { vi: 'Bữa ăn', en: 'Meal' },
  'dailyLog.nap': { vi: 'Giấc ngủ', en: 'Nap' },
  'dailyLog.note': { vi: 'Ghi chú', en: 'Note' },
  'dailyLog.noEntries': { vi: 'Chưa có nhật ký trong ngày', en: 'No entries for this day' },
  'dailyLog.addOrChangeDate': { vi: 'Chọn ngày khác hoặc thêm một mục nhật ký.', en: 'Choose another date or add a log entry.' },
  'dailyLog.saved': { vi: 'Đã lưu nhật ký.', en: 'Log entry saved.' },
  'reports.subtitle': { vi: 'Xem điểm danh trong ngày và xuất dữ liệu của trường.', en: 'Review daily attendance and export school records.' },
  'reports.attendanceCsv': { vi: 'CSV điểm danh', en: 'Attendance CSV' },
  'reports.attendanceDetail': { vi: '{count} lượt đến đã ghi nhận. Tệp gồm giờ đến và giờ về.', en: { one: '{count} recorded arrival. The export includes check-in and check-out times.', other: '{count} recorded arrivals. The export includes check-in and check-out times.' } },
  'reports.billingCsv': { vi: 'CSV học phí', en: 'Billing CSV' },
  'reports.allInvoices': { vi: 'Tất cả hóa đơn học phí', en: 'All tuition invoices' },
  'reports.billingDetail': { vi: '{count} hóa đơn. Tệp gồm hạn thanh toán, số tiền và trạng thái thanh toán.', en: { one: '{count} invoice. The export includes due dates, amounts, and payment status.', other: '{count} invoices. The export includes due dates, amounts, and payment status.' } },
  'reports.byClassroom': { vi: 'Điểm danh theo lớp', en: 'Attendance by classroom' },
  'reports.arrivalsForDate': { vi: 'Số lượt đến đã ghi nhận trong ngày đã chọn', en: 'Recorded arrivals for the selected date' },
  'settings.schoolName': { vi: 'Tên trường', en: 'School name' },
  'settings.directorName': { vi: 'Họ và tên hiệu trưởng', en: 'Preschool director’s full name' },
  'settings.language': { vi: 'Ngôn ngữ giao diện', en: 'Interface language' },
  'settings.save': { vi: 'Lưu cài đặt', en: 'Save settings' },
  'settings.saved': { vi: 'Đã lưu cài đặt nhà trường.', en: 'School settings updated.' },
  'validation.required': { vi: 'Vui lòng điền đầy đủ các trường bắt buộc.', en: 'Fill in each required field.' },
  'validation.email': { vi: 'Vui lòng nhập địa chỉ email hợp lệ.', en: 'Enter a valid email address.' },
  'validation.range': { vi: 'Vui lòng nhập giá trị từ {min} đến {max}.', en: 'Enter a value between {min} and {max}.' },
  'validation.invalid': { vi: 'Vui lòng kiểm tra lại giá trị đã nhập.', en: 'Review the value you entered.' },
  'storage.temporary': { vi: 'Thay đổi chỉ được giữ cho đến khi đóng trang này.', en: 'Changes are available until this page is closed.' },
  'activity.childEdited': { vi: 'Đã cập nhật hồ sơ trẻ', en: 'Child profile updated' },
  'activity.childAdded': { vi: 'Đã thêm hồ sơ trẻ', en: 'Child added' },
  'activity.checkedIn': { vi: 'Đã đón {name}', en: '{name} checked in' },
  'activity.checkedOut': { vi: 'Đã trả {name}', en: '{name} checked out' },
  'activity.invoiceCreated': { vi: 'Đã tạo hóa đơn học phí', en: 'Tuition invoice created' },
  'activity.paymentRecorded': { vi: 'Đã ghi nhận thanh toán', en: 'Payment recorded' },
  'activity.logAdded': { vi: 'Đã thêm nhật ký lớp', en: 'Classroom log added' },
  'demo.schoolName': { vi: 'Trường Mầm non Hoa Mai', en: 'Hoa Mai Preschool' },
  'demo.schoolShortName': { vi: 'Hoa Mai', en: 'Hoa Mai' },
  'demo.seedlings': { vi: 'Mầm Xanh', en: 'Seedlings' },
  'demo.littleOaks': { vi: 'Chồi Non', en: 'Little Oaks' },
  'demo.blossoms': { vi: 'Hoa Nở', en: 'Blossoms' },
  'demo.treetops': { vi: 'Vòm Cây', en: 'Treetops' },
  'demo.seedlingsAges': { vi: 'Nhà trẻ · 0–1 tuổi', en: 'Infants · 0–1 years' },
  'demo.littleOaksAges': { vi: 'Nhà trẻ · 1–2 tuổi', en: 'Toddlers · 1–2 years' },
  'demo.blossomsAges': { vi: 'Mẫu giáo · 3–4 tuổi', en: 'Preschool · 3–4 years' },
  'demo.treetopsAges': { vi: 'Mẫu giáo · 4–5 tuổi', en: 'Pre-K · 4–5 years' },
  'demo.monthlyTuition': { vi: 'Học phí tháng', en: 'Monthly tuition' },
  'demo.afterSchoolCare': { vi: 'Chăm sóc ngoài giờ', en: 'After-school care' },
  'demo.pickupSubject': { vi: 'Đón trẻ vào thứ Sáu', en: 'Pickup on Friday' },
  'demo.pickupBody': { vi: 'Chào cô Kim Ngân! Dì của Minh Anh sẽ đón bé vào thứ Sáu này. Tôi có thể thêm dì vào danh sách người được phép đón bé không?', en: 'Hi Kim Ngân! Minh Anh’s aunt will be picking her up this Friday. Can I add her to the approved pickup list?' },
  'demo.tourSubject': { vi: 'Tham quan trường mầm non', en: 'Preschool tour' },
  'demo.tourBody': { vi: 'Cảm ơn cô đã dẫn gia đình tham quan. Cô có thể gửi thông tin về buổi tham quan tiếp theo được không?', en: 'Thank you for showing us around. Could you send me the details for the next open house?' },
  'demo.snackSubject': { vi: 'Món ăn nhẹ yêu thích', en: 'Favorite classroom snack' },
  'demo.snackBody': { vi: 'Gia Bảo rất thích món táo cắt lát hôm qua! Cảm ơn các cô đã chia sẻ thông tin của lớp.', en: 'Gia Bảo loved the apple slices yesterday! Thanks for sharing the classroom update.' },
  'demo.snackReply': { vi: 'Chúng tôi rất vui vì bé thích món đó!', en: 'We’re so glad he enjoyed them!' },
  'demo.gardenTitle': { vi: 'Ngày làm vườn', en: 'Garden day' },
  'demo.gardenDetails': { vi: 'Cho trẻ mang theo mũ để cùng trồng cây và khám phá ngoài trời vào buổi sáng.', en: 'Bring a sun hat for a morning of planting and outdoor exploration.' },
  'demo.openHouseTitle': { vi: 'Ngày hội tham quan trường', en: 'Family open house' },
  'demo.openHouseDetails': { vi: 'Tham quan các lớp, gặp gỡ giáo viên và tìm hiểu về trường.', en: 'Visit the classrooms, meet our teachers, and explore the school.' },
  'demo.teacherMeetingTitle': { vi: 'Họp lên kế hoạch giảng dạy', en: 'Teacher planning meeting' },
  'demo.teacherMeetingDetails': { vi: 'Rà soát kế hoạch hoạt động của các lớp trong tuần tới.', en: 'Review classroom plans for the upcoming week.' },
  'demo.paintLog': { vi: 'Các bé pha màu cơ bản và vẽ lá cho cây trang trí của lớp.', en: 'The children mixed primary colors and painted leaves for our classroom tree.' },
  'demo.snackLog': { vi: 'Bữa phụ buổi sáng có táo cắt lát và bánh quy ngũ cốc nguyên hạt.', en: 'Morning snack was apple slices and whole-grain crackers.' },
  'demo.napLog': { vi: 'Các bé bắt đầu ngủ sáng sau khi nghe đồng dao.', en: 'The morning nap routine started after nursery rhymes.' },
  'demo.classActivity': { vi: 'Đã đăng hoạt động của lớp', en: 'Classroom activity posted' },
  'demo.paintActivity': { vi: 'Hoa Nở · Pha màu và vẽ lá', en: 'Blossoms · Color mixing and leaf painting' },
  'demo.newFamilyMessage': { vi: 'Tin nhắn mới từ Nguyễn Thu Hà', en: 'New message from Nguyễn Thu Hà' },
  'demo.miloArrival': { vi: 'Đã đón Nguyễn Minh Khôi', en: 'Nguyễn Minh Khôi checked in' },
  'demo.morningArrival': { vi: 'Vòm Cây · Đón trẻ buổi sáng', en: 'Treetops · Morning arrival' },
} as const satisfies Record<string, Record<Language, Translation>>;

export type MessageKey = keyof typeof translations;
type DemoKey = Extract<MessageKey, `demo.${string}`>;

export const languages = { vi: 'Tiếng Việt', en: 'English' } as const;
export const defaultLanguage = 'vi';
let language: Language = defaultLanguage;

export function currentLanguage(): Language {
  return language;
}

export function setLanguage(value: unknown): void {
  language = value === 'en' || value === 'vi' ? value : defaultLanguage;
}

export function locale(): string {
  return language === 'vi' ? 'vi-VN' : 'en-US';
}

export function t(key: MessageKey, params: MessageParams = {}, selected = language): string {
  const entry: Translation = translations[key][key.startsWith('demo.') ? 'vi' : selected];
  const text = typeof entry === 'string' ? entry : params.count === 1 ? entry.one : entry.other;
  return text.replace(/\{(\w+)\}/g, (token, name: string) => {
    const value = params[name];
    if (typeof value === 'number') {
      return new Intl.NumberFormat(selected === 'vi' ? 'vi-VN' : 'en-US').format(value);
    }
    return value ?? token;
  });
}

const demoKeys = (Object.keys(translations) as MessageKey[]).filter((key): key is DemoKey => key.startsWith('demo.'));
const demoByEnglish = new Map<string, DemoKey>(demoKeys.map((key) => [translations[key].en, key]));
demoByEnglish.set('Hi Olivia! Amelia’s aunt will be picking her up this Friday. Can I add her to the approved pickup list?', 'demo.pickupBody');
demoByEnglish.set('Oliver loved the apple slices yesterday! Thanks for sharing the classroom update.', 'demo.snackBody');
demoByEnglish.set('New message from Rachel Brooks', 'demo.newFamilyMessage');

export function demoText(value: string, fromDemo = true): string {
  if (!fromDemo) return value;
  const key = value.startsWith('demo.') && Object.hasOwn(translations, value)
    ? value as DemoKey : demoByEnglish.get(value);
  return key ? t(key) : value;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat(locale()).format(value);
}

export function formatMoney(value: number, currency: Currency = 'VND'): string {
  return new Intl.NumberFormat(currency === 'VND' ? 'vi-VN' : locale(), {
    style: 'currency', currency,
  }).format(value);
}

export function formatPercent(value: number): string {
  return new Intl.NumberFormat(locale(), { style: 'percent', maximumFractionDigits: 0 }).format(value);
}
