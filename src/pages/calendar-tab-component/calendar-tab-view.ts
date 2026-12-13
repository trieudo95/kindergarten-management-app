import Mustache from 'mustache';
import { currentLanguage, t } from '../../i18n.js';
import { dateKey, eventText, formatDate, formatTime, moveDate, roomName } from '../../model.js';
import type { School } from '../../model.js';
import type { View } from '../../navigation.js';
import { dialogHeading, form, input, select, textarea } from '../../components/dialog-form/dialog-form.js';
import { eventList, orderedEvents } from '../../components/event-list/event-list.js';
import { button, heading, icon, roomOptions } from '../../components/ui/ui.js';
import template from './calendar-tab-view.html?raw';
import detailTemplate from './event-detail.html?raw';
import fieldsTemplate from './event-fields.html?raw';
import './calendar-tab-view.css';

export function renderCalendar(school: School, view: View): string {
  const month = view.date.slice(0, 7);
  const first = month + '-01';
  const weekStart = currentLanguage() === 'vi' ? 1 : 0;
  const firstDay = (new Date(first + 'T12:00:00').getDay() - weekStart + 7) % 7;
  const start = moveDate(first, -firstDay);
  const events = orderedEvents(school).filter((event) => event.date.startsWith(month));
  const dates = Array.from({ length: 42 }, (_, index) => moveDate(start, index));
  const today = dateKey();
  return Mustache.render(template, {
    heading: heading(t('nav.calendar'), t('calendar.subtitle'), button(t('calendar.add'), 'add-event', 'plus', 'primary')),
    month: formatDate(first, { month: 'long', year: 'numeric' }),
    previousLabel: t('calendar.previousMonth'),
    previousIcon: icon('chevron-left'),
    nextLabel: t('calendar.nextMonth'),
    nextIcon: icon('chevron-right'),
    todayButton: button(t('common.today'), 'calendar-today', '', 'small secondary'),
    calendarLabel: t('calendar.monthly'),
    weekdays: dates.slice(0, 7).map((day) => formatDate(day, { weekday: 'short' })),
    days: dates.map((date) => ({
      otherMonth: !date.startsWith(month),
      current: date === today,
      number: Number(date.slice(-2)),
      events: events.filter((event) => event.date === date).map((event) => ({ id: event.id, title: eventText(event, 'title') })),
    })),
    eventsHeading: t('calendar.eventsThisMonth'),
    events: eventList(school, events),
  });
}

export function renderEventForm(school: School, view: View): string {
  const fields = Mustache.render(fieldsTemplate, {
    title: input('title', t('calendar.title')),
    date: input('date', t('common.date'), view.date, { type: 'date' }),
    time: input('time', t('common.time'), '10:00', { type: 'time' }),
    room: select('roomId', t('common.classroom'), roomOptions(school, '', t('common.wholeSchool')), false),
    description: textarea('description', t('common.details'), false),
  });
  return form(t('calendar.add'), 'event', t('calendar.add'), fields);
}

export function renderEventDetail(school: School, _view: View, id: string): string {
  const event = school.events.find((item) => item.id === id);
  if (!event) return '';
  return Mustache.render(detailTemplate, {
    heading: dialogHeading(eventText(event, 'title')),
    calendarIcon: icon('calendar-days'),
    date: formatDate(event.date, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }),
    time: formatTime(event.time),
    roomIcon: icon('door-open'),
    classroom: roomName(school, event.roomId, t('common.wholeSchool')),
    description: eventText(event, 'description'),
  });
}
