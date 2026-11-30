// Страница «О нас» (задача #6): описание магазина, участники и краткий вклад каждого.

import './about.css';

import { el } from '../../shared/dom';

interface Member {
  initials: string;
  name: string;
  github: string;
  role: string;
  contribution: string;
}

// TODO(#6): заменить логины на настоящие имена — состав и вклад по факту работ в репозитории.
const MEMBERS: Member[] = [
  {
    initials: 'AE',
    name: 'Al-E-xXx',
    github: 'https://github.com/Al-E-xXx',
    role: 'Full-Stack разработчик',
    contribution:
      'Настройка проекта и CI, архитектура, хэш-роутер и каркас приложения, логика корзины.',
  },
  {
    initials: 'UG',
    name: 'ugorphpgo',
    github: 'https://github.com/ugorphpgo',
    role: 'Full-Stack разработчик',
    contribution:
      'Макет в Figma, дизайн-система и стили страниц, данные товаров и карточки каталога.',
  },
];

export function aboutView(): HTMLElement {
  return el('section', { class: 'page' },
    el('div', { class: 'page__head' },
      el('h1', { class: 'page__title' }, 'О нас'),
    ),
    el('div', { class: 'about__body' },
      el('div', { class: 'about__text' },
        el('p', { class: 'about__lead' },
          'Мы рады приветствовать вас на нашем сайте! ',
        ),
        el('p', { class: 'about__lead' },
          'Это финальный проект на курсе ',
          el('strong', { class: 'about__brand' }, 'Full-Stack JavaScript 2026 Q3'),
          ', очень важная веха перед переходом к курсу React. Мы попытались ' +
          'закрепить усвоенный за последние три месяца материал в нашем ' +
          'маленьком SPA - приложении.',
        ),
        el('p', { class: 'about__lead' },
          el('strong', { class: 'about__brand' }, 'team-store'),
          ' - интернет-магазин комплектующих для сборки ПК. ' +
          'Каталог поддерживает фильтры и сортировку, а корзина ' +
          'считает итог с применением промокода SALE10 (−10%, повторное применение не накапливается).',
        ),
      ),
      el('aside', { class: 'about__team' },
        el('h2', { class: 'about__team-title' }, 'Команда'),
        el('div', { class: 'about__members' },
          ...MEMBERS.map(memberView),
        ),
      ),
    ),
  );
}

function memberView(member: Member): HTMLElement {
  return el('article', { class: 'about-member' },
    el('a', { class: 'about-member__link', href: member.github, target: '_blank', rel: 'noopener' },
      el('div', { class: 'about-member__avatar' }, member.initials),
    ),
    el('h3', { class: 'about-member__name' },
      el('a', { class: 'about-member__link', href: member.github, target: '_blank', rel: 'noopener' },
        member.name,
      ),
    ),
    el('p', { class: 'about-member__role' }, member.role),
    el('p', { class: 'about-member__contribution' }, member.contribution),
  );
}
