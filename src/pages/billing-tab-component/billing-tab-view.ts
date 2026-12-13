import Mustache from 'mustache';
import { formatMoney, t } from '../../i18n.js';
import { dateKey, formatDate, invoiceDescription, invoiceStatus, moveDate, statusLabel } from '../../model.js';
import type { School } from '../../model.js';
import type { View } from '../../navigation.js';
import { form, input, select } from '../../components/dialog-form/dialog-form.js';
import { dateShort, statusFilter, summary } from '../../components/record-controls/record-controls.js';
import { button, filterSearch, filterSelect, heading, matches, option, status, table } from '../../components/ui/ui.js';
import template from './billing-tab-view.html?raw';
import rowTemplate from './invoice-row.html?raw';
import fieldsTemplate from './invoice-fields.html?raw';
import './billing-tab-view.css';

export function renderBilling(school: School, view: View): string {
  const ledger = school.invoices.filter(bill => bill.currency === view.currency);
  const bills = ledger.filter((invoice) => !view.status || invoiceStatus(invoice) === view.status);
  const balance = ledger.filter((bill) => !bill.paid).reduce((sum, bill) => sum + bill.amount, 0);
  const paid = ledger.filter((bill) => bill.paid).reduce((sum, bill) => sum + bill.amount, 0);
  const overdue = ledger.filter((bill) => invoiceStatus(bill) === 'Overdue').length;
  const rows = bills.flatMap((bill) => {
    const child = school.children.find((entry) => entry.id === bill.childId);
    const description = invoiceDescription(bill);
    if (!matches(view.query, bill.id, description, child?.name ?? '')) return [];
    const label = invoiceStatus(bill);
    return [Mustache.render(rowTemplate, {
      id: bill.id,
      description,
      child: child?.name ?? t('common.unknownChild'),
      due: formatDate(bill.due, dateShort),
      amount: formatMoney(bill.amount, bill.currency),
      status: status(statusLabel(label), label === 'Paid' ? 'green' : label === 'Overdue' ? 'pink' : 'amber'),
      paid: bill.paid ? t('billing.paidOn', { date: formatDate(bill.paid, dateShort) }) : '',
      markPaid: bill.paid ? '' : button(t('billing.markPaid'), 'pay-invoice', '', 'small secondary', bill.id),
    })];
  });
  return Mustache.render(template, {
    heading: heading(t('nav.billing'), t('billing.subtitle'), button(t('billing.create'), 'add-invoice', 'plus', 'primary')),
    balance: summary(t('billing.outstanding'), formatMoney(balance, view.currency), 'circle-dollar-sign', 'amber'),
    paid: summary(t('billing.recordedPayments'), formatMoney(paid, view.currency), 'check', 'green'),
    overdue: summary(t('billing.overdueInvoices'), overdue, 'clock-3', 'pink'),
    search: filterSearch(view.query, t('billing.search')),
    statusFilter: statusFilter(view.status, ['Open', 'Overdue', 'Paid']),
    currencyFilter: school.invoices.some(bill => bill.currency === 'USD')
      ? filterSelect('currency', t('billing.currency'), option('VND', t('billing.vnd'), view.currency)
        + option('USD', t('billing.legacyUsd'), view.currency)) : '',
    table: table([t('billing.invoice'), t('common.child'), t('billing.dueDate'), t('billing.amount'), t('common.status'), ''], rows, t('billing.tuitionInvoices')),
  });
}

export function renderInvoiceForm(school: School): string {
  const fields = Mustache.render(fieldsTemplate, {
    child: select('childId', t('common.child'), option('', t('children.choose')) + school.children.map((child) => option(child.id, child.name)).join('')),
    description: input('description', t('common.description'), t('demo.monthlyTuition')),
    amount: input('amount', t('billing.amountVnd'), '', { type: 'number', min: '1', max: '999999999999', step: '1' }),
    due: input('due', t('billing.dueDate'), moveDate(dateKey(), 7), { type: 'date' }),
  });
  return form(t('billing.create'), 'invoice', t('billing.create'), fields);
}
