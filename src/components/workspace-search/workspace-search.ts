import Mustache from 'mustache';
import { t } from '../../i18n.js';
import { roomName } from '../../model.js';
import type { School } from '../../model.js';
import { navigation } from '../../navigation.js';
import { dialogHeading } from '../dialog-form/dialog-form.js';
import { avatar, empty, icon, iconTile, matches } from '../ui/ui.js';
import template from './workspace-search.html?raw';
import resultsTemplate from './search-results.html?raw';
import './workspace-search.css';

export function renderWorkspaceSearch(): string {
  const label = t('search.pagesOrChildren');
  return Mustache.render(template, {
    heading: dialogHeading(t('search.workspace')),
    label,
    placeholder: label + '…',
    glyph: icon('search'),
  });
}

export function renderSearchResults(school: School, query: string): string {
  const pages = navigation.filter((item) => matches(query, t(item.label, {}, 'vi'), t(item.label, {}, 'en'))).slice(0, query.trim() ? 10 : 5);
  const children = query.trim() ? school.children.filter((child) => matches(query, child.name, child.guardian)).slice(0, 6) : [];
  if (!pages.length && !children.length) return empty(t('search.noResults'), t('search.tryName'));
  return Mustache.render(resultsTemplate, {
    chevron: icon('chevron-right'),
    results: [
      ...pages.map((page) => ({ action: 'search-page', id: page.route, glyph: iconTile(page.icon), name: t(page.label) })),
      ...children.map((child) => ({
        action: 'search-child', id: child.id, glyph: avatar(child.name), name: child.name, detail: roomName(school, child.roomId),
      })),
    ],
  });
}
