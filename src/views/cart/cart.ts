import { el } from '../../shared/dom';
import { cartRowView } from '../components/cart-row/cart-row';
import type { CartRowData } from '../components/cart-row/cart-row';

export interface OrderData {
  itemsCount: number;
  subtotal: string;
  discount: string;
  total: string;
}

export function cartView(rows: CartRowData[], order: OrderData): HTMLElement {
  return el('section', { class: 'page' },
    el('p', { class: 'page__crumbs' }, 'Главная / Корзина'),
    el('div', { class: 'page__head' },
      el('h1', { class: 'page__title' }, 'Корзина'),
      el('span', { class: 'page__count' }, `${order.itemsCount} товара`),
    ),
    el('div', { class: 'layout' },
      el('div', { class: 'layout__main' }, ...rows.map(cartRowView)),
      el('aside', { class: 'layout__side layout__side--wide' }, orderView(order)),
    ),
  );
}

function orderView(order: OrderData): HTMLElement {
  return el('div', { class: 'order' },
    el('h2', { class: 'order__title' }, 'Ваш заказ'),
    el('div', { class: 'order__line' },
      el('span', { class: 'order__count' }, `Товары, ${order.itemsCount} шт.`),
      el('span', { class: 'order__count-value' }, order.subtotal),
    ),
    el('div', { class: 'order__line' },
      el('span', { class: 'order__count' }, 'Скидка по промокоду'),
      el('span', { class: 'order__count-value order__count-value--promo' }, order.discount),
    ),
    el('div', { class: 'order__line order__line--total' },
      el('span', { class: 'order__count-total' }, 'Итого'),
      el('span', { class: 'order__total-price' }, order.total),
    ),
    el('div', { class: 'order__promo-box' },
      el('label', { class: 'order__promo-label', for: 'promo' }, 'Промокод'),
      el('form', { class: 'order__promo' },
        el('input', { class: 'field order__promo-input', id: 'promo', name: 'promo', value: 'SALE10' }),
        el('button', { class: 'button button--tertiary', type: 'submit' }, 'Применить'),
      ),
      el('p', { class: 'order__promo-message' }, 'Промокод применён: скидка 10%'),
    ),
  );
}
