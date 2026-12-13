import Mustache from 'mustache';
import { currentLanguage, t } from '../../i18n.js';
import { eventText, formatDate, formatTime, roomName } from '../../model.js';
import type { School, SchoolEvent } from '../../model.js';
import { empty, icon } from '../ui/ui.js';
import template from './event-list.html?raw';
import './event-list.css';

export function eventList(school: School, events: SchoolEvent[]): string {
  if (!events.length) return empty(t('calendar.noEvents'), t('calendar.addToSee'), 'calendar-days');
  return Mustache.render(template, {
    chevron: icon('chevron-right'),
    events: events.map((event) => ({
      id: event.id,
      title: eventText(event, 'title'),
      time: formatTime(event.time),
      roomName: roomName(school, event.roomId, t('common.wholeSchool')),
      day: formatDate(event.date, { day: 'numeric' }),
      month: currentLanguage() === 'vi'
        ? t('calendar.shortMonth', { month: Number(event.date.slice(5, 7)) })
        : formatDate(event.date, { month: 'short' }),
    })),
  });
}

export function orderedEvents(school: School): SchoolEvent[] {
  return [...school.events].sort((left, right) => (left.date + left.time).localeCompare(right.date + right.time));
}
