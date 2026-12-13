import Mustache from 'mustache';
import schoolhouse from '../../assets/schoolhouse.jpg';
import { formatMoney, formatNumber, formatPercent, t } from '../../i18n.js';
import {
  attendanceOn, dateKey, enrolled, formatDate, formatStamp, invoiceStatus, moveDate, presentIn,
  updateDescription, updateTitle,
} from '../../model.js';
import type { School } from '../../model.js';
import type { Route, View } from '../../navigation.js';
import { renderClassroomAttendance } from '../../components/classroom-attendance/classroom-attendance.js';
import { eventList, orderedEvents } from '../../components/event-list/event-list.js';
import { dateLong } from '../../components/record-controls/record-controls.js';
import { button, datePicker, filterSelect, heading, icon, iconTile, option } from '../../components/ui/ui.js';
import template from './overview-tab-view.html?raw';
import chartTemplate from './attendance-chart.html?raw';
import quickActionsTemplate from './quick-actions.html?raw';
import './overview-tab-view.css';

function metric(route: Route, label: string, value: number | string, details: string, glyph: string, color: string) {
  return { route, label, value: typeof value === 'number' ? formatNumber(value) : value, details, glyph: iconTile(glyph, color) };
}

function attendanceSeries(school: School, date: string, days: number) {
  return Array.from({ length: days }, (_, index) => {
    const day = moveDate(date, index - days + 1);
    return { date: day, count: attendanceOn(school, day).length, selected: day === date };
  }).filter((entry) => {
    const weekday = new Date(entry.date + 'T12:00:00').getDay();
    return entry.count > 0 || entry.date === date || (weekday > 0 && weekday < 6);
  });
}

function attendanceChart(school: School, view: View): string {
  const data = attendanceSeries(school, view.date, view.days);
  const total = enrolled(school).length;
  const ceiling = Math.max(20, Math.ceil(Math.max(total, ...data.map((row) => row.count)) / 10) * 10);
  const reportedDays = data.filter((row) => row.count).length;
  const average = reportedDays ? Math.round(data.reduce((sum, row) => sum + row.count, 0) / reportedDays) : 0;
  return Mustache.render(chartTemplate, {
    average: formatNumber(average),
    averageLabel: t('dashboard.averageCheckIns'),
    chartLabel: t('dashboard.attendanceByDay'),
    legend: t('dashboard.childrenCheckedIn'),
    ticks: [1, .8, .6, .4, .2, 0].map((rate) => Math.round(ceiling * rate)),
    bars: data.map(({ date, count, selected }) => ({
      date, count, selected,
      label: formatDate(date, view.days === 7 ? { weekday: 'short' } : { day: 'numeric' }),
      detail: t('dashboard.attendanceDayDetail', { date: formatDate(date, dateLong), count }),
      height: (count / ceiling) * 100,
    })),
  });
}

function quickActions(): string {
  return Mustache.render(quickActionsTemplate, {
    label: t('dashboard.quickActions'),
    plus: icon('plus'),
    chevron: icon('chevron-down'),
    checkIcon: icon('clipboard-check'),
    checkLabel: t('gate.title'),
    addChild: button(t('children.add'), 'add-child', 'baby', 'menu-item'),
    invoice: button(t('billing.create'), 'add-invoice', 'circle-dollar-sign', 'menu-item'),
    message: button(t('messages.new'), 'add-message', 'messages-square', 'menu-item'),
    event: button(t('calendar.add'), 'add-event', 'calendar-days', 'menu-item'),
  });
}

export function renderDashboard(school: School, view: View): string {
  const today = view.date === dateKey();
  const count = enrolled(school).length;
  const checkIns = attendanceOn(school, view.date).length;
  const present = today ? presentIn(school, view.date) : checkIns;
  const duty = school.staff.filter((item) => item.onDuty).length;
  const waiting = school.children.length - count;
  const invoices = school.invoices.filter(invoice => invoice.currency === 'VND');
  const overdue = invoices.filter((invoice) => invoiceStatus(invoice) === 'Overdue').length;
  const outstanding = invoices.filter((invoice) => !invoice.paid).reduce((sum, invoice) => sum + invoice.amount, 0);
  const updates = [...school.updates].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 4);
  return Mustache.render(template, {
    heading: heading(t('nav.dashboard'), formatDate(view.date, dateLong), datePicker(view.date) + quickActions()),
    schoolhouse,
    welcome: t('dashboard.welcome', { name: school.director }),
    attendanceSummary: t(today ? 'dashboard.presentToday' : 'dashboard.presentOtherDay', { count: present }),
    checkIcon: icon('clipboard-check'),
    checkLabel: t('gate.title'),
    metrics: [
      metric('children', t('dashboard.enrollment'), count, t('dashboard.waitlist', { count: waiting }), 'baby', 'green'),
      metric('attendance', t(today ? 'dashboard.checkedInToday' : 'attendance.checkedIn'), present, t('dashboard.enrolledPercent', { percent: formatPercent(count ? present / count : 0) }), 'clipboard-check', 'blue'),
      metric('staff', t('dashboard.onDuty'), duty, t('dashboard.acrossRooms', { count: school.rooms.length }), 'users-round', 'pink'),
      metric('billing', t('dashboard.outstandingTuition'), formatMoney(outstanding), t('dashboard.overdueCount', { count: overdue }), 'circle-dollar-sign', 'amber'),
    ],
    chartTitle: t('dashboard.attendanceOverview'),
    chartSubtitle: t('dashboard.attendanceSubtitle'),
    chart: attendanceChart(school, view),
    timeframe: filterSelect('days', t('dashboard.attendanceTimeframe'), [7, 14, 28]
      .map((days) => option(String(days), t('dashboard.lastDays', { count: days }), String(view.days))).join('')),
    classroomTitle: t('dashboard.classroomAttendance'),
    classroomSubtitle: t('dashboard.checkedInEnrolled'),
    classroomLink: t('dashboard.viewAll'),
    classroomAttendance: renderClassroomAttendance(school, view.date),
    activityTitle: t('dashboard.recentActivity'),
    updates: updates.map((update) => ({
      glyph: iconTile(update.icon, update.color),
      title: updateTitle(update),
      description: updateDescription(school, update),
      time: update.at,
      timestamp: formatStamp(update.at),
    })),
    eventsTitle: t('dashboard.upcomingEvents'),
    calendarLabel: t('nav.calendar'),
    events: eventList(school, orderedEvents(school).filter((event) => event.date >= dateKey()).slice(0, 3)),
  });
}
