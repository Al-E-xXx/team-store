import { el } from '../../shared/dom';
import { pluralize } from '../../shared/format';
import type { CategoryCount, PriceRange } from '../../shared/types';

export const FILTERS_ID = 'filters';

export interface FiltersData {
  categories: CategoryCount[];
  selectedCategories: string[];
  priceRange: PriceRange;
  found: number;
}

export function filtersView(data: FiltersData): HTMLElement {
  const found = `${data.found} ${pluralize(data.found, ['товар', 'товара', 'товаров'])}`;

  return el('aside', { class: 'layout__side filters', id: FILTERS_ID, popover: '' },
    el('div', { class: 'filters__head' },
      el('h2', { class: 'filters__title' }, 'Фильтры'),
      el('button', {
        class: 'filters__close',
        type: 'button',
        popovertarget: FILTERS_ID,
        popovertargetaction: 'hide',
        'aria-label': 'Закрыть фильтры',
      }),
    ),
    el('div', { class: 'filters__body' },
      el('fieldset', { class: 'filters__group' },
        el('legend', { class: 'filters__label' }, 'Категория'),
        ...data.categories.map((item) => checkboxView(item, data.selectedCategories.includes(item.category))),
      ),
      el('fieldset', { class: 'filters__group' },
        el('legend', { class: 'filters__label' }, 'Цена, $'),
        el('div', { class: 'filters__range' },
          el('input', {
            class: 'field filters__range-input',
            inputmode: 'numeric',
            placeholder: `от ${data.priceRange.min}`,
            'aria-label': 'Цена от',
          }),
          el('input', {
            class: 'field filters__range-input',
            inputmode: 'numeric',
            placeholder: `до ${data.priceRange.max}`,
            'aria-label': 'Цена до',
          }),
        ),
      ),
    ),
    el('div', { class: 'filters__result' },
      el('p', { class: 'filters__found' }, `Найдено ${found}`),
      el('button', { class: 'filters__reset', type: 'button' }, 'Сбросить фильтр'),
      el('button', {
        class: 'button button--primary filters__show',
        type: 'button',
        popovertarget: FILTERS_ID,
        popovertargetaction: 'hide',
      }, `Показать ${found}`),
    ),
  );
}

function checkboxView(item: CategoryCount, checked: boolean): HTMLElement {
  const input = el('input', { class: 'checkbox__input', type: 'checkbox', name: 'category', value: item.category });
  input.checked = checked;

  return el('label', { class: 'checkbox' },
    input,
    el('span', { class: 'checkbox__label' }, item.category),
    el('span', { class: 'checkbox__count' }, String(item.count)),
  );
}
