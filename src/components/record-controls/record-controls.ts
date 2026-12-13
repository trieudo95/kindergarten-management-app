import Mustache from 'mustache';
import { formatNumber, t } from '../../i18n.js';
import { statusLabel } from '../../model.js';
import type { School } from '../../model.js';
import { filterSelect, iconTile, option, roomOptions } from '../ui/ui.js';
import summaryTemplate from './summary.html?raw';
import './record-controls.css';

export const dateLong: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'long', day: 'numeric' };
export const dateShort: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };

export function roomFilter(school: School, selectedRoom: string): string {
  return filterSelect('room', t('common.filterClassroom'), roomOptions(school, selectedRoom, t('common.allClassrooms')));
}

export function statusFilter(selectedStatus: string, statuses: Parameters<typeof statusLabel>[0][]): string {
  return filterSelect('status', t('common.filterStatus'), option('', t('common.allStatuses'), selectedStatus)
    + statuses.map((label) => option(label, statusLabel(label), selectedStatus)).join(''));
}

export function summary(label: string, value: number | string, glyph: string, color: string): string {
  return Mustache.render(summaryTemplate, {
    glyph: iconTile(glyph, color),
    label,
    value: typeof value === 'number' ? formatNumber(value) : value,
  });
}
