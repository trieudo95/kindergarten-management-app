import { renderSchoolSettings } from './components/school-settings/school-settings.js';
import { renderWorkspaceSearch } from './components/workspace-search/workspace-search.js';
import type { School } from './model.js';
import type { View } from './navigation.js';
import { renderInvoiceForm } from './pages/billing-tab-component/billing-tab-view.js';
import { renderEventDetail, renderEventForm } from './pages/calendar-tab-component/calendar-tab-view.js';
import { renderChildForm } from './pages/children-tab-component/children-tab-view.js';
import { renderLogForm } from './pages/daily-log-tab-component/daily-log-tab-view.js';
import { renderMessageForm } from './pages/messages-tab-component/messages-tab-view.js';
import { renderStaffForm } from './pages/staff-tab-component/staff-tab-view.js';

type DialogRenderer = (school: School, view: View, id: string) => string;

const dialogs: ReadonlyMap<string, DialogRenderer> = new Map([
  ['add-child', renderChildForm],
  ['edit-child', renderChildForm],
  ['add-staff', renderStaffForm],
  ['edit-staff', renderStaffForm],
  ['add-invoice', renderInvoiceForm],
  ['add-message', renderMessageForm],
  ['add-event', renderEventForm],
  ['event-detail', renderEventDetail],
  ['add-log', renderLogForm],
  ['settings', renderSchoolSettings],
  ['search', renderWorkspaceSearch],
]);

export function dialogContent(action: string, id: string, school: School, view: View): string {
  return dialogs.get(action)?.(school, view, id) ?? '';
}
