import Mustache from 'mustache';
import { t } from '../../i18n.js';
import { invoiceStatus } from '../../model.js';
import type { School } from '../../model.js';
import { avatar, icon, iconTile } from '../ui/ui.js';
import template from './top-bar.html?raw';
import './top-bar.css';

export function renderTopBar(school: School, title: string, sidebarOpen: boolean): string {
  const unread = school.threads.filter((thread) => thread.unread).length;
  const overdue = school.invoices.filter((invoice) => invoice.currency === 'VND' && invoiceStatus(invoice) === 'Overdue').length;
  return Mustache.render(template, {
    title,
    sidebarExpanded: String(sidebarOpen),
    menuIcon: icon('menu'),
    openMenuLabel: t('nav.openMenu'),
    workspaceLabel: t('nav.workspace'),
    chevron: icon('chevron-right'),
    searchIcon: icon('search'),
    searchLabel: t('search.workspace'),
    searchHint: t('search.anything'),
    director: school.director,
    directorAvatar: avatar(school.director),
    directorRole: t('role.director'),
    bellIcon: icon('bell'),
    notificationLabel: t('nav.notifications'),
    hasAlerts: unread > 0 || overdue > 0,
    caughtUp: t('nav.caughtUp'),
    unread,
    unreadIcon: iconTile('messages-square', 'blue'),
    unreadLabel: t('nav.unreadMessages', { count: unread }),
    inboxLabel: t('messages.inbox'),
    overdue,
    overdueIcon: iconTile('circle-dollar-sign', 'amber'),
    overdueLabel: t('dashboard.overdueCount', { count: overdue }),
    billingLabel: t('nav.billing'),
  });
}
