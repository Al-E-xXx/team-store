import { el } from '../../../shared/dom';
import { formatPrice } from '../../../shared/format';

export interface CartRowData {
  id: string;
  name: string;
  image: string;
  unitPrice: number;
  quantity: number;
  total: number;
}

// Колбэки опциональны: без них строка остаётся статичной (как в demo-сборке).
export interface CartRowActions {
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
  onRemove: (id: string) => void;
}

export function cartRowView(item: CartRowData, actions?: CartRowActions): HTMLElement {
  const remove = el('button', { class: 'cart-row__remove', type: 'button' }, 'Удалить');
  const minus = el('button', { class: 'quantity__button', type: 'button', 'aria-label': 'Уменьшить' }, '−');
  const plus = el('button', { class: 'quantity__button', type: 'button', 'aria-label': 'Увеличить' }, '+');

  if (actions) {
    remove.onclick = () => actions.onRemove(item.id);
    minus.onclick = () => actions.onDecrease(item.id);
    plus.onclick = () => actions.onIncrease(item.id);
  }

  return el('article', { class: 'cart-row' },
    el('img', { class: 'cart-row__image', src: item.image, alt: item.name }),
    el('div', { class: 'cart-row__info' },
      el('h3', { class: 'cart-row__title' }, item.name),
      el('p', { class: 'cart-row__unit-price' }, `${formatPrice(item.unitPrice)} за шт.`),
      remove,
    ),
    el('div', { class: 'quantity cart-row__quantity' },
      minus,
      el('span', { class: 'quantity__value' }, String(item.quantity)),
      plus,
    ),
    el('p', { class: 'cart-row__total' }, formatPrice(item.total)),
  );
}
