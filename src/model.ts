import { currentLanguage, demoText, locale, t } from './i18n.js';
import type { Currency, Language, MessageKey, MessageParams } from './i18n.js';

export type Child = {
  id: string;
  name: string;
  roomId: string;
  age: number;
  guardian: string;
  email: string;
  status: 'Enrolled' | 'Waitlist';
};

export type Room = {
  id: string;
  name: string;
  ages: string;
  capacity: number;
  color: string;
  icon: string;
};

export type Staff = {
  id: string;
  name: string;
  role: string;
  roomId: string;
  shift: string;
  onDuty: boolean;
};

export type Attendance = {
  childId: string;
  roomId: string;
  date: string;
  inTime: string;
  outTime?: string;
};

export type Invoice = {
  id: string;
  childId: string;
  description: string;
  descriptionKey?: 'demo.monthlyTuition';
  amount: number;
  currency: Currency;
  due: string;
  paid?: string;
};

export type Message = {
  sender: string;
  body: string;
  at: string;
  outgoing: boolean;
};

export type Thread = {
  id: string;
  subject: string;
  contact: string;
  unread: boolean;
  messages: Message[];
};

export type SchoolEvent = {
  id: string;
  title: string;
  date: string;
  time: string;
  roomId: string;
  description: string;
};

export const logTypes = ['Learning', 'Meal', 'Nap', 'Note'] as const;
export type LogType = typeof logTypes[number];

export type DailyLog = {
  id: string;
  roomId: string;
  type: LogType;
  description: string;
  at: string;
};

export type Update = {
  title: string;
  description: string;
  at: string;
  icon: string;
  color: string;
  titleKey?: MessageKey;
  titleParams?: MessageParams;
  roomId?: string;
  logType?: LogType;
};

export type School = {
  demoDataVersion?: number;
  name: string;
  director: string;
  language?: Language;
  rooms: Room[];
  children: Child[];
  staff: Staff[];
  attendance: Attendance[];
  invoices: Invoice[];
  threads: Thread[];
  events: SchoolEvent[];
  logs: DailyLog[];
  updates: Update[];
};

export function dateKey(value = new Date()): string {
  return [
    value.getFullYear(),
    String(value.getMonth() + 1).padStart(2, '0'),
    String(value.getDate()).padStart(2, '0'),
  ].join('-');
}

export function moveDate(date: string, days: number): string {
  const value = new Date(`${date}T12:00:00`);
  value.setDate(value.getDate() + days);
  return dateKey(value);
}

export function formatDate(date: string, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat(locale(), options).format(new Date(`${date}T12:00:00`));
}

export function formatTime(time: string): string {
  const [hours, minutes] = time.split(':').map(Number);
  return new Intl.DateTimeFormat(locale(), {
    hour: currentLanguage() === 'vi' ? '2-digit' : 'numeric',
    minute: '2-digit',
    hourCycle: currentLanguage() === 'vi' ? 'h23' : 'h12',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(2000, 0, 1, hours, minutes)));
}

export function formatShift(value: string): string {
  return value.replace(/\b(\d{1,2}):(\d{2})(?:\s+(AM|PM))?\b/gi, (match, hour: string, minute: string, period?: string) => {
    const hours = Number(hour);
    if (hours > 23 || Number(minute) > 59 || (period && (hours < 1 || hours > 12))) return match;
    const normalized = period ? hours % 12 + (period.toUpperCase() === 'PM' ? 12 : 0) : hours;
    return formatTime(`${normalized}:${minute}`);
  });
}

export function clockTime(): string {
  return new Date().toTimeString().slice(0, 5);
}

export function formatStamp(stamp: string): string {
  const [date, time] = stamp.split('T');
  const day = date === dateKey() ? t('common.today') : formatDate(date, { month: 'short', day: 'numeric' });
  return t('common.dateAndTime', { date: day, time: formatTime(time) });
}

