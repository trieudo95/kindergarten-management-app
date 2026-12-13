import '@fontsource-variable/manrope';
import './styles.css';
import { renderAppShell, renderToast } from './components/app-shell/app-shell.js';
import { renderSearchResults } from './components/workspace-search/workspace-search.js';
import { dialogContent } from './dialogs.js';
import { currentLanguage, setLanguage, t } from './i18n.js';
import type { MessageKey } from './i18n.js';
import {
  attendanceOn, clockTime, dateKey, invoiceDescription, invoiceStatus, loadSchool, logTypes, roomName, saveSchool,
  schoolName, staffRoleId, stamp, statusLabel,
} from './model.js';
import type { Child, LogType, School, Update } from './model.js';
import { navigation } from './navigation.js';
import type { Route, View } from './navigation.js';
import { pages } from './pages/index.js';
import { renderIcons } from './components/ui/ui.js';

const app = document.querySelector<HTMLElement>('#app')!;
const dialog = document.querySelector<HTMLDialogElement>('#dialog')!;
const toast = document.querySelector<HTMLElement>('#toast')!;
const school = loadSchool();
setLanguage(school.language);
let route: Route = 'dashboard';
let view: View;
let toastTimeout: number;
let dialogTrigger: HTMLElement | null = null;
let openPanel: HTMLElement | null = null;
let sidebarOpen = false;

function isDate(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && dateKey(new Date(`${value}T12:00:00`)) === value;
}

function readLocation(): void {
  const [path, query] = location.hash.slice(1).split('?');
  route = navigation.find((item) => item.route === path)?.route ?? 'dashboard';
  const params = new URLSearchParams(query);
  const date = params.get('date') ?? '';
  const room = params.get('room') ?? '';
  view = {
    currency: 'VND',
    date: isDate(date) ? date : dateKey(),
    days: 7,
    query: params.get('q') ?? '',
    room: school.rooms.some((item) => item.id === room) ? room : '',
    status: '',
    thread: params.get('thread') ?? '',
  };
  setSidebar(false);
  closePanel();
  render();
}

function go(next: Route, params?: Record<string, string>): void {
  const query = new URLSearchParams(params).toString();
  const hash = `#${next}${query ? `?${query}` : ''}`;
  if (location.hash === hash) {
    readLocation();
    return;
  }
  location.hash = hash;
}

function render(): void {
  const title = t(navigation.find((item) => item.route === route)!.label);
  document.documentElement.lang = currentLanguage();
  document.title = `${title} · ${schoolName(school)}`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('app.description'));
  app.innerHTML = renderAppShell(school, route, title, sidebarOpen, pages[route](school, view));
  renderIcons(app);
}

function renderMain(preserveSearch = false): void {
  const main = document.querySelector<HTMLElement>('#main-content')!;
  const selection = preserveSearch && document.activeElement instanceof HTMLInputElement
    ? [document.activeElement.selectionStart, document.activeElement.selectionEnd] as const : null;
  if (openPanel && main.contains(openPanel)) closePanel();
  main.innerHTML = pages[route](school, view);
  renderIcons(main);
  if (preserveSearch) {
    const search = main.querySelector<HTMLInputElement>('[data-filter=query]');
    search?.focus({ preventScroll: true });
    if (selection && selection[0] !== null && selection[1] !== null) {
      try {
        search?.setSelectionRange(selection[0], selection[1]);
      } catch {
        // Some browsers do not expose a text selection on search inputs.
      }
    }
  }
}

function setSidebar(open: boolean): void {
  sidebarOpen = open;
  document.body.classList.toggle('sidebar-open', open);
  document.querySelector('.mobile-menu')?.setAttribute('aria-expanded', String(open));
}

function closePanel(): void {
  if (!openPanel) return;
  openPanel.hidden = true;
  document.querySelector(`[aria-controls="${openPanel.id}"]`)?.setAttribute('aria-expanded', 'false');
  openPanel = null;
}

function togglePanel(id: string, trigger: HTMLElement): void {
  const panel = document.getElementById(id);
  const wasOpen = openPanel === panel;
  closePanel();
  if (!panel || wasOpen) return;
  panel.hidden = false;
  trigger.setAttribute('aria-expanded', 'true');
  openPanel = panel;
}

