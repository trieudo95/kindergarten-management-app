import Mustache from 'mustache';
import { demoText, t } from '../../i18n.js';
import { dateKey, enrolled, presentIn, staffRole } from '../../model.js';
import type { School } from '../../model.js';
import { button, heading, person, roomIcon } from '../../components/ui/ui.js';
import template from './classrooms-tab-view.html?raw';
import './classrooms-tab-view.css';

export function renderClassrooms(school: School): string {
  const children = enrolled(school);
  const today = dateKey();
  return Mustache.render(template, {
    heading: heading(t('nav.classrooms'), t('classrooms.subtitle')),
    enrolledLabel: t('children.enrolled'),
    presentLabel: t('attendance.checkedIn'),
    dutyLabel: t('classrooms.onDuty'),
    rooms: school.rooms.map((room) => {
      const teachers = school.staff.filter((item) => item.roomId === room.id);
      return {
        glyph: roomIcon(room),
        name: demoText(room.name), ages: demoText(room.ages),
        enrolled: children.filter((child) => room.id === child.roomId).length,
        capacity: room.capacity,
        present: presentIn(school, today, room.id),
        onDuty: teachers.filter((item) => item.onDuty).length,
        teachers: teachers.map((teacher) => person(teacher.name, staffRole(teacher.role))).join(''),
        rosterButton: button(t('classrooms.viewRoster'), 'room-roster', 'baby', 'secondary', room.id),
        attendanceButton: button(t('nav.attendance'), 'room-attendance', 'clipboard-check', 'secondary', room.id),
      };
    }),
  });
}
