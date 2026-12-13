import Mustache from 'mustache';
import { t } from '../../i18n.js';
import { formatStamp, logDescription, logTypes, roomName, statusLabel } from '../../model.js';
import type { School } from '../../model.js';
import type { View } from '../../navigation.js';
import { form, input, select, textarea } from '../../components/dialog-form/dialog-form.js';
import { roomFilter } from '../../components/record-controls/record-controls.js';
import { button, datePicker, empty, heading, iconTile, option, roomOptions } from '../../components/ui/ui.js';
import template from './daily-log-tab-view.html?raw';
import fieldsTemplate from './daily-log-fields.html?raw';
import './daily-log-tab-view.css';

const logIcons = { Learning: 'graduation-cap', Meal: 'utensils', Nap: 'moon', Note: 'notebook-pen' };
const logColors = { Learning: 'green', Meal: 'amber', Nap: 'purple', Note: 'blue' };

export function renderDailyLog(school: School, view: View): string {
  const logs = school.logs.filter((log) => log.at.startsWith(view.date) && (!view.room || view.room === log.roomId))
    .sort((left, right) => right.at.localeCompare(left.at));
  return Mustache.render(template, {
    heading: heading(t('nav.dailyLog'), t('dailyLog.subtitle'), button(t('dailyLog.add'), 'add-log', 'plus', 'primary')),
    datePicker: datePicker(view.date),
    roomFilter: roomFilter(school, view.room),
    hasLogs: logs.length > 0,
    empty: logs.length ? '' : empty(t('dailyLog.noEntries'), t('dailyLog.addOrChangeDate'), 'notebook-pen'),
    logs: logs.map((log) => ({
      glyph: iconTile(logIcons[log.type], logColors[log.type]),
      type: statusLabel(log.type),
      classroom: roomName(school, log.roomId),
      description: logDescription(log),
      time: log.at,
      timestamp: formatStamp(log.at),
    })),
  });
}

export function renderLogForm(school: School, view: View): string {
  const fields = Mustache.render(fieldsTemplate, {
    classroom: select('roomId', t('common.classroom'), roomOptions(school, view.room, t('common.chooseClassroom'))),
    type: select('type', t('dailyLog.type'), logTypes.map((type) => option(type, statusLabel(type))).join('')),
    date: input('date', t('dailyLog.activityDate'), view.date, { type: 'date' }),
    description: textarea('description', t('common.details')),
  });
  return form(t('dailyLog.add'), 'log', t('dailyLog.save'), fields);
}