function notify(message: string): void {
  window.clearTimeout(toastTimeout);
  toast.innerHTML = renderToast(message);
  toast.hidden = false;
  renderIcons(toast);
  toastTimeout = window.setTimeout(() => { toast.hidden = true; }, 3800);
}

function commit(message?: string): void {
  const saved = saveSchool(school);
  if (!saved) {
    notify(t('storage.temporary'));
  } else if (message) {
    notify(message);
  }
  closePanel();
  render();
}

function recordUpdate(
  titleKey: MessageKey,
  description: string,
  glyph: string,
  color: string,
  details: Pick<Update, 'titleParams' | 'roomId' | 'logType'> = {},
): void {
  const title = t(titleKey, details.titleParams, 'en');
  school.updates.unshift({ title, titleKey, description, at: stamp(), icon: glyph, color, ...details });
  school.updates = school.updates.slice(0, 50);
}

function showDialog(action: string, id: string, trigger: HTMLElement): boolean {
  const markup = dialogContent(action, id, school, view);
  if (!markup) return false;
  dialogTrigger = trigger;
  closePanel();
  dialog.innerHTML = markup;
  dialog.setAttribute('aria-labelledby', 'dialog-title');
  renderIcons(dialog);
  dialog.showModal();
  dialog.querySelector<HTMLElement>('input, select, textarea')?.focus();
  if (action === 'search') searchWorkspace('');
  return true;
}

function searchWorkspace(query: string): void {
  const results = dialog.querySelector<HTMLElement>('#search-results');
  if (!results) return;
  results.innerHTML = renderSearchResults(school, query);
  renderIcons(results);
}

function downloadCsv(filename: string, rows: (string | number)[][]): void {
  const csv = rows.map((row) => row.map((cell) => {
    const value = String(cell);
    const text = /^\s*[=+@-]|^[\t\r\n]/.test(value) ? `'${value}` : value;
    return `"${text.replaceAll('"', '""')}"`;
  }).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8;' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  notify(t('common.csvExported'));
}

function exportAttendance(): void {
  downloadCsv(`attendance-${view.date}.csv`, [
    [t('common.date'), t('common.child'), t('common.classroom'), t('attendance.checkInTime'), t('attendance.checkOutTime')],
    ...attendanceOn(school, view.date).map((entry) => [
      entry.date, school.children.find((child) => child.id === entry.childId)?.name ?? '', roomName(school, entry.roomId), entry.inTime, entry.outTime ?? '',
    ]),
  ]);
}

function exportBilling(): void {
  downloadCsv('tuition-invoices.csv', [
    [t('billing.invoice'), t('common.child'), t('common.description'), t('billing.amount'), t('billing.currency'), t('billing.dueDate'), t('common.status'), t('billing.paidDate')],
    ...school.invoices.map((invoice) => [
      invoice.id, school.children.find((child) => child.id === invoice.childId)?.name ?? '', invoiceDescription(invoice),
      invoice.amount, invoice.currency, invoice.due, statusLabel(invoiceStatus(invoice)), invoice.paid ?? '',
    ]),
  ]);
}

function selectThread(id: string): void {
  const thread = school.threads.find((item) => item.id === id);
  if (!thread) return;
  view.thread = id;
  if (thread.unread) {
    thread.unread = false;
    commit();
  } else {
    renderMain();
  }
}

document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const trigger = event.target.closest<HTMLElement>('[data-action]');
  if (openPanel && !openPanel.contains(event.target) && trigger?.dataset.action !== 'toggle-panel') closePanel();
  const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
  if (link?.hash === '#main-content') {
    event.preventDefault();
    document.querySelector<HTMLElement>('#main-content')?.focus();
    return;
  }
  if (link?.hash === '#attendance' && route === 'dashboard' && view.date !== dateKey()) {
    event.preventDefault();
    go('attendance', { date: view.date });
    return;
  }
  if (link?.hash === location.hash && sidebarOpen) setSidebar(false);
  if (!trigger) return;
  const action = trigger.dataset.action ?? '';
  const id = trigger.dataset.id ?? '';
  if (showDialog(action, id, trigger)) return;
  switch (action) {
    case 'close-dialog': dialog.close(); break;
    case 'toggle-sidebar':
      setSidebar(!sidebarOpen);
      document.querySelector<HTMLElement>(sidebarOpen ? '.sidebar-close' : '.mobile-menu')?.focus();
      break;
    case 'toggle-panel': togglePanel(id, trigger); break;
    case 'chart-date':
      view.date = id;
      renderMain();
      break;
    case 'room-roster': go('children', { room: id }); break;
    case 'room-attendance': go('attendance', { room: id, date: route === 'classrooms' ? dateKey() : view.date }); break;
    case 'pay-invoice': {
      const invoice = school.invoices.find((bill) => bill.id === id);
      if (!invoice || invoice.paid) break;
      invoice.paid = dateKey();
      recordUpdate('activity.paymentRecorded', invoice.id, 'circle-dollar-sign', 'amber');
      commit(t('billing.markedPaid', { id: invoice.id }));
      break;
    }
    case 'open-thread': selectThread(id); break;
    case 'calendar-prev':
    case 'calendar-next': {
      const date = new Date(`${view.date.slice(0, 7)}-01T12:00:00`);
      date.setMonth(date.getMonth() + (action === 'calendar-next' ? 1 : -1));
      view.date = dateKey(date);
      renderMain();
      break;
    }
    case 'calendar-today':
      view.date = dateKey();
      renderMain();
      break;
    case 'search-page':
      dialog.close();
      go(id as Route);
      break;
    case 'search-child': {
      const child = school.children.find((entry) => entry.id === id);
      if (!child) break;
      dialog.close();
      go('children', { q: child.name });
      break;
    }
    case 'export-attendance': exportAttendance(); break;
    case 'export-billing': exportBilling(); break;
  }
});

