import type { CartItem, Product } from '../shared/types';

export const PROMO_SALE10 = 'SALE10';

// Добавляет товар: уже в корзине — +1 к количеству, иначе новая позиция.
// Всегда возвращает новый массив (state в store подменяется целиком).
export function addToCart(items: CartItem[], product: Product): CartItem[] {
  const existing = items.find((item) => item.product.id === product.id);
  if (!existing) {
    return [...items, { product, quantity: 1 }];
  }
  return items.map((item) =>
    item.product.id === product.id
      ? { ...item, quantity: item.quantity + 1 }
      : item,
  );
}

// qty <= 0 удаляет позицию (так работает stepper «−» на странице корзины).
export function setQuantity(items: CartItem[], productId: string, quantity: number): CartItem[] {
  if (quantity <= 0) {
    return removeItem(items, productId);
  }
  return items.map((item) =>
    item.product.id === productId ? { ...item, quantity } : item,
  );
}

export function removeItem(items: CartItem[], productId: string): CartItem[] {
  return items.filter((item) => item.product.id !== productId);
}

// Итог: сумма price*quantity и одна скидка PROMO_SALE10 (−10%).
export function calculateTotal(items: CartItem[], promoCode?: string): number {
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const code = promoCode?.trim().toUpperCase();
  if (code === PROMO_SALE10) {
    return Math.round(subtotal * 0.9);
  }
  return subtotal;
}
