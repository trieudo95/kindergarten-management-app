import Mustache from 'mustache';
import { t } from '../../i18n.js';
import { formatStamp, messageBody, threadSubject } from '../../model.js';
import type { School } from '../../model.js';
import type { View } from '../../navigation.js';
import { form, input, select, textarea } from '../../components/dialog-form/dialog-form.js';
import { avatar, button, empty, heading, icon, option, person } from '../../components/ui/ui.js';
import template from './messages-tab-view.html?raw';
import fieldsTemplate from './message-fields.html?raw';
import './messages-tab-view.css';

export function renderMessages(school: School, view: View): string {
  const threads = [...school.threads].sort((a, b) => (b.messages.at(-1)?.at ?? '').localeCompare(a.messages.at(-1)?.at ?? ''));
  const selected = threads.find((thread) => thread.id === view.thread);
  return Mustache.render(template, {
    heading: heading(t('nav.messages'), t('messages.subtitle'), button(t('messages.new'), 'add-message', 'plus', 'primary')),
    inbox: t('messages.inboxTitle'),
    unreadLabel: t('messages.unread'),
    threads: threads.map((thread) => ({
      id: thread.id,
      contact: thread.contact,
      subject: threadSubject(thread),
      avatar: avatar(thread.contact),
      active: thread.id === view.thread,
      pressed: String(thread.id === view.thread),
      unread: thread.unread,
    })),
    conversation: selected && {
      id: selected.id,
      contact: person(selected.contact, threadSubject(selected)),
      messages: selected.messages.map((message, index) => ({
        sender: message.sender,
        body: messageBody(selected, index),
        outgoing: message.outgoing,
        time: message.at,
        timestamp: formatStamp(message.at),
      })),
      replyLabel: t('messages.reply'),
      replyPlaceholder: t('messages.writeReply'),
      replyButton: t('messages.sendReply'),
      sendIcon: icon('send'),
    },
    empty: selected ? '' : empty(t('messages.selectConversation'), t('messages.openConversation'), 'messages-square'),
  });
}

export function renderMessageForm(school: School): string {
  const names = [...new Set(school.children.map((child) => child.guardian))].sort();
  const fields = Mustache.render(fieldsTemplate, {
    recipient: select('contact', t('messages.recipient'), option('', t('messages.chooseGuardian')) + names.map((name) => option(name, name)).join('')),
    subject: input('subject', t('messages.subject')),
    body: textarea('body', t('messages.body')),
  });
  return form(t('messages.new'), 'message', t('messages.send'), fields);
}
