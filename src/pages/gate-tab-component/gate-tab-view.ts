import Mustache from 'mustache';
import { t, locale } from '../../i18n.js';
import { gateLabels } from './gate-labels.js';
import { heading, person, renderIcons, status } from '../../components/ui/ui.js';
import { summary } from '../../components/record-controls/record-controls.js';
import template from './gate-tab-view.html?raw';
import dialogTemplate from './gate-dialog.html?raw';
import './gate-tab-view.css';

type Grant = { id: string; name: string; starts: string; ends: string; revoked: string | null };
type Row = { id: string; name: string; room: string; visit: string | null; arrived: string | null; departed: string | null;
  grants: Grant[]; releasedBy: string | null; recipient: string | null; basis: string | null };
type Roster = { actor: { id: string; role: string; name: string }; day: string; children: Row[];
  exceptions: { at: string; actor: string; child: string | null; reason: string }[] };
type Outcome = { code: string; requestId?: string };
type GateKey = keyof typeof gateLabels;
const label = (code: string) => {
  const key = `gate.${code}` as GateKey;
  return t(Object.hasOwn(gateLabels, key) ? key : 'gate.unavailable');
};
const time = (iso: string) => new Intl.DateTimeFormat(locale(), {
  timeZone: 'Asia/Ho_Chi_Minh', dateStyle: 'short', timeStyle: 'medium',
}).format(new Date(iso));
const tokenKey = 'pilot-gate-session';
const pendingKey = (id: string) => 'pilot-gate-request-' + id;
const requestId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2,'0')).join('');

class GateRegister extends HTMLElement {
  private roster?: Roster;
  private notice = '';
  private busy = false;
  private polling?: number;
  private pending = '';
  private actorId = '';
  private token = '';
  private readVersion = 0;

