import Mustache from 'mustache';
import { t } from '../../i18n.js';
import { attendanceOn, dateKey, formatDate, formatTime, roomName, statusLabel } from '../../model.js';
import type { School } from '../../model.js';
import type { View } from '../../navigation.js';
import { dateLong, roomFilter, statusFilter, summary } from '../../components/record-controls/record-controls.js';
import { datePicker, filterSearch, heading, matches, person, status, table } from '../../components/ui/ui.js';
import template from './attendance-tab-view.html?raw';
import rowTemplate from './attendance-row.html?raw';
import './attendance-tab-view.css';

export function renderAttendance(school: School, view: View): string {
  const records = new Map(attendanceOn(school, view.date).map((entry) => [entry.childId, entry]));
  const isToday = view.date === dateKey();
  const children = school.children.filter((child) => records.has(child.id) || (isToday && child.status === 'Enrolled'));
  const present = [...records.values()].filter((entry) => !entry.outTime).length;
  const checkedOut = records.size - present;
  const rows = children.flatMap((child) => {
    const record = records.get(child.id);
    const roomId = record?.roomId ?? child.roomId;
    const label = record?.outTime ? 'Checked out' : record ? 'Checked in' : 'Not checked in';
    if ((view.room && view.room !== roomId) || (view.status && view.status !== label) || !matches(view.query, child.name)) return [];
    return [Mustache.render(rowTemplate, {
      person: person(child.name),
      classroom: roomName(school, roomId),
      status: status(statusLabel(label), record?.outTime ? 'blue' : record ? 'green' : 'neutral'),
      checkIn: record ? formatTime(record.inTime) : '—',
      checkOut: record?.outTime ? formatTime(record.outTime) : '—',
    })];
  });
  return Mustache.render(template, {
    heading: heading(t('nav.attendance'), t('gate.archive'), datePicker(view.date) + `<a class="button primary" href="#handover">${t('gate.title')}</a>`),
    present: summary(t('attendance.currentlyPresent'), present, 'clipboard-check', 'green'),
    checkedOut: summary(t('attendance.checkedOut'), checkedOut, 'clock-3', 'blue'),
    remaining: summary(t(isToday ? 'attendance.notCheckedIn' : 'attendance.recordedArrivals'), isToday ? children.length - records.size : records.size, 'baby', 'amber'),
    search: filterSearch(view.query, t('children.searchChildren')),
    roomFilter: roomFilter(school, view.room),
    statusFilter: statusFilter(view.status, ['Checked in', 'Checked out', 'Not checked in']),
    table: table([t('common.child'), t('common.classroom'), t('common.status'), t('attendance.checkInTime'), t('attendance.checkOutTime')], rows, t('attendance.dailyAttendance')),
    count: t('attendance.recordCount', { count: rows.length }),
    date: formatDate(view.date, dateLong),
  });
}
