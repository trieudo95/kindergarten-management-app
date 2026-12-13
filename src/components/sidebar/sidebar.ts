import Mustache from 'mustache';
import { t } from '../../i18n.js';
import { schoolName } from '../../model.js';
import type { School } from '../../model.js';
import { operations, workspace } from '../../navigation.js';
import type { Route } from '../../navigation.js';
import { icon, iconTile } from '../ui/ui.js';
import template from './sidebar.html?raw';
import './sidebar.css';

export function renderSidebar(school: School, route: Route): string {
  const unread = school.threads.filter((thread) => thread.unread).length;
  const groups = [
    { title: t('nav.workspace'), items: workspace },
    { title: t('nav.operations'), items: operations },
  ];
  return Mustache.render(template, {
    navigationLabel: t('app.navigation'),
    schoolName: schoolName(school, true),
    managementLabel: t('nav.management'),
    brandIcon: icon('sprout'),
    closeIcon: icon('x'),
    closeLabel: t('nav.closeMenu'),
    settingsIcon: icon('settings'),
    settingsLabel: t('nav.settings'),
    demoIcon: iconTile('sprout', 'green'),
    demoLabel: t('nav.demo'),
    fictionalData: t('nav.fictionalData'),
    groups: groups.map(({ title, items }) => ({
      title,
      links: items.map((item) => ({
        route: item.route,
        active: route === item.route,
        glyph: icon(item.icon),
        label: t(item.label),
        unread: item.route === 'messages' ? unread : 0,
        unreadLabel: t('nav.unread', { count: unread }),
      })),
    })),
  });
}
