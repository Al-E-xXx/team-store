import { describe, expect, it } from 'vitest';

import { formatPrice, pluralize } from './format';

const forms: [string, string, string] = ['товар', 'товара', 'товаров'];

describe('formatPrice', () => {
  it('ставит знак доллара перед числом', () => {
    expect(formatPrice(199)).toBe('$199');
  });
});

describe('pluralize', () => {
  it('выбирает форму для 1, 21, 101', () => {
    expect(pluralize(1, forms)).toBe('товар');
    expect(pluralize(21, forms)).toBe('товар');
    expect(pluralize(101, forms)).toBe('товар');
  });

  it('выбирает форму для 2–4 и 22–24', () => {
    expect(pluralize(2, forms)).toBe('товара');
    expect(pluralize(4, forms)).toBe('товара');
    expect(pluralize(23, forms)).toBe('товара');
  });

  it('выбирает форму для 0, 5–20 и 11–14', () => {
    expect(pluralize(0, forms)).toBe('товаров');
    expect(pluralize(5, forms)).toBe('товаров');
    expect(pluralize(12, forms)).toBe('товаров');
    expect(pluralize(111, forms)).toBe('товаров');
  });
});
