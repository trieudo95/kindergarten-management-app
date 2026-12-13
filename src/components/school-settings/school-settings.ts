import Mustache from 'mustache';
import { currentLanguage, languages, t } from '../../i18n.js';
import { schoolName } from '../../model.js';
import type { School } from '../../model.js';
import { form, input, select } from '../dialog-form/dialog-form.js';
import { option } from '../ui/ui.js';
import template from './school-settings.html?raw';

export function renderSchoolSettings(school: School): string {
  const fields = Mustache.render(template, {
    language: select('language', t('settings.language'), Object.entries(languages).map(([value, label]) => option(value, label, currentLanguage())).join('')),
    schoolName: input('name', t('settings.schoolName'), schoolName(school)),
    director: input('director', t('settings.directorName'), school.director),
  });
  return form(t('nav.settings'), 'settings', t('settings.save'), fields);
}