export function stamp(): string {
  return `${dateKey()}T${clockTime()}`;
}

export function roomName(school: School, roomId: string, empty = t('common.allClassrooms')): string {
  const room = school.rooms.find((entry) => entry.id === roomId);
  return room ? demoText(room.name) : empty;
}

export function schoolName(school: School, short = false): string {
  const isDefault = school.name === 'demo.schoolName' || school.name === 'Little Grove Preschool';
  return isDefault ? t(short ? 'demo.schoolShortName' : 'demo.schoolName') : school.name;
}

export function enrolled(school: School): Child[] {
  return school.children.filter((child) => child.status === 'Enrolled');
}

export function attendanceOn(school: School, date: string): Attendance[] {
  return school.attendance.filter((entry) => entry.date === date);
}

export function presentIn(school: School, date: string, roomId?: string): number {
  return attendanceOn(school, date).filter((entry) => !entry.outTime && (!roomId || entry.roomId === roomId)).length;
}

export function invoiceStatus(invoice: Invoice): 'Paid' | 'Open' | 'Overdue' {
  if (invoice.paid) return 'Paid';
  return invoice.due < dateKey() ? 'Overdue' : 'Open';
}

export function invoiceDescription(invoice: Invoice): string {
  if (invoice.descriptionKey) return t(invoice.descriptionKey);
  return demoText(invoice.description, /^LG-100[1-8]$/.test(invoice.id));
}

const originalMessageCounts: Record<string, number> = { pickup: 1, tour: 1, snack: 2 };

export function threadSubject(thread: Thread): string {
  return demoText(thread.subject, Object.hasOwn(originalMessageCounts, thread.id));
}

export function messageBody(thread: Thread, index: number): string {
  return demoText(thread.messages[index].body, index < (originalMessageCounts[thread.id] ?? 0));
}

export function eventText(event: SchoolEvent, field: 'title' | 'description'): string {
  return demoText(event[field], ['garden', 'family', 'team'].includes(event.id));
}

export function logDescription(log: DailyLog): string {
  return demoText(log.description, ['paint', 'snack', 'nap'].includes(log.id));
}

export const roleKeys = ['role.leadTeacher', 'role.teachingAssistant', 'role.floatTeacher'] as const;
const legacyRoles = new Map<string, typeof roleKeys[number]>([
  ['Lead teacher', 'role.leadTeacher'],
  ['Assistant teacher', 'role.teachingAssistant'],
  ['Float teacher', 'role.floatTeacher'],
]);

export function staffRoleId(value: string): string {
  return legacyRoles.get(value) ?? roleKeys.find((key) => key === value
    || t(key, {}, 'vi').toLocaleLowerCase('vi-VN') === value.toLocaleLowerCase('vi-VN')
    || t(key, {}, 'en').toLocaleLowerCase('en-US') === value.toLocaleLowerCase('en-US')) ?? value;
}

export function staffRole(value: string): string {
  const id = staffRoleId(value);
  const key = roleKeys.find((role) => role === id);
  return key ? t(key) : value;
}

const labels = {
  Enrolled: 'children.enrolled', Waitlist: 'children.waitlisted',
  'Checked in': 'attendance.checkedIn', 'Checked out': 'attendance.checkedOut', 'Not checked in': 'attendance.notCheckedIn',
  Paid: 'billing.paid', Open: 'billing.open', Overdue: 'billing.overdue',
  Learning: 'dailyLog.learning', Meal: 'dailyLog.meal', Nap: 'dailyLog.nap', Note: 'dailyLog.note',
} as const satisfies Record<string, MessageKey>;

export function statusLabel(value: keyof typeof labels): string {
  return t(labels[value]);
}

