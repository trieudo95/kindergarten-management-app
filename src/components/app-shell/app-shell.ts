import Mustache from 'mustache';
import { t } from '../../i18n.js';
import type { School } from '../../model.js';
import type { Route } from '../../navigation.js';
import { renderSidebar } from '../sidebar/sidebar.js';
import { renderTopBar } from '../top-bar/top-bar.js';
import { icon } from '../ui/ui.js';
import template from './app-shell.html?raw';
import toastTemplate from './toast.html?raw';
import './app-shell.css';

export function renderAppShell(school: School, route: Route, title: string, sidebarOpen: boolean, content: string): string {
  return Mustache.render(template, {
    skipLabel: t('nav.skipToContent'),
    sidebar: renderSidebar(school, route),
    topBar: renderTopBar(school, title, sidebarOpen),
    content,
  });
}

export function renderToast(message: string): string {
  return Mustache.render(toastTemplate, { glyph: icon('check'), message });
}
