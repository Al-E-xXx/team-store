import type { CartRowData } from '../views/components/cart-row/cart-row';
import type { ProductRowData } from '../views/components/product-row/product-row';
import type { OrderData } from '../views/cart/cart';
import type { FilterOption } from '../views/catalog/filters';

const photo = (file: string): string => `${import.meta.env.BASE_URL}products/${file}`;

export const demoProducts: ProductRowData[] = [
  {
    name: 'Процессор Intel Core i5-14400F',
    image: photo('core-i5-14400f.jpg'),
    specs: ['LGA1700', '10 ядер / 16 потоков', 'до 4.7 ГГц', '65 Вт'],
    inStock: true,
    price: 189,
  },
  {
    name: 'Процессор AMD Ryzen 5 7600',
    image: photo('ryzen-5-7600.jpg'),
    specs: ['AM5', '6 ядер / 12 потоков', '3.8–5.1 ГГц', '65 Вт'],
    inStock: true,
    price: 199,
  },
  {
    name: 'Видеокарта GeForce RTX 4060 8GB',
    image: photo('rtx-4060.jpg'),
    specs: ['8 ГБ GDDR6', '128 бит', '115 Вт', 'HDMI, DisplayPort'],
    inStock: true,
    price: 299,
  },
  {
    name: 'Видеокарта Radeon RX 7700 XT 12GB',
    image: photo('rx-7700-xt.jpg'),
    specs: ['12 ГБ GDDR6', '192 бит', '245 Вт', 'HDMI, DisplayPort'],
    inStock: true,
    price: 399,
  },
];

export const demoCategories: FilterOption[] = [
  { label: 'Процессоры', count: 2, checked: true },
  { label: 'Видеокарты', count: 2, checked: true },
  { label: 'Оперативная память', count: 2, checked: false },
  { label: 'Накопители SSD', count: 2, checked: false },
  { label: 'Материнские платы', count: 2, checked: false },
  { label: 'Блоки питания', count: 2, checked: false },
];

export const demoCartRows: CartRowData[] = [
  {
    name: 'Видеокарта GeForce RTX 4060 8GB',
    image: photo('rtx-4060.jpg'),
    unitPrice: 299,
    quantity: 1,
    total: 299,
  },
  {
    name: 'Процессор AMD Ryzen 5 7600',
    image: photo('ryzen-5-7600.jpg'),
    unitPrice: 199,
    quantity: 1,
    total: 199,
  },
  {
    name: 'Оперативная память Kingston Fury Beast 32GB DDR5',
    image: photo('fury-beast-32.jpg'),
    unitPrice: 109,
    quantity: 2,
    total: 218,
  },
];

export const demoOrder: OrderData = {
  itemsCount: 4,
  subtotal: '$716',
  discount: '−$71.60',
  total: '$644.40',
};