export function updateTitle(update: Update): string {
  if (update.titleKey) return t(update.titleKey, update.titleParams);
  if (update.title === 'Milo Thompson checked in' && !update.roomId) return t('demo.miloArrival');
  const attendance = /^(.*) checked (in|out)$/.exec(update.title);
  if (attendance) return t(attendance[2] === 'in' ? 'activity.checkedIn' : 'activity.checkedOut', { name: attendance[1] });
  for (const key of ['activity.childEdited', 'activity.childAdded', 'activity.invoiceCreated', 'activity.paymentRecorded', 'activity.logAdded'] as const) {
    if (t(key, {}, 'en') === update.title) return t(key);
  }
  return demoText(update.title);
}

export function updateDescription(school: School, update: Update): string {
  if (!update.roomId) return demoText(update.description, !update.titleKey);
  const room = roomName(school, update.roomId);
  return update.logType ? `${room} · ${statusLabel(update.logType)}` : room;
}

const rooms: Room[] = [
  { id: 'seedlings', name: 'demo.seedlings', ages: 'demo.seedlingsAges', capacity: 10, color: 'green', icon: 'sprout' },
  { id: 'littles', name: 'demo.littleOaks', ages: 'demo.littleOaksAges', capacity: 14, color: 'amber', icon: 'leaf' },
  { id: 'blossoms', name: 'demo.blossoms', ages: 'demo.blossomsAges', capacity: 16, color: 'pink', icon: 'flower-2' },
  { id: 'treetops', name: 'demo.treetops', ages: 'demo.treetopsAges', capacity: 16, color: 'blue', icon: 'trees' },
];

const demoDirector = 'Kim Ngân';
type ChildNames = [previousName: string, name: string, waitlistAge?: number];
const roster: ChildNames[][] = [
  [
    ['Amelia Brooks', 'Nguyễn Minh Anh'], ['Oliver James', 'Trần Gia Bảo'],
    ['Isla Chen', 'Lê Khánh An'], ['Theo Brooks', 'Phạm Đức Huy'],
    ['Mia Carter', 'Đỗ Ngọc Hân'], ['Luca Hart', 'Bùi Hải Đăng'],
    ['Nora Green', 'Vũ Thảo Nhi'], ['Hugo Reed', 'Đặng Khôi Nguyên'],
  ], [
    ['Emma Wilson', 'Nguyễn Bảo Châu'], ['Noah Davis', 'Trần Minh Khang'],
    ['Ava Patel', 'Lê Phương Uyên'], ['Leo Martin', 'Phạm Nhật Nam'],
    ['Sofia Kim', 'Hoàng Tú Anh'], ['Arlo King', 'Võ Anh Kiệt'],
    ['Maya Scott', 'Đinh Thanh Trúc'], ['Ezra Young', 'Đào Quốc Hưng'],
    ['Ivy Bell', 'Lý Như Quỳnh'], ['Finn Ward', 'Ngô Hoàng Phúc'],
    ['Lily Rivera', 'Trương Mai Chi'], ['Max Hayes', 'Đỗ Thành Đạt'],
    ['Jasper Lane', 'Lê Gia Khánh', 2],
  ], [
    ['Evelyn Cooper', 'Trần Quỳnh Anh'], ['Henry Wright', 'Nguyễn Đăng Khoa'],
    ['Ella Morgan', 'Lê Hà My'], ['Jack Foster', 'Phạm Trọng Nghĩa'],
    ['Zoe Lee', 'Huỳnh An Nhiên'], ['Eli Bennett', 'Đặng Tuấn Minh'],
    ['Chloe Park', 'Vũ Yến Nhi'], ['Sam Price', 'Ngô Anh Quân'],
    ['Ruby Collins', 'Bùi Hồng Ngọc'], ['Miles Ross', 'Đinh Duy Khánh'],
    ['Leah Gray', 'Đào Minh Thư'], ['Owen Hall', 'Trương Thiên Phú'],
    ['Cora Diaz', 'Võ Bảo Trân'], ['Luke Hill', 'Đỗ Hữu Tín'],
    ['Maddie Robinson', 'Nguyễn Ngọc Diệp', 3],
  ], [
    ['Grace Walker', 'Lê Hoài An'], ['Milo Thompson', 'Nguyễn Minh Khôi'],
    ['Hazel Evans', 'Trần Hạ Vy'], ['Charlie Reed', 'Phạm Bảo Long'],
    ['Luna Clark', 'Đặng Khánh Linh'], ['James Moore', 'Ngô Quang Huy'],
    ['Alice Wood', 'Huỳnh Ánh Dương'], ['Sebastian White', 'Bùi Tuấn Kiệt'],
    ['Poppy Adams', 'Vũ Thiên Kim'], ['Kai Allen', 'Đỗ Đình An'],
    ['Sadie Lewis', 'Đào Thùy Dương'], ['Finn Nguyen', 'Võ Quang Minh'],
    ['Nina Baker', 'Đinh Nhã Phương'], ['Hannah Taylor', 'Trương Gia Hân'],
    ['Delia Bryant', 'Phạm Bảo Ngọc', 4],
  ],
];

