// Страница «не найдено» (задача #7): сообщение и ссылка возврата на главную.

import './notfound.css';

import { el } from '../../shared/dom';

export function notFoundView(hash: string): HTMLElement {
  return el('section', { class: 'page' },
    el('div', { class: 'page__head' },
      el('h1', { class: 'page__title' }, 'Страница не найдена'),
    ),
    el('div', { class: 'notfound' },
      el('div', { class: 'notfound__code' }, '404'),
      el('div', { class: 'notfound__body' },
        el('p', { class: 'notfound__message' },
          `Адрес «${hash || '#'}» неизвестен. Проверьте опечатку или вернитесь на главную.`,
        ),
        el('a', { class: 'button button--primary notfound__back', href: '#/about' },
          'Вернуться на главную',
        ),
      ),
    ),
  );
}
