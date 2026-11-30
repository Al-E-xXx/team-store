// Контроллер страницы корзины (#12) и покупки из каталога: события -> model -> store -> перерисовка.
// Вычислений здесь нет: итоги считает calculateTotal из models, тут только вызовы и состояние формы.

import { PROMO_SALE10, addToCart, calculateTotal, removeItem, setQuantity } from '../models/cart';
import { formatPrice } from '../shared/format';
import type { Store } from '../shared/store';
import type { CartItem, Product } from '../shared/types';
import { cartView } from '../views/cart/cart';
import type { CartRowData } from '../views/components/cart-row/cart-row';

// «Купить» в каталоге: единственная точка, куда летит добавление товара.
export function buyProduct(cartStore: Store<CartItem[]>, product: Product): void {
  cartStore.setState(addToCart(cartStore.getState(), product));
}

export function createCartPage(
  cartStore: Store<CartItem[]>,
  promoStore: Store<string | null>,
): HTMLElement {
  let promoDraft = '';
  let promoError: string | null = null;
  let root: HTMLElement;

  function build(): HTMLElement {
    const items = cartStore.getState();
    const promoCode = promoStore.getState();
    const subtotal = calculateTotal(items);
    const total = calculateTotal(items, promoCode ?? undefined);

    const rows: CartRowData[] = items.map((item) => ({
      id: item.product.id,
      name: item.product.name,
      image: item.product.image,
      unitPrice: item.product.price,
      quantity: item.quantity,
      total: item.product.price * item.quantity,
    }));

    return cartView(
      rows,
      {
        itemsCount: rows.reduce((sum, row) => sum + row.quantity, 0),
        subtotal: formatPrice(subtotal),
        total: formatPrice(total),
        discount: subtotal > total ? `−${formatPrice(subtotal - total)}` : undefined,
        promoMessage: promoCode ? 'Промокод применён: скидка 10%' : undefined,
        promoError: promoError ?? undefined,
        promoApplied: promoCode !== null,
        promoDraft,
      },
      {
        onIncrease: (id) => {
          const item = items.find((i) => i.product.id === id);
          cartStore.setState(setQuantity(items, id, (item?.quantity ?? 0) + 1));
          rerender();
        },
        onDecrease: (id) => {
          const item = items.find((i) => i.product.id === id);
          cartStore.setState(setQuantity(items, id, (item?.quantity ?? 1) - 1));
          rerender();
        },
        onRemove: (id) => {
          cartStore.setState(removeItem(items, id));
          rerender();
        },
        onApplyPromo: (code) => {
          promoDraft = code;
          const normalized = code.trim().toUpperCase();
          if (normalized === PROMO_SALE10) {
            promoStore.setState(PROMO_SALE10);
            promoError = null;
          } else if (normalized === '') {
            promoStore.setState(null);
            promoError = null;
          } else {
            promoStore.setState(null);
            promoError = 'Промокод не найден — скидка не применена';
          }
          rerender();
        },
        onCancelPromo: () => {
          promoStore.setState(null);
          promoDraft = '';
          promoError = null;
          rerender();
        },
      },
    );
  }

  // Перерисовка без участия роутера: меняем корневой узел страницы на новый.
  function rerender(): void {
    const fresh = build();
    root.replaceWith(fresh);
    root = fresh;
  }

  root = build();
  return root;
}
