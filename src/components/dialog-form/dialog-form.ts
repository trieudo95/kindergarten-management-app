import Mustache from 'mustache';
import { t } from '../../i18n.js';
import { button, icon } from '../ui/ui.js';
import formTemplate from './dialog-form.html?raw';
import headingTemplate from './dialog-heading.html?raw';
import inputTemplate from './input-field.html?raw';
import selectTemplate from './select-field.html?raw';
import textareaTemplate from './textarea-field.html?raw';
import './dialog-form.css';

type InputOptions = {
  type?: 'email' | 'number' | 'date' | 'time';
  maxLength?: number;
  min?: string;
  max?: string;
  step?: string;
  list?: string;
  placeholder?: string;
};

export function input(name: string, label: string, value = '', options: InputOptions = {}): string {
  const maxLength = options.maxLength ?? (options.type ? undefined : 100);
  return Mustache.render(inputTemplate, { name, label, value, ...options, maxLength });
}

export function select(name: string, label: string, options: string, required = true): string {
  return Mustache.render(selectTemplate, { name, label, options, required, chevron: icon('chevron-down') });
}

export function textarea(name: string, label: string, required = true): string {
  return Mustache.render(textareaTemplate, { name, label, required });
}

export function dialogHeading(title: string): string {
  return Mustache.render(headingTemplate, { title, closeLabel: t('common.closeDialog'), closeIcon: icon('x') });
}

export function form(title: string, action: string, label: string, fields: string, id = ''): string {
  return Mustache.render(formTemplate, {
    heading: dialogHeading(title),
    action, label, fields, id,
    cancel: button(t('common.cancel'), 'close-dialog'),
  });
}
