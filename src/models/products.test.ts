import { describe, expect, it } from 'vitest';

import type { Product } from '../shared/types';
import { countByCategory, getPriceRange, sortByPrice } from './products';

const make = (id: string, category: string, price: number): Product => ({
  id,
  name: id,
  category,
  price,
  image: '',
  description: '',
  specs: [],
  inStock: true,
});

const list: Product[] = [
  make('gpu', 'Видеокарты', 299),
  make('ram', 'Память', 49),
  make('cpu', 'Процессоры', 199),
  make('gpu-2', 'Видеокарты', 399),
];

describe('sortByPrice', () => {
  it('сортирует по возрастанию цены', () => {
    expect(sortByPrice(list, 'asc').map((product) => product.id)).toEqual(['ram', 'cpu', 'gpu', 'gpu-2']);
  });

  it('не меняет исходный список', () => {
    sortByPrice(list, 'asc');
    expect(list[0].id).toBe('gpu');
  });
});

describe('countByCategory', () => {
  it('считает товары в каждой категории в порядке появления', () => {
    expect(countByCategory(list)).toEqual([
      { category: 'Видеокарты', count: 2 },
      { category: 'Память', count: 1 },
      { category: 'Процессоры', count: 1 },
    ]);
  });
});

describe('getPriceRange', () => {
  it('находит самую низкую и самую высокую цену', () => {
    expect(getPriceRange(list)).toEqual({ min: 49, max: 399 });
  });
});
