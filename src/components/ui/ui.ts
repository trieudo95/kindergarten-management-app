import Mustache from 'mustache';
import {
  ArrowDownToLine, Baby, Bell, CalendarDays, ChartNoAxesColumnIncreasing,
  Check, ChevronDown, ChevronLeft, ChevronRight, CircleDollarSign, ClipboardCheck, Clock3,
  DoorOpen, Flower2, GraduationCap, LayoutDashboard, Leaf, Menu, MessagesSquare, Moon,
  NotebookPen, Plus, Search, Send, Settings, Sprout, Trees, UsersRound, Utensils, X, createIcons,
} from 'lucide';
import { demoText, t } from '../../i18n.js';
import { formatDate } from '../../model.js';
import type { Room, School } from '../../model.js';
import avatarTemplate from './avatar.html?raw';
import buttonTemplate from './button.html?raw';
import datePickerTemplate from './date-picker.html?raw';
import emptyTemplate from './empty-state.html?raw';
import headingTemplate from './page-heading.html?raw';
import iconTemplate from './icon.html?raw';
import tileTemplate from './icon-tile.html?raw';
import optionTemplate from './option.html?raw';
import personTemplate from './person.html?raw';
import searchTemplate from './search-field.html?raw';
import selectTemplate from './select-filter.html?raw';
import statusTemplate from './status.html?raw';
import tableTemplate from './table.html?raw';
import './ui.css';

const icons = {
  ArrowDownToLine, Baby, Bell, CalendarDays, ChartNoAxesColumnIncreasing,
  Check, ChevronDown, ChevronLeft, ChevronRight, CircleDollarSign, ClipboardCheck, Clock3,
  DoorOpen, Flower2, GraduationCap, LayoutDashboard, Leaf, Menu, MessagesSquare, Moon,
  NotebookPen, Plus, Search, Send, Settings, Sprout, Trees, UsersRound, Utensils, X,
};

export function icon(name: string): string {
  return Mustache.render(iconTemplate, { name }).trimEnd();
}

export function renderIcons(root: HTMLElement | Document = document): void {
  createIcons({ icons, root, attrs: { 'stroke-width': 1.8 } });
}

export function iconTile(name: string, color = 'green'): string {
  return Mustache.render(tileTemplate, { color, glyph: icon(name) }).trimEnd();
}

const avatarColors = ['green', 'amber', 'pink', 'blue', 'purple'];

export function avatar(name: string, key = name): string {
  const initials = name.trim().split(/\s+/).slice(0, 2).map((word) => word[0]).join('').toUpperCase();
  const hash = [...key].reduce((sum, letter) => sum + letter.charCodeAt(0), 0);
  return Mustache.render(avatarTemplate, { color: avatarColors[hash % avatarColors.length], initials }).trimEnd();
}

export function roomIcon(room: Room): string {
  return iconTile(room.icon, room.color);
}

export function button(label: string, action: string, leading = '', kind = 'secondary', id?: string): string {
  return Mustache.render(buttonTemplate, { label, action, kind, id, leadingIcon: leading ? icon(leading) : '' }).trimEnd();
}

export function status(label: string, color = 'neutral'): string {
  return Mustache.render(statusTemplate, { label, color }).trimEnd();
}

export function option(value: string, label: string, selected = ''): string {
  return Mustache.render(optionTemplate, { value, label, selected: value === selected }).trimEnd();
}

export function roomOptions(school: School, current = '', label?: string): string {
  return (label ? option('', label, current) : '') + school.rooms.map((room) => option(room.id, demoText(room.name), current)).join('');
}

export function heading(title: string, subtitle: string, actions = ''): string {
  return Mustache.render(headingTemplate, { title, subtitle, actions });
}

export function empty(title: string, description: string, glyph = 'search'): string {
  return Mustache.render(emptyTemplate, { title, description, glyph: iconTile(glyph) });
}

export function table(headers: string[], rows: string[], label: string): string {
  return Mustache.render(tableTemplate, {
    label,
    columns: headers.map((name) => ({ name })),
    actionsLabel: t('common.actions'),
    rows: rows.join(''),
    emptyContent: rows.length ? '' : empty(t('common.noRecords'), t('common.changeFilters')),
    columnCount: headers.length,
  });
}

export function person(name: string, detail?: string): string {
  return Mustache.render(personTemplate, { name, detail, avatar: avatar(name) }).trimEnd();
}

export function filterSearch(value: string, placeholder: string): string {
  return Mustache.render(searchTemplate, { value, placeholder, glyph: icon('search') });
}

export function filterSelect(name: string, label: string, options: string): string {
  return Mustache.render(selectTemplate, { name, label, options, chevron: icon('chevron-down') });
}

export function datePicker(date: string): string {
  return Mustache.render(datePickerTemplate, {
    date,
    label: t('common.viewDate'),
    displayDate: formatDate(date, { day: '2-digit', month: '2-digit', year: 'numeric' }),
    glyph: icon('calendar-days'),
  });
}

export function matches(query: string, ...values: string[]): boolean {
  const normalize = (text: string) => text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replaceAll('đ', 'd');
  return normalize(values.join(' ')).includes(normalize(query.trim()));
}
