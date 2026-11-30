import { el } from '../../shared/dom';
import { pluralize } from '../../shared/format';
import { cartRowView } from '../components/cart-row/cart-row';
import type { CartRowActions, CartRowData } from '../components/cart-row/cart-row';

export interface OrderData {
  itemsCount: number;
  subtotal: string;
  total: string;
  discount?: string;
  promoMessage?: string;
  promoError?: string;
  promoApplied?: boolean; // поле и кнопка неактивны, промо уже в силе
  promoDraft?: string; // что напечатано в поле (переживает перерисовку)
}

export interface CartActions extends CartRowActions {
  onApplyPromo: (code: string) => void;
  onCancelPromo: () => void;
}

export function cartView(rows: CartRowData[], order?: OrderData, actions?: CartActions): HTMLElement {
  if (rows.length === 0) {
    return el('section', { class: 'page' },
      el('p', { class: 'page__crumbs' }, 'Главная / Корзина'),
      el('div', { class: 'page__head' },
        el('h1', { class: 'page__title' }, 'Корзина'),
      ),
      el('div', { class: 'empty' },
        el('p', { class: 'empty__text' }, 'В корзине пока пусто'),
        el('a', { class: 'button button--primary empty__link', href: '#/catalog' }, 'Перейти в каталог'),
      ),
    );
  }

  const count = rows.reduce((sum, row) => sum + row.quantity, 0);

  return el('section', { class: 'page' },
    el('p', { class: 'page__crumbs' }, 'Главная / Корзина'),
    el('div', { class: 'page__head' },
      el('h1', { class: 'page__title' }, 'Корзина'),
      el('span', { class: 'page__count' }, `${count} ${pluralize(count, ['товар', 'товара', 'товаров'])}`),
    ),
    el('div', { class: 'layout' },
      el('div', { class: 'layout__main' }, ...rows.map((row) => cartRowView(row, actions))),
      ...(order ? [el('aside', { class: 'layout__side layout__side--wide' }, orderView(order, actions))] : []),
    ),
  );
}

function orderView(order: OrderData, actions?: CartActions): HTMLElement {
  const promoInput = el('input', { class: 'field order__promo-input', id: 'promo', name: 'promo', placeholder: 'Введите промокод' });
  const applyButton = el('button', { class: 'button button--tertiary', type: 'submit' }, 'Применить');
  promoInput.value = order.promoDraft ?? '';
  promoInput.disabled = order.promoApplied === true;
  applyButton.disabled = order.promoApplied === true;

  const promoForm = el('form', { class: 'order__promo' }, promoInput, applyButton);
  promoForm.onsubmit = (event) => {
    event.preventDefault();
    if (actions) actions.onApplyPromo(promoInput.value);
  };

  const cancelButton = el('button', { class: 'order__promo-cancel', type: 'button' }, 'отменить');
  if (actions) cancelButton.onclick = () => actions.onCancelPromo();

  const message = order.promoMessage
    ? el('p', { class: 'order__promo-message' },
        order.promoMessage,
        ...(order.promoApplied && actions ? [cancelButton] : []),
      )
    : order.promoError
      ? el('p', { class: 'order__promo-message order__promo-message--error' }, order.promoError)
      : null;

  return el('div', { class: 'order' },
    el('h2', { class: 'order__title' }, 'Ваш заказ'),
    el('div', { class: 'order__line' },
      el('span', { class: 'order__count' }, `Товары, ${order.itemsCount} шт.`),
      el('span', { class: 'order__count-value' }, order.subtotal),
    ),
    ...(order.discount
      ? [el('div', { class: 'order__line' },
          el('span', { class: 'order__count' }, 'Скидка по промокоду'),
          el('span', { class: 'order__count-value order__count-value--promo' }, order.discount),
        )]
      : []),
    el('div', { class: 'order__line order__line--total' },
      el('span', { class: 'order__count-total' }, 'Итого'),
      el('span', { class: 'order__total-price' }, order.total),
    ),
    el('div', { class: 'order__promo-box' },
      el('label', { class: 'order__promo-label', for: 'promo' }, 'Промокод'),
      promoForm,
      ...(message ? [message] : []),
    ),
  );
}