const previousGuardianNames = ['Rachel', 'Daniel', 'Priya', 'Jordan', 'Alex', 'Avery', 'Morgan', 'Cameron'];
const guardianNames = ['Thu Hà', 'Minh Tuấn', 'Thúy Hằng', 'Quang Hùng', 'Phương Thảo', 'Thanh Bình', 'Hồng Nhung', 'Đức Thành',
  'Thanh Mai', 'Văn Sơn', 'Mỹ Linh', 'Xuân Trường', 'Bích Ngọc', 'Hoàng Hải', 'Thanh Tâm'];

function makeChild([, name, waitlistAge]: ChildNames, room: Room, age: number, index: number): Child {
  const roomIndex = rooms.indexOf(room);
  const guardian = `${name.split(' ')[0]} ${guardianNames[(index + roomIndex * 3) % guardianNames.length]}`;
  const emailName = guardian.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replaceAll('đ', 'd').replaceAll(' ', '.');
  return {
    id: `${room.id}-${index + 1}`, name, roomId: room.id, age: waitlistAge ?? age,
    status: waitlistAge === undefined ? 'Enrolled' : 'Waitlist', guardian,
    email: `${emailName}.${roomIndex + 1}@example.com`,
  };
}

function createDemo(): School {
  const today = dateKey();
  const allChildren = roster.flatMap((names, roomIndex) =>
    names.map((name, index) => makeChild(name, rooms[roomIndex], [1, 2, 3, 5][roomIndex], index)),
  );
  const children = allChildren.filter(child => child.status === 'Enrolled');
  const attendance: Attendance[] = [];
  const presentByRoom = [7, 10, 12, 13];
  for (let daysAgo = 27; daysAgo >= 0; daysAgo--) {
    const date = moveDate(today, -daysAgo);
    const weekday = new Date(`${date}T12:00:00`).getDay();
    if (daysAgo && (weekday === 0 || weekday === 6)) continue;

    rooms.forEach((room, roomIndex) => {
      const present = presentByRoom[roomIndex] + (daysAgo ? ((daysAgo + roomIndex * 2) % 5) - 2 : 0);
      const selected = children.filter((child) => child.roomId === room.id).slice(0, present);
      selected.forEach((child, index) => attendance.push({
        childId: child.id,
        roomId: room.id,
        date,
        inTime: `08:${String(4 + (index * 3 + roomIndex * 7) % 53).padStart(2, '0')}`,
        outTime: daysAgo ? '15:30' : undefined,
      }));
    });
  }

  const staff: Staff[] = [
    { id: 'miller', name: 'Nguyễn Hải Yến', role: 'role.leadTeacher', roomId: 'seedlings', shift: '08:00 – 16:00', onDuty: true },
    { id: 'thomas', name: 'Trần Bích Ngọc', role: 'role.teachingAssistant', roomId: 'seedlings', shift: '08:30 – 16:30', onDuty: true },
    { id: 'lewis', name: 'Lê Hoàng Nam', role: 'role.leadTeacher', roomId: 'littles', shift: '08:00 – 16:00', onDuty: true },
    { id: 'martin', name: 'Phạm Thu Trang', role: 'role.teachingAssistant', roomId: 'littles', shift: '09:00 – 17:00', onDuty: true },
    { id: 'roberts', name: 'Đỗ Thanh Hương', role: 'role.leadTeacher', roomId: 'blossoms', shift: '08:00 – 16:00', onDuty: true },
    { id: 'lopez', name: 'Bùi Minh Tâm', role: 'role.teachingAssistant', roomId: 'blossoms', shift: '09:00 – 17:00', onDuty: true },
    { id: 'campbell', name: 'Vũ Ngọc Lan', role: 'role.leadTeacher', roomId: 'treetops', shift: '08:00 – 16:00', onDuty: true },
    { id: 'chen', name: 'Đặng Gia Hân', role: 'role.teachingAssistant', roomId: 'treetops', shift: '08:30 – 16:30', onDuty: true },
    { id: 'gray', name: 'Ngô Phương Anh', role: 'role.floatTeacher', roomId: '', shift: '11:00 – 17:00', onDuty: false },
  ];

  const invoices: Invoice[] = [2_400_000, 2_100_000, 1_850_000, 300_000, 1_200_000, 2_100_000, 1_850_000, 2_400_000].map((amount, index) => ({
    id: `HP-${1008 - index}`, childId: children[[0, 8, 21, 35, 10, 25, 29, 42][index]].id, amount, currency: 'VND',
    description: index === 3 ? 'demo.afterSchoolCare' : 'demo.monthlyTuition',
    due: moveDate(today, index < 2 ? -3 + index : 3 + index),
    paid: index > 4 ? moveDate(today, -2) : undefined,
  }));

  const threads: Thread[] = [
    { id: 'pickup', subject: 'demo.pickupSubject', contact: children[0].guardian, unread: true, messages: [
      { sender: children[0].guardian, body: 'demo.pickupBody', at: `${today}T09:26`, outgoing: false },
    ] },
    { id: 'tour', subject: 'demo.tourSubject', contact: children[10].guardian, unread: true, messages: [
      { sender: children[10].guardian, body: 'demo.tourBody', at: `${today}T08:54`, outgoing: false },
    ] },
    { id: 'snack', subject: 'demo.snackSubject', contact: children[1].guardian, unread: false, messages: [
      { sender: children[1].guardian, body: 'demo.snackBody', at: `${moveDate(today, -1)}T15:10`, outgoing: false },
      { sender: demoDirector, body: 'demo.snackReply', at: `${moveDate(today, -1)}T15:42`, outgoing: true },
    ] },
  ];

  return {
    name: 'demo.schoolName',
    demoDataVersion: 1,
    director: demoDirector,
    rooms,
    children: [...children, ...allChildren.filter(child => child.status === 'Waitlist')],
    staff,
    attendance,
    invoices,
    threads,
    events: [
      { id: 'garden', title: 'demo.gardenTitle', date: moveDate(today, 1), time: '10:00', roomId: 'blossoms', description: 'demo.gardenDetails' },
      { id: 'family', title: 'demo.openHouseTitle', date: moveDate(today, 3), time: '10:00', roomId: '', description: 'demo.openHouseDetails' },
      { id: 'team', title: 'demo.teacherMeetingTitle', date: moveDate(today, 6), time: '15:30', roomId: '', description: 'demo.teacherMeetingDetails' },
    ],
    logs: [
      { id: 'paint', roomId: 'blossoms', type: 'Learning', description: 'demo.paintLog', at: `${today}T09:35` },
      { id: 'snack', roomId: 'littles', type: 'Meal', description: 'demo.snackLog', at: `${today}T09:15` },
      { id: 'nap', roomId: 'seedlings', type: 'Nap', description: 'demo.napLog', at: `${today}T09:00` },
    ],
    updates: [
      { title: 'demo.classActivity', description: 'demo.paintActivity', at: `${today}T09:35`, icon: 'notebook-pen', color: 'pink' },
      { title: 'demo.newFamilyMessage', description: 'demo.pickupSubject', at: `${today}T09:26`, icon: 'messages-square', color: 'blue' },
      { title: 'demo.miloArrival', description: 'demo.morningArrival', at: `${today}T08:28`, icon: 'clipboard-check', color: 'green' },
    ],
  };
}

