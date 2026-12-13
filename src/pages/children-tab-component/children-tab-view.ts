import Mustache from 'mustache';
import { formatNumber, t } from '../../i18n.js';
import { roomName, statusLabel } from '../../model.js';
import type { School } from '../../model.js';
import type { View } from '../../navigation.js';
import { form, input, select } from '../../components/dialog-form/dialog-form.js';
import { roomFilter, statusFilter } from '../../components/record-controls/record-controls.js';
import { button, filterSearch, heading, matches, option, person, roomOptions, status, table } from '../../components/ui/ui.js';
import template from './children-tab-view.html?raw';
import rowTemplate from './child-row.html?raw';
import fieldsTemplate from './child-fields.html?raw';
import './children-tab-view.css';

export function renderChildren(school: School, view: View): string {
  const children = school.children.filter((child) => (!view.room || view.room === child.roomId)
    && (!view.status || view.status === child.status) && matches(view.query, child.name, child.guardian));
  const rows = children.map((child) => Mustache.render(rowTemplate, {
    person: person(child.name),
    classroom: roomName(school, child.roomId),
    age: formatNumber(child.age),
    guardian: child.guardian,
    email: child.email,
    status: status(statusLabel(child.status), child.status === 'Enrolled' ? 'green' : 'amber'),
    edit: button(t('common.edit'), 'edit-child', '', 'small secondary', child.id),
  }));
  return Mustache.render(template, {
    heading: heading(t('nav.children'), t('children.subtitle'), button(t('children.add'), 'add-child', 'plus', 'primary')),
    search: filterSearch(view.query, t('children.searchFamily')),
    roomFilter: roomFilter(school, view.room),
    statusFilter: statusFilter(view.status, ['Enrolled', 'Waitlist']),
    table: table([t('common.child'), t('common.classroom'), t('children.age'), t('children.guardian'), t('common.status'), ''], rows, t('children.roster')),
    count: t('children.count', { count: children.length, total: school.children.length }),
  });
}

export function renderChildForm(school: School, view: View, id: string): string {
  const child = school.children.find((item) => item.id === id);
  const fields = Mustache.render(fieldsTemplate, {
    name: input('name', t('children.fullName'), child?.name),
    age: input('age', t('children.ageYears'), child ? String(child.age) : '', { type: 'number', min: '0', max: '6' }),
    classroom: select('roomId', t('common.classroom'), roomOptions(school, child?.roomId ?? view.room, t('common.chooseClassroom'))),
    status: select('status', t('children.enrollmentStatus'), (['Enrolled', 'Waitlist'] as const).map((value) => option(value, statusLabel(value), child?.status)).join('')),
    guardian: input('guardian', t('children.guardianName'), child?.guardian),
    email: input('email', t('children.guardianEmail'), child?.email, { type: 'email', maxLength: 150 }),
  });
  return form(t(child ? 'children.edit' : 'children.add'), 'child', t(child ? 'common.saveChanges' : 'children.add'), fields, id);
}
