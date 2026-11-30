import type { CategoryCount, PriceRange, Product, ProductFilters } from '../shared/types';

export type SortDirection = 'asc' | 'desc';

export function filterProducts(products: Product[], filters: ProductFilters): Product[] {
  const query = filters.query.trim().toLowerCase();

  return products.filter((product) => {
    const inCategory = filters.categories.length === 0 || filters.categories.includes(product.category);
    const aboveFrom = filters.priceFrom === null || product.price >= filters.priceFrom;
    const belowTo = filters.priceTo === null || product.price <= filters.priceTo;
    const matchesQuery = query === '' || product.name.toLowerCase().includes(query);

    return inCategory && aboveFrom && belowTo && matchesQuery;
  });
}

export function sortByPrice(products: Product[], direction: SortDirection): Product[] {
  const sign = direction === 'asc' ? 1 : -1;
  return [...products].sort((a, b) => (a.price - b.price) * sign);
}

export function countByCategory(products: Product[]): CategoryCount[] {
  const counts = new Map<string, number>();

  for (const product of products) {
    counts.set(product.category, (counts.get(product.category) ?? 0) + 1);
  }

  return [...counts].map(([category, count]) => ({ category, count }));
}

export function getPriceRange(products: Product[]): PriceRange {
  if (products.length === 0) return { min: 0, max: 0 };

  const prices = products.map((product) => product.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}
