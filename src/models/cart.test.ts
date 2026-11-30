import { describe, expect, it } from 'vitest';

import type { CartItem, Product } from '../shared/types';
import {
  addToCart,
  calculateTotal,
  removeItem,
  setQuantity,
} from './cart';

const cpu: Product = {
  id: 'cpu-1',
  name: 'Ryzen 5 7600',
  category: 'CPU',
  price: 20000,
  image: '',
  description: '',
  specs: [],
  inStock: true,
};
const mobo: Product = {
  id: 'mb-1',
  name: 'Prime B760M',
  category: 'Motherboard',
  price: 12000,
  image: '',
  description: '',
  specs: [],
  inStock: true,
};

const item = (product: Product, quantity: number): CartItem => ({ product, quantity });

describe('addToCart', () => {
  it('кладёт новый товар с количеством 1', () => {
    expect(addToCart([], cpu)).toEqual([item(cpu, 1)]);
  });

  it('увеличивает количество существующего товара, не дублируя позицию', () => {
    const result = addToCart([item(cpu, 2)], cpu);
    expect(result).toEqual([item(cpu, 3)]);
  });

  it('не изменяет исходный массив', () => {
    const original = [item(cpu, 1)];
    addToCart(original, mobo);
    expect(original).toEqual([item(cpu, 1)]);
  });
});

describe('setQuantity', () => {
  it('меняет количество позиции', () => {
    expect(setQuantity([item(cpu, 1)], 'cpu-1', 5)).toEqual([item(cpu, 5)]);
  });
});

describe('removeItem', () => {
  it('удаляет позицию по id', () => {
    const items = [item(cpu, 1), item(mobo, 2)];
    expect(removeItem(items, 'cpu-1')).toEqual([item(mobo, 2)]);
  });

  it('неизвестный id — массив без изменений по составу', () => {
    const items = [item(cpu, 1)];
    expect(removeItem(items, 'nope')).toEqual(items);
  });
});

describe('calculateTotal', () => {
  it('пустая корзина — 0', () => {
    expect(calculateTotal([])).toBe(0);
  });

  it('суммирует price * quantity без промокода', () => {
    expect(calculateTotal([item(cpu, 2), item(mobo, 1)])).toBe(52000);
  });

  it('SALE10 даёт скидку 10%', () => {
    expect(calculateTotal([item(cpu, 1)], 'SALE10')).toBe(18000);
  });
});
