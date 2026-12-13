import Mustache from 'mustache';
import { t } from '../../i18n.js';
import { formatShift, roleKeys, roomName, staffRole } from '../../model.js';
import type { School } from '../../model.js';
import type { View } from '../../navigation.js';
import { form, input, select } from '../../components/dialog-form/dialog-form.js';
import { roomFilter } from '../../components/record-controls/record-controls.js';
import { button, filterSearch, heading, matches, option, person, roomOptions, status, table } from '../../components/ui/ui.js';
import template from './staff-tab-view.html?raw';
import rowTemplate from './staff-row.html?raw';
import fieldsTemplate from './staff-fields.html?raw';
import './staff-tab-view.css';

export function renderStaff(school: School, view: View): string {
  const people = school.staff.filter((member) => (!view.room || member.roomId === view.room)
    && matches(view.query, member.name, staffRole(member.role)));
  const rows = people.map((member) => Mustache.render(rowTemplate, {
    person: person(member.name),
    role: staffRole(member.role),
    classroom: roomName(school, member.roomId, t('staff.floating')),
    shift: formatShift(member.shift),
    status: member.onDuty ? status(t('staff.onDuty'), 'green') : status(t('staff.offDuty')),
    edit: button(t('common.edit'), 'edit-staff', '', 'small secondary', member.id),
  }));
  return Mustache.render(template, {
    heading: heading(t('nav.staff'), t('staff.subtitle'), button(t('staff.add'), 'add-staff', 'plus', 'primary')),
    search: filterSearch(view.query, t('staff.search')),
    roomFilter: roomFilter(school, view.room),
    table: table([t('staff.member'), t('staff.role'), t('common.classroom'), t('staff.shift'), t('common.status'), ''], rows, t('staff.directory')),
  });
}

export function renderStaffForm(school: School, _view: View, id: string): string {
  const member = school.staff.find((item) => item.id === id);
  const duty = member?.onDuty ? 'on' : 'off';
  const fields = Mustache.render(fieldsTemplate, {
    name: input('name', t('common.fullName'), member?.name),
    role: input('role', t('staff.role'), member ? staffRole(member.role) : '', { list: 'staff-roles' }),
    roles: roleKeys.map((key) => ({ label: t(key) })),
    classroom: select('roomId', t('common.classroom'), roomOptions(school, member?.roomId, t('staff.floating')), false),
    shift: input('shift', t('staff.shift'), member ? formatShift(member.shift) : '', { placeholder: t('staff.shiftExample') }),
    duty: select('onDuty', t('staff.dutyStatus'), option('on', t('staff.onDuty'), duty) + option('off', t('staff.offDuty'), duty)),
  });
  return form(t(member ? 'staff.edit' : 'staff.add'), 'staff', t(member ? 'common.saveChanges' : 'staff.add'), fields, id);
}
