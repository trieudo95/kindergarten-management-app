import type { Currency } from './i18n.js';

export const workspace = [
  { route: 'dashboard', label: 'nav.dashboard', icon: 'layout-dashboard' },
  { route: 'children', label: 'nav.children', icon: 'baby' },
  { route: 'classrooms', label: 'nav.classrooms', icon: 'door-open' },
  { route: 'attendance', label: 'nav.attendance', icon: 'clipboard-check' },
  { route: 'handover', label: 'gate.title', icon: 'door-open' },
  { route: 'staff', label: 'nav.staff', icon: 'users-round' },
] as const;

export const operations = [
  { route: 'billing', label: 'nav.billing', icon: 'circle-dollar-sign' },
  { route: 'messages', label: 'nav.messages', icon: 'messages-square' },
  { route: 'calendar', label: 'nav.calendar', icon: 'calendar-days' },
  { route: 'daily-log', label: 'nav.dailyLog', icon: 'notebook-pen' },
  { route: 'reports', label: 'nav.reports', icon: 'chart-no-axes-column-increasing' },
] as const;

export const navigation = [...workspace, ...operations] as const;
export type NavigationItem = typeof navigation[number];
export type Route = NavigationItem['route'];

export type View = {
  currency: Currency;
  date: string;
  days: number;
  room: string;
  query: string;
  status: string;
  thread: string;
};
