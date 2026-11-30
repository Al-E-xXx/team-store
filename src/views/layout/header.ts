import { el } from '../../shared/dom';

export function headerView(cartCount: number, query = ''): HTMLElement {
  return el('div', {class: 'header__row'},
          el('a', {class: 'header__logo',href: '#/about'},
              el('span',{class: 'header__logo-mark'}),
              el('span', {class: 'header__logo-name'},'team store')),

      el('a', {class: 'button button--primary header__catalog', href: '#/catalog'},'Каталог'),
      el('input', {class: 'header__search', name: 'search', value: query, placeholder: 'Поиск по каталогу',type: 'search', 'aria-label': 'Поиск по каталогу'}),
      el('nav', { class: 'header__nav' },
          el('a', { class: 'header__link header__link--cart', href: '#/cart' },
              el('span', { class: 'header__icon-wrap' },
                  el('span', { class: 'header__icon header__icon--cart' },),
                  el('span', { class: 'header__cart-count' },String(cartCount)),
                  ),
              el('span', { class: 'header__label' }, 'Корзина'),
          ),
          el('a', { class: 'header__link', href: '#/about' },
              el('span', { class: 'header__icon header__icon--about' }),
              el('span', { class: 'header__label' }, 'О нас'),)),
      );

}
