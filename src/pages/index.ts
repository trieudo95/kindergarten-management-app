import type { School } from '../model.js';
import type { Route, View } from '../navigation.js';
import { renderAttendance } from './attendance-tab-component/attendance-tab-view.js';
import { renderGate } from './gate-tab-component/gate-tab-view.js';
import { renderBilling } from './billing-tab-component/billing-tab-view.js';
import { renderCalendar } from './calendar-tab-component/calendar-tab-view.js';
import { renderChildren } from './children-tab-component/children-tab-view.js';
import { renderClassrooms } from './classrooms-tab-component/classrooms-tab-view.js';
import { renderDailyLog } from './daily-log-tab-component/daily-log-tab-view.js';
import { renderMessages } from './messages-tab-component/messages-tab-view.js';
import { renderDashboard } from './overview-tab-component/overview-tab-view.js';
import { renderReports } from './reports-tab-component/reports-tab-view.js';
import { renderStaff } from './staff-tab-component/staff-tab-view.js';

export const pages: Record<Route, (school: School, view: View) => string> = {
  dashboard: renderDashboard,
  children: renderChildren,
  classrooms: renderClassrooms,
  attendance: renderAttendance,
  handover: renderGate,
  staff: renderStaff,
  billing: renderBilling,
  messages: renderMessages,
  calendar: renderCalendar,
  'daily-log': renderDailyLog,
  reports: renderReports,
};
