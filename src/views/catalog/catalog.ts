import { el } from '../../shared/dom';
import { pluralize } from '../../shared/format';
import type { CategoryCount, PriceRange, Product } from '../../shared/types';
import { productRowView } from '../components/product-row/product-row';
import { FILTERS_ID, filtersView } from './filters';

export interface CatalogData {
  products: Product[];
  total: number;
  categories: CategoryCount[];
  selectedCategories: string[];
  priceRange: PriceRange;
}

export interface CatalogActions {
  onBuy: (product: Product) => void;
}

export function catalogView(data: CatalogData, actions?: CatalogActions): HTMLElement {
  const selected = data.selectedCategories;

  return el('section', { class: 'page' },
    el('p', { class: 'page__crumbs' }, 'Главная / Комплектующие для ПК'),
    el('div', { class: 'page__head' },
      el('h1', { class: 'page__title' }, 'Комплектующие для ПК'),
      el('span', { class: 'page__count' }, `${data.total} ${pluralize(data.total, ['товар', 'товара', 'товаров'])}`),
    ),
    el('div', { class: 'layout' },
      filtersView({
        categories: data.categories,
        selectedCategories: selected,
        priceRange: data.priceRange,
        found: data.products.length,
      }),
      el('div', { class: 'layout__main' },
        el('div', { class: 'layout__toolbar' },
          el('button', { class: 'filters-toggle', type: 'button', popovertarget: FILTERS_ID },
            'Фильтры',
            ...(selected.length > 0 ? [el('span', { class: 'filters-toggle__count' }, String(selected.length))] : []),
          ),
          el('span', { class: 'layout__active-filters' }, selected.length > 0 ? selected.join(', ') : 'Все категории'),
          el('div', { class: 'sort' },
            el('span', { class: 'sort__label' }, 'Сортировка:'),
            el('button', { class: 'sort__toggle', type: 'button' }, 'Сначала дешевле'),
          ),
        ),
        ...data.products.map((product) => productRowView(product, actions?.onBuy)),
      ),
    ),
  );
}