document.addEventListener('input', (event) => {
  const field = event.target;
  if (!(field instanceof HTMLInputElement)) return;
  if (field.id === 'global-query') searchWorkspace(field.value);
  if (field.dataset.filter === 'query') {
    view.query = field.value;
    renderMain(true);
  }
});

document.addEventListener('change', (event) => {
  const field = event.target;
  if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement)) return;
  const value = field.value;
  switch (field.dataset.filter) {
    case 'currency': view.currency = value === 'USD' ? 'USD' : 'VND'; break;
    case 'status': view.status = value; break;
    case 'room': view.room = value; break;
    case 'date':
      if (!isDate(value)) return;
      view.date = value;
      break;
    case 'days': view.days = Number(value); break;
    default: return;
  }
  renderMain();
});

function validateForm(form: HTMLFormElement): boolean {
  const error = form.querySelector<HTMLElement>('.form-error');
  if (error) error.hidden = true;
  const fields = form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea');
  for (const field of fields) {
    if (field.validity.valid && (!field.required || field.value.trim())) continue;
    let message = t('validation.invalid');
    if (field.required && !field.value.trim() && !field.validity.badInput) {
      message = t('validation.required');
    } else if (field instanceof HTMLInputElement) {
      if (field.type === 'email' && field.validity.typeMismatch) message = t('validation.email');
      if (field.validity.rangeUnderflow || field.validity.rangeOverflow) {
        message = t('validation.range', { min: Number(field.min), max: Number(field.max) });
      }
    }
    if (error) {
      error.textContent = message;
      error.hidden = false;
    }
    field.focus();
    return false;
  }
  return true;
}

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement) || !form.dataset.form) return;
  event.preventDefault();
  if (!validateForm(form)) return;
  const data = new FormData(form);
  const value = (name: string) => String(data.get(name) ?? '').trim();
  const id = form.dataset.id;
  let message: string;

  switch (form.dataset.form) {
    case 'child': {
      const child: Child = {
        id: id || crypto.randomUUID(), name: value('name'), age: Number(value('age')), roomId: value('roomId'),
        guardian: value('guardian'), email: value('email'), status: value('status') === 'Waitlist' ? 'Waitlist' : 'Enrolled',
      };
      const existing = school.children.find((entry) => entry.id === id);
      if (existing) Object.assign(existing, child);
      else school.children.unshift(child);
      message = t(existing ? 'children.updated' : 'children.added');
      recordUpdate(existing ? 'activity.childEdited' : 'activity.childAdded', child.name, 'baby', 'green');
      break;
    }
    case 'staff': {
      const member: School['staff'][number] = {
        id: id || crypto.randomUUID(), name: value('name'), role: staffRoleId(value('role')), roomId: value('roomId'),
        shift: value('shift'), onDuty: value('onDuty') === 'on',
      };
      const existing = school.staff.find((entry) => entry.id === id);
      if (existing) Object.assign(existing, member);
      else school.staff.unshift(member);
      message = t(existing ? 'staff.updated' : 'staff.added');
      break;
    }
    case 'invoice': {
      const number = Math.max(1000, ...school.invoices.filter(invoice => /^HP-\d+$/.test(invoice.id))
        .map(invoice => Number(invoice.id.slice(3)))) + 1;
      const invoiceId = `HP-${number}`;
      school.invoices.unshift({
        id: invoiceId, childId: value('childId'), description: value('description'), currency: 'VND',
        descriptionKey: value('description') === t('demo.monthlyTuition') ? 'demo.monthlyTuition' : undefined,
        amount: Number(value('amount')), due: value('due'),
      });
      view.currency = 'VND';
      recordUpdate('activity.invoiceCreated', invoiceId, 'circle-dollar-sign', 'amber');
      message = t('billing.created');
      break;
    }
    case 'message': {
      const thread = {
        id: crypto.randomUUID(), subject: value('subject'), contact: value('contact'), unread: false,
        messages: [{ sender: school.director, body: value('body'), at: stamp(), outgoing: true }],
      };
      school.threads.unshift(thread);
      dialog.close();
      commit(t('messages.sent'));
      go('messages', { thread: thread.id });
      return;
    }
    case 'reply': {
      const thread = school.threads.find((item) => item.id === id);
      if (!thread) return;
      thread.messages.push({ sender: school.director, body: value('body'), at: stamp(), outgoing: true });
      message = t('messages.replySent');
      break;
    }
    case 'event':
      school.events.push({
        id: crypto.randomUUID(), title: value('title'), date: value('date'), time: value('time'),
        roomId: value('roomId'), description: value('description'),
      });
      if (route === 'calendar') view.date = value('date');
      message = t('calendar.added');
      break;
    case 'log': {
      const type = value('type') as LogType;
      const roomId = value('roomId');
      if (!logTypes.includes(type)) return;
      school.logs.unshift({ id: crypto.randomUUID(), type, roomId, description: value('description'), at: `${value('date')}T${clockTime()}` });
      if (route === 'daily-log') view.date = value('date');
      recordUpdate('activity.logAdded', '', 'notebook-pen', 'pink', { roomId, logType: type });
      message = t('dailyLog.saved');
      break;
    }
    case 'settings':
      if (value('name') !== schoolName(school)) school.name = value('name');
      school.director = value('director');
      setLanguage(value('language'));
      school.language = currentLanguage();
      setSidebar(false);
      message = t('settings.saved');
      break;
    default: return;
  }
  if (dialog.open) dialog.close();
  commit(message);
});

dialog.addEventListener('close', () => {
  if (dialogTrigger?.isConnected) {
    if (dialogTrigger.closest('[hidden]')) {
      const panel = dialogTrigger.closest('[hidden]');
      document.querySelector<HTMLElement>(`[aria-controls="${panel?.id}"]`)?.focus();
    } else {
      dialogTrigger.focus();
    }
  }
  dialogTrigger = null;
});

document.addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && !dialog.open) {
    event.preventDefault();
    const trigger = document.querySelector<HTMLElement>('.top-search')!;
    showDialog('search', '', trigger);
  }
  if (event.key !== 'Escape') return;
  if (openPanel) {
    const trigger = document.querySelector<HTMLElement>(`[aria-controls="${openPanel.id}"]`);
    closePanel();
    trigger?.focus();
  } else if (sidebarOpen && !dialog.open) {
    setSidebar(false);
    document.querySelector<HTMLElement>('.mobile-menu')?.focus();
  }
});

window.addEventListener('hashchange', () => {
  readLocation();
  window.scrollTo(0, 0);
  document.querySelector<HTMLElement>('#main-content')?.focus({ preventScroll: true });
});

readLocation();
