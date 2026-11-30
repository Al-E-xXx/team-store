import { el } from '../../../shared/dom';
import { formatPrice } from '../../../shared/format';

export interface CartRowData {
  name: string;
  image: string;
  unitPrice: number;
  quantity: number;
  total: number;
}

export function cartRowView(item: CartRowData): HTMLElement {
  return el('article', { class: 'cart-row' },
    el('img', { class: 'cart-row__image', src: item.image, alt: item.name }),
    el('div', { class: 'cart-row__info' },
      el('h3', { class: 'cart-row__title' }, item.name),
      el('p', { class: 'cart-row__unit-price' }, `${formatPrice(item.unitPrice)} за шт.`),
      el('button', { class: 'cart-row__remove', type: 'button' }, 'Удалить'),
    ),
    el('div', { class: 'quantity cart-row__quantity' },
      el('button', { class: 'quantity__button', type: 'button', 'aria-label': 'Уменьшить' }, '−'),
      el('span', { class: 'quantity__value' }, String(item.quantity)),
      el('button', { class: 'quantity__button', type: 'button', 'aria-label': 'Увеличить' }, '+'),
    ),
    el('p', { class: 'cart-row__total' }, formatPrice(item.total)),
  );
}
