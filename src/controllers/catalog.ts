import { EMPTY_FILTERS, parsePrice, toggleCategory } from '../models/products';
import { parseRoute } from '../models/routes';
import type { Store } from '../shared/store';
import type { CatalogState, ProductFilters } from '../shared/types';
import { RESULTS_ATTR, catalogResultsView, catalogView } from '../views/catalog/catalog';
import type { CatalogActions, CatalogData } from '../views/catalog/catalog';
import { foundLabel } from '../views/catalog/filters';

export interface CatalogControllerOptions {
  root: HTMLElement;
  page: HTMLElement;
  store: Store<CatalogState>;
  getData: () => CatalogData;
  actions: CatalogActions;
}

export function startCatalogController(options: CatalogControllerOptions): void {
  const { root, page, store, getData, actions } = options;

  const setFilters = (patch: Partial<ProductFilters>): void => {
    const state = store.getState();
    store.setState({ ...state, filters: { ...state.filters, ...patch } });
  };

  const refreshResults = (): void => {
    const current = root.querySelector(`[${RESULTS_ATTR}]`);
    if (!current) return;

    const data = getData();
    const sortHadFocus = document.activeElement?.classList.contains('sort__toggle') ?? false;

    current.replaceWith(catalogResultsView(data, actions));

    const found = root.querySelector('.filters__found');
    const show = root.querySelector('.filters__show');
    if (found) found.textContent = `Найдено ${foundLabel(data.products.length)}`;
    if (show) show.textContent = `Показать ${foundLabel(data.products.length)}`;

    if (sortHadFocus) root.querySelector<HTMLElement>('.sort__toggle')?.focus();
  };

  store.subscribe(refreshResults);

  root.addEventListener('change', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) || target.name !== 'category') return;

    const { categories } = store.getState().filters;
    setFilters({ categories: toggleCategory(categories, target.value, target.checked) });
  });

  root.addEventListener('input', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;

    if (target.name === 'priceFrom') setFilters({ priceFrom: parsePrice(target.value) });
    if (target.name === 'priceTo') setFilters({ priceTo: parsePrice(target.value) });

    if (target.name === 'search') {
      setFilters({ query: target.value });
      if (parseRoute(window.location.hash) !== 'catalog') window.location.hash = '#/catalog';
    }
  });

  root.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest('.sort__toggle')) {
      const state = store.getState();
      store.setState({ ...state, sort: state.sort === 'asc' ? 'desc' : 'asc' });
    }

    if (target.closest('.filters__reset')) {
      store.setState({ ...store.getState(), filters: EMPTY_FILTERS });

      const search = root.querySelector<HTMLInputElement>('input[name="search"]');
      if (search) search.value = '';

      if (parseRoute(window.location.hash) === 'catalog') page.replaceChildren(catalogView(getData(), actions));
    }
  });
}
