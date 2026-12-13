import Mustache from 'mustache';
import { t } from '../../i18n.js';
import { attendanceOn, formatDate } from '../../model.js';
import type { School } from '../../model.js';
import type { View } from '../../navigation.js';
import { renderClassroomAttendance } from '../../components/classroom-attendance/classroom-attendance.js';
import { dateLong } from '../../components/record-controls/record-controls.js';
import { button, datePicker, heading } from '../../components/ui/ui.js';
import template from './reports-tab-view.html?raw';
import './reports-tab-view.css';

export function renderReports(school: School, view: View): string {
  const records = attendanceOn(school, view.date);
  return Mustache.render(template, {
    heading: heading(t('nav.reports'), t('reports.subtitle'), datePicker(view.date)),
    exports: [
      {
        title: t('reports.attendanceCsv'),
        subtitle: formatDate(view.date, dateLong),
        details: t('reports.attendanceDetail', { count: records.length }),
        download: button(t('common.downloadCsv'), 'export-attendance', 'arrow-down-to-line', 'secondary'),
      },
      {
        title: t('reports.billingCsv'),
        subtitle: t('reports.allInvoices'),
        details: t('reports.billingDetail', { count: school.invoices.length }),
        download: button(t('common.downloadCsv'), 'export-billing', 'arrow-down-to-line', 'secondary'),
      },
    ],
    classroomTitle: t('reports.byClassroom'),
    classroomSubtitle: t('reports.arrivalsForDate'),
    classroomAttendance: renderClassroomAttendance(school, view.date),
  });
}
