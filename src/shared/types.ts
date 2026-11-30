// Общие типы проекта.

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number; // целые условные единицы, см. ARCHITECTURE.md «Деньги»
  image: string;
  description: string;
  specs: string[];
  inStock: boolean;
}

export interface PhotoCredit {
  productId: string;
  author: string;
  license: string;
  licenseUrl: string;
  source: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CategoryCount {
  category: string;
  count: number;
}

export interface PriceRange {
  min: number;
  max: number;
}

export interface ProductFilters {
  categories: string[];
  priceFrom: number | null;
  priceTo: number | null;
  query: string;
}

export type SortDirection = 'asc' | 'desc';

export interface CatalogState {
  filters: ProductFilters;
  sort: SortDirection;
}

// Имя маршрута, которое возвращает parseRoute; '404' — любой неизвестный адрес.
export type RouteName = 'about' | 'catalog' | 'cart' | '404';
