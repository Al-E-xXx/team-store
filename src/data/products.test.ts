import { describe, expect, it } from 'vitest';

import { photoCredits } from './photo-credits';
import { products } from './products';

describe('products', () => {
  it('содержит от 8 до 12 товаров', () => {
    expect(products.length).toBeGreaterThanOrEqual(8);
    expect(products.length).toBeLessThanOrEqual(12);
  });

  it('охватывает не меньше двух категорий', () => {
    const categories = new Set(products.map((product) => product.category));
    expect(categories.size).toBeGreaterThanOrEqual(2);
  });

  it('у каждого товара свой id', () => {
    const ids = new Set(products.map((product) => product.id));
    expect(ids.size).toBe(products.length);
  });

  it('цены — целые положительные числа', () => {
    for (const product of products) {
      expect(Number.isInteger(product.price)).toBe(true);
      expect(product.price).toBeGreaterThan(0);
    }
  });

  it('у каждого товара заполнены название, описание и характеристики', () => {
    for (const product of products) {
      expect(product.name).not.toBe('');
      expect(product.description).not.toBe('');
      expect(product.specs.length).toBeGreaterThan(0);
    }
  });

  it('путь к фото ведёт в папку products', () => {
    for (const product of products) {
      expect(product.image).toBe(`products/${product.id}.jpg`);
    }
  });

  it('у каждого фото указан автор и лицензия', () => {
    for (const product of products) {
      const credit = photoCredits.find((item) => item.productId === product.id);
      expect(credit, product.id).toBeDefined();
    }
  });
});
