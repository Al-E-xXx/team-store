import { el } from '../../shared/dom';
import { productRowView } from '../components/product-row/product-row';
import type { ProductRowData } from '../components/product-row/product-row';
import { FILTERS_ID, filtersView } from './filters';
import type { FilterOption } from './filters';

export function catalogView(products: ProductRowData[], categories: FilterOption[]): HTMLElement {
  const found = `${products.length} товара`;
  const activeCount = categories.filter((category) => category.checked).length;

  return el('section', { class: 'page' },
    el('p', { class: 'page__crumbs' }, 'Главная / Комплектующие для ПК'),
    el('div', { class: 'page__head' },
      el('h1', { class: 'page__title' }, 'Комплектующие для ПК'),
      el('span', { class: 'page__count' }, '12 товаров'),
    ),
    el('div', { class: 'layout' },
      filtersView(categories, found),
      el('div', { class: 'layout__main' },
        el('div', { class: 'layout__toolbar' },
          el('button', { class: 'filters-toggle', type: 'button', popovertarget: FILTERS_ID },
            'Фильтры',
            el('span', { class: 'filters-toggle__count' }, String(activeCount)),
          ),
          el('span', { class: 'layout__active-filters' }, 'Процессоры, видеокарты · от $49 до $399'),
          el('div', { class: 'sort' },
            el('span', { class: 'sort__label' }, 'Сортировка:'),
            el('button', { class: 'sort__toggle', type: 'button' }, 'Сначала дешевле'),
          ),
        ),
        ...products.map(productRowView),
      ),
    ),
  );
}