const storageKey = 'little-grove-demo-v1';

function updateDemoData(school: School): void {
  const sample = createDemo();
  if (school.director === 'Olivia Parker') school.director = demoDirector;
  const children = new Map(school.children.map(child => [child.id, child]));
  const sampleChildren = new Map(sample.children.map(child => [child.id, child]));
  roster.forEach((names, roomIndex) => names.forEach(([previousName, name], index) => {
    const id = `${rooms[roomIndex].id}-${index + 1}`;
    const child = children.get(id);
    if (!child) return;
    if (child.name === previousName) child.name = name;
    const oldGuardian = previousGuardianNames[index % previousGuardianNames.length] + ' ' + previousName.split(' ').at(-1);
    if (child.guardian === oldGuardian) {
      const updated = sampleChildren.get(id)!;
      child.guardian = updated.guardian;
      if (child.email === oldGuardian.toLowerCase().replaceAll(' ', '.') + '@example.com') child.email = updated.email;
    }
  }));
  const previousStaff: Record<string,string> = {
    miller: 'Emma Miller', thomas: 'Sophie Thomas', lewis: 'Daniel Lewis', martin: 'Mia Martin', roberts: 'Aisha Roberts',
    lopez: 'Jules Lopez', campbell: 'Nina Campbell', chen: 'Jamie Chen', gray: 'Taylor Gray',
  };
  for (const member of school.staff) {
    if (previousStaff[member.id] === member.name) member.name = sample.staff.find(s => s.id === member.id)!.name;
  }
  const previousContacts: Record<string,string> = { pickup: 'Rachel Brooks', tour: 'Priya Patel', snack: 'Daniel James' };
  for (const thread of school.threads) {
    const original = previousContacts[thread.id];
    const updated = sample.threads.find(s => s.id === thread.id);
    if (!updated) continue;
    if (thread.contact === original) thread.contact = updated.contact;
    if (thread.messages[0]?.sender === original) thread.messages[0].sender = updated.contact;
    const reply = thread.messages[1];
    if (thread.id === 'snack' && reply?.outgoing && reply.sender === 'Olivia Parker') reply.sender = demoDirector;
  }
  for (const invoice of school.invoices) invoice.currency ??= 'USD';
  // Seed a separate VND sample set. Existing invoices keep their original amounts and settlement history.
  const oldIds = new Set(school.invoices.map(invoice => invoice.id));
  const newSamples = sample.invoices.filter(invoice => children.has(invoice.childId) &&
    oldIds.has(invoice.id.replace('HP-', 'LG-')) && !oldIds.has(invoice.id));
  school.invoices.unshift(...newSamples);
  school.demoDataVersion = 1;
}

export function loadSchool(): School {
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      const school = JSON.parse(stored) as School;
      if (!school.demoDataVersion) {
        updateDemoData(school);
        saveSchool(school);
      }
      return school;
    }
  } catch {
    // The demo can run in memory when browser storage is unavailable.
  }
  const school = createDemo();
  saveSchool(school);
  return school;
}

export function saveSchool(school: School): boolean {
  try {
    localStorage.setItem(storageKey, JSON.stringify(school));
    return true;
  } catch {
    return false;
  }
}

