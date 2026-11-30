import { describe, expect, it } from 'vitest';

import type { Product, ProductFilters } from '../shared/types';
import {
  countActiveFilters,
  countByCategory,
  filterProducts,
  getPriceRange,
  parsePrice,
  sortByPrice,
  toggleCategory,
} from './products';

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

const noFilters: ProductFilters = { categories: [], priceFrom: null, priceTo: null, query: '' };

const ids = (products: Product[]): string[] => products.map((product) => product.id);

describe('filterProducts', () => {
  it('без условий возвращает все товары', () => {
    expect(ids(filterProducts(list, noFilters))).toEqual(['gpu', 'ram', 'cpu', 'gpu-2']);
  });

  it('оставляет товары отмеченных категорий', () => {
    const filters = { ...noFilters, categories: ['Видеокарты', 'Память'] };
    expect(ids(filterProducts(list, filters))).toEqual(['gpu', 'ram', 'gpu-2']);
  });

  it('оставляет товары в диапазоне цены, границы включены', () => {
    const filters = { ...noFilters, priceFrom: 199, priceTo: 299 };
    expect(ids(filterProducts(list, filters))).toEqual(['gpu', 'cpu']);
  });

  it('ищет по названию без учёта регистра', () => {
    const filters = { ...noFilters, query: 'GPU' };
    expect(ids(filterProducts(list, filters))).toEqual(['gpu', 'gpu-2']);
  });

  it('применяет все условия одновременно', () => {
    const filters = { categories: ['Видеокарты'], priceFrom: 300, priceTo: null, query: 'gpu' };
    expect(ids(filterProducts(list, filters))).toEqual(['gpu-2']);
  });
});

describe('parsePrice', () => {
  it('превращает текст в число', () => {
    expect(parsePrice('199')).toBe(199);
    expect(parsePrice(' 49 ')).toBe(49);
  });

  it('пустое поле означает «без ограничения»', () => {
    expect(parsePrice('')).toBeNull();
    expect(parsePrice('   ')).toBeNull();
  });

  it('не число и отрицательное число не принимаются', () => {
    expect(parsePrice('abc')).toBeNull();
    expect(parsePrice('-5')).toBeNull();
  });
});

describe('toggleCategory', () => {
  it('добавляет отмеченную категорию', () => {
    expect(toggleCategory(['Память'], 'Видеокарты', true)).toEqual(['Память', 'Видеокарты']);
  });

  it('убирает снятую категорию', () => {
    expect(toggleCategory(['Память', 'Видеокарты'], 'Память', false)).toEqual(['Видеокарты']);
  });

  it('не добавляет категорию второй раз', () => {
    expect(toggleCategory(['Память'], 'Память', true)).toEqual(['Память']);
  });
});

describe('countActiveFilters', () => {
  it('считает категории и заданные границы цены', () => {
    expect(countActiveFilters(noFilters)).toBe(0);
    expect(countActiveFilters({ ...noFilters, categories: ['Память'], priceTo: 300 })).toBe(2);
  });
});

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
