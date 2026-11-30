// Точка сборки: смонтировать каркас страницы, создать store, запустить роутер.
// В index.html только тег script — весь DOM строит код (el()).

import './style.css';

import { buyProduct, createCartPage } from './controllers/cart';
import { startCatalogController } from './controllers/catalog';
import { startRouter } from './controllers/router';
import { products } from './data/products';
import {
  EMPTY_FILTERS,
  countActiveFilters,
  countByCategory,
  filterProducts,
  getPriceRange,
  sortByPrice,
} from './models/products';
import { el } from './shared/dom';
import { Store } from './shared/store';
import type { CartItem, CatalogState } from './shared/types';
import { aboutView } from './views/about/about';
import { catalogView } from './views/catalog/catalog';
import type { CatalogActions, CatalogData } from './views/catalog/catalog';
import { headerView } from './views/layout/header';
import { notFoundView } from './views/notfound/notfound';

const header = el('header', { id: 'header', class: 'header' });
const page = el('main', { id: 'page' });
const app = el('div', { id: 'app' }, header, page);
document.body.append(app);

const cartStore = new Store<CartItem[]>([]);
const promoStore = new Store<string | null>(null);
const catalogStore = new Store<CatalogState>({ filters: EMPTY_FILTERS, sort: 'asc' });

const renderHeader = (): void => {
  const count = cartStore.getState().reduce((sum, item) => sum + item.quantity, 0);
  header.replaceChildren(headerView(count, catalogStore.getState().filters.query));
};
cartStore.subscribe(renderHeader);
renderHeader();

const getCatalogData = (): CatalogData => {
  const { filters, sort } = catalogStore.getState();

  return {
    products: sortByPrice(filterProducts(products, filters), sort),
    total: products.length,
    categories: countByCategory(products),
    filters,
    activeFilters: countActiveFilters(filters),
    sort,
    priceRange: getPriceRange(products),
  };
};

const catalogActions: CatalogActions = {
  onBuy: (product) => buyProduct(cartStore, product),
};

startRouter(page, {
  about: aboutView,
  cart: () => createCartPage(cartStore, promoStore),
  catalog: () => catalogView(getCatalogData(), catalogActions),
  '404': notFoundView,
});

startCatalogController({
  root: app,
  page,
  store: catalogStore,
  getData: getCatalogData,
  actions: catalogActions,
});