  connectedCallback() {
    this.token = sessionStorage.getItem(tokenKey) ?? '';
    this.addEventListener('click', this.onClick);
    this.addEventListener('submit', this.onSubmit);
    this.draw();
    if (this.token) void this.refresh();
    this.polling = window.setInterval(() => {
      if (this.token && !this.busy && !document.hidden && !this.querySelector('dialog[open]')) void this.refresh(true);
    }, 5000);
  }
  disconnectedCallback() {
    clearInterval(this.polling);
    this.removeEventListener('click', this.onClick);
    this.removeEventListener('submit', this.onSubmit);
  }
  private async api(path: string, body?: unknown) {
    const response = await fetch('/api/gate/' + path, {
      method: body === undefined ? 'GET' : 'POST',
      headers: { Authorization: 'Bearer ' + this.token, ...(body === undefined ? {} : { 'Content-Type': 'application/json' }) },
      body: body === undefined ? undefined : JSON.stringify(body), cache: 'no-store', signal: AbortSignal.timeout(12000),
    });
    const data = await response.json();
    if (response.status === 401 && data.code === 'sessionExpired') {
      sessionStorage.removeItem(tokenKey);
      this.token = '';
      this.roster = undefined;
      this.pending = '';
    }
    return { response, data };
  }
  private async refresh(quiet = false) {
    const version = ++this.readVersion;
    try {
      const { response, data } = await this.api('roster');
      if (!this.isConnected || version !== this.readVersion) return;
      if (!response.ok) { this.notice = label(data.code); this.roster = undefined; }
      else {
        if (quiet && this.roster && JSON.stringify(this.roster) === JSON.stringify(data) && this.notice !== label('unavailable')) return;
        this.setRoster(data);
        if (this.notice === label('unavailable')) this.notice = '';
      }
    } catch {
      if (version !== this.readVersion) return;
      this.notice = label('unavailable');
      this.roster = undefined;
    }
    if (!quiet || !this.querySelector('dialog[open]')) this.draw();
  }
  private setRoster(data: Roster) {
    this.roster = data;
    this.actorId = data.actor.id;
    this.pending = sessionStorage.getItem(pendingKey(data.actor.id)) ?? '';
  }
  private draw() {
    const r = this.roster;
    const present = r?.children.filter(c => c.visit && !c.departed).length ?? 0;
    const left = r?.children.filter(c => c.departed).length ?? 0;
    this.innerHTML = Mustache.render(template, {
      heading: heading(t('gate.title'), t('gate.subtitle')), notice: this.notice,
      loading: this.token && !r && { message: this.notice ? '' : t('gate.loading'), refresh: t('gate.reload'), logout: t('gate.logout') },
      lookup: t('gate.lookup'), requestLabel: t('gate.request'),
      login: !this.token && { code: t('gate.code'), hint: t('gate.codeHint'), submit: t('gate.signIn') },
      pending: this.pending && { id: this.pending, pendingLabel: t('gate.pending'), requestLabel: t('gate.request'), lookup: t('gate.lookup') },
      roster: r && { ...r, present: summary(t('attendance.currentlyPresent'), present, 'clipboard-check','green'),
        departed: summary(t('attendance.checkedOut'), left,'clock-3','blue'),
        waiting: summary(t('attendance.notCheckedIn'), r.children.length - present - left,'baby','amber'),
        refresh: t('gate.reload'), logout: t('gate.logout'), childLabel: t('common.child'), stateLabel: t('common.status'),
        evidence: t('gate.evidence'), actionLabel: t('common.actions'),
        children: r.children.map(c => {
          const actions = [];
          if (!this.pending && !c.departed) actions.push({ id: c.id, kind: 'primary', action: c.visit ? 'release' : 'arrive',
            label: t(c.visit ? 'attendance.checkOut' : 'attendance.checkIn') });
          if (!this.pending && r.actor.role === 'office') actions.push({ id: c.id, kind: 'secondary', action: 'grant', label: t('gate.grants') });
          return { ...c, person: person(c.name, c.room), actions, arrival: c.arrived ? time(c.arrived) : '',
            status: status(t(c.departed ? 'attendance.checkedOut' : c.visit ? 'attendance.checkedIn' : 'attendance.notCheckedIn'), c.departed ? 'blue' : c.visit ? 'green' : 'neutral'),
            time: c.departed ? time(c.departed) : '', basisText: c.basis && label(c.basis) };
        }),
        hasExceptions: r.exceptions.length > 0, exceptionsLabel: t('gate.exceptions'),
        exceptions: r.exceptions.map(e => ({ ...e, time: time(e.at), message: label(e.reason) })),
      },
    });
    renderIcons(this);
  }
  private open(action: string, child: Row, grantId?: string) {
    ++this.readVersion;
    const r = this.roster!;
    const choices = child.grants.filter(g => !g.revoked && g.starts <= r.day && g.ends >= r.day);
    const recipient = child.grants.find(g => g.id === grantId);
    const dialog = this.querySelector('dialog')!;
    dialog.innerHTML = Mustache.render(dialogTemplate, {
      title: child.name + ' · ' + t(action === 'release' ? 'attendance.checkOut' : action === 'arrive' ? 'attendance.checkIn' : 'gate.grants'),
      action, childId: child.id, visit: child.visit, grantId, close: t('common.closeDialog'), day: r.day,
      release: action === 'release', grant: action === 'grant', recipient: t('gate.recipient'),
      choices, hasGrants: choices.length > 0, choose: t('gate.choose'), chooseBasis: t('gate.chooseBasis'), basis: t('gate.basis'),
      roster: t('gate.roster'), delegation: t('gate.delegation'), noGrants: t('gate.noGrants'), refuse: t('gate.refuse'),
      grants: action === 'grant' ? child.grants.map(g => ({ ...g, revokedLabel: g.revoked ? t('gate.revoked') : '' })) : [],
      revoke: t('gate.revoke'), verifyGrant: t('gate.verifyGrant'), validFrom: t('gate.validFrom'), validTo: t('gate.validTo'),
      confirmation: action === 'revoke' && recipient ? t('gate.confirmRevoke',{name:recipient.name}) : '',
      submit: action === 'release' ? (choices.length && t('gate.confirm')) : t(action === 'arrive' ? 'attendance.checkIn' : action === 'grant' ? 'gate.grant' : 'gate.revoke'),
    });
    dialog.setAttribute('aria-labelledby','gate-dialog-title');
    if (!dialog.open) dialog.showModal();
  }
  private onClick = (event: Event) => {
    const target = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-gate]') : null;
    if (!target || this.busy) return;
    const { gate, child, grant } = target.dataset;
    if (gate === 'close') { this.querySelector('dialog')?.close(); return; }
    if (gate === 'refresh') { void this.refresh(); return; }
    if (gate === 'lookup' || gate === 'logout') { void this.accountAction(gate); return; }
    const row = this.roster?.children.find(c => c.id === child);
    if (row && gate && !this.pending) this.open(gate === 'review-revoke' ? 'revoke' : gate, row, grant);
  };
  private async accountAction(action: 'lookup' | 'logout', id = this.pending) {
    this.busy = true;
    ++this.readVersion;
    try {
      if (action === 'logout') {
        await this.api('logout', {});
        sessionStorage.removeItem(tokenKey);
        this.token = ''; this.pending = ''; this.roster = undefined; this.notice = '';
      } else {
        const { response, data } = await this.api('requests/' + encodeURIComponent(id));
        if (data.requestId || response.status === 404) this.finish(data);
        else this.notice = label(data.code);
        if (this.token) await this.refresh();
      }
    } catch { this.notice = label('unavailable'); }
    finally { this.busy = false; this.draw(); }
  }
  private finish(data: Outcome) {
    if (this.actorId) sessionStorage.removeItem(pendingKey(this.actorId));
    this.pending = '';
    this.notice = label(data.code) + (data.requestId ? ' · ' + data.requestId : '');
  }
  private onSubmit = async (event: Event) => {
    if (!(event.target instanceof HTMLFormElement)) return;
    event.preventDefault();
    const form = event.target;
    if (this.busy) return;
    if (form.dataset.gateForm === 'lookup') {
      await this.accountAction('lookup', String(new FormData(form).get('requestId')).trim());
      return;
    }
    this.busy = true;
    ++this.readVersion;
    const fields = Object.fromEntries(new FormData(form));
    try {
      let action = form.dataset.gateForm;
      if (action === 'login') {
        const { response, data } = await this.api('session', fields);
        if (!response.ok) this.notice = label(data.code);
        else {
          this.token = data.token;
          sessionStorage.setItem(tokenKey, this.token);
          this.notice = '';
          this.setRoster(data.roster);
        }
      } else if (this.roster && !this.pending) {
        if (event instanceof SubmitEvent && event.submitter instanceof HTMLButtonElement && event.submitter.value === 'refuse') action = 'refuse';
        const id = requestId();
        sessionStorage.setItem(pendingKey(this.roster.actor.id), id);
        this.pending = id;
        const { data } = await this.api('commands', {
          ...fields, requestId: id, action, childId: form.dataset.child, visitId: form.dataset.visit || '',
          recipientId: form.dataset.grant || fields.recipientId || '',
        });
        if (data.requestId === id) this.finish(data);
        else this.notice = label(data.code);
        if (this.token) await this.refresh();
      }
    } catch { this.notice = this.pending ? label('pending') : label('unavailable'); }
    finally { this.busy = false; this.draw(); }
  };
}

customElements.define('school-gate-register', GateRegister);
export const renderGate = () => '<school-gate-register></school-gate-register>';
