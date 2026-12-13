import Mustache from 'mustache';
import { demoText } from '../../i18n.js';
import { attendanceOn, dateKey, enrolled, presentIn } from '../../model.js';
import type { School } from '../../model.js';
import { roomIcon } from '../ui/ui.js';
import template from './classroom-attendance.html?raw';
import './classroom-attendance.css';

export function renderClassroomAttendance(school: School, date: string): string {
  const children = enrolled(school);
  return Mustache.render(template, {
    rooms: school.rooms.map((room) => {
      const present = date === dateKey()
        ? presentIn(school, date, room.id)
        : attendanceOn(school, date).filter((entry) => entry.roomId === room.id).length;
      const count = children.filter((child) => child.roomId === room.id).length;
      return {
        id: room.id,
        name: demoText(room.name),
        ages: demoText(room.ages),
        color: room.color,
        glyph: roomIcon(room),
        present, count,
        progress: count > 0 ? Math.min(100, (present / count) * 100) : 0,
      };
    }),
  });
}
