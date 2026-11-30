import { el } from '../../shared/dom';

export interface FilterOption {
  label: string;
  count: number;
  checked: boolean;
}

export const FILTERS_ID = 'filters';

export function filtersView(categories: FilterOption[], found: string): HTMLElement {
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
        ...categories.map(checkboxView),
      ),
      el('fieldset', { class: 'filters__group' },
        el('legend', { class: 'filters__label' }, 'Цена, $'),
        el('div', { class: 'filters__range' },
          el('input', { class: 'field filters__range-input', inputmode: 'numeric', placeholder: 'от 49', 'aria-label': 'Цена от' }),
          el('input', { class: 'field filters__range-input', inputmode: 'numeric', placeholder: 'до 399', 'aria-label': 'Цена до' }),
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

function checkboxView(option: FilterOption): HTMLElement {
  const input = el('input', { class: 'checkbox__input', type: 'checkbox' });
  input.checked = option.checked;

  return el('label', { class: 'checkbox' },
    input,
    el('span', { class: 'checkbox__label' }, option.label),
    el('span', { class: 'checkbox__count' }, String(option.count)),
  );
}
