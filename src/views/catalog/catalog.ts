import { el } from '../../shared/dom';
import { pluralize } from '../../shared/format';
import type { CategoryCount, PriceRange, Product, ProductFilters, SortDirection } from '../../shared/types';
import { productRowView } from '../components/product-row/product-row';
import { FILTERS_ID, filtersView } from './filters';

export interface CatalogData {
  products: Product[];
  total: number;
  categories: CategoryCount[];
  filters: ProductFilters;
  activeFilters: number;
  sort: SortDirection;
  priceRange: PriceRange;
}

export interface CatalogActions {
  onBuy: (product: Product) => void;
}

export const RESULTS_ATTR = 'data-catalog-results';

const SORT_LABELS: Record<SortDirection, string> = {
  asc: 'Сначала дешевле',
  desc: 'Сначала дороже',
};

export function catalogView(data: CatalogData, actions?: CatalogActions): HTMLElement {
  return el('section', { class: 'page' },
    el('p', { class: 'page__crumbs' }, 'Главная / Комплектующие для ПК'),
    el('div', { class: 'page__head' },
      el('h1', { class: 'page__title' }, 'Комплектующие для ПК'),
      el('span', { class: 'page__count' }, `${data.total} ${pluralize(data.total, ['товар', 'товара', 'товаров'])}`),
    ),
    el('div', { class: 'layout' },
      filtersView({
        categories: data.categories,
        filters: data.filters,
        priceRange: data.priceRange,
        found: data.products.length,
      }),
      catalogResultsView(data, actions),
    ),
  );
}

export function catalogResultsView(data: CatalogData, actions?: CatalogActions): HTMLElement {
  const { categories } = data.filters;

  return el('div', { class: 'layout__main', [RESULTS_ATTR]: '' },
    el('div', { class: 'layout__toolbar' },
      el('button', { class: 'filters-toggle', type: 'button', popovertarget: FILTERS_ID },
        'Фильтры',
        ...(data.activeFilters > 0
          ? [el('span', { class: 'filters-toggle__count' }, String(data.activeFilters))]
          : []),
      ),
      el('span', { class: 'layout__active-filters' }, categories.length > 0 ? categories.join(', ') : 'Все категории'),
      el('div', { class: 'sort' },
        el('span', { class: 'sort__label' }, 'Сортировка:'),
        el('button', { class: 'sort__toggle', type: 'button' }, SORT_LABELS[data.sort]),
      ),
    ),
    ...(data.products.length > 0
      ? data.products.map((product) => productRowView(product, actions?.onBuy))
      : [el('div', { class: 'empty' },
          el('p', { class: 'empty__text' }, 'Ничего не найдено. Измените фильтры или запрос.'),
        )]),
  );
}
