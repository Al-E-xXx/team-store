// Точка сборки: смонтировать каркас страницы, создать store, запустить роутер.
// В index.html только тег script — весь DOM строит код (el()).

import './style.css';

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
import type { CartRowData } from './views/components/cart-row/cart-row';
import { aboutView } from './views/about/about';
import { cartView } from './views/cart/cart';
import { catalogView } from './views/catalog/catalog';
import type { CatalogData } from './views/catalog/catalog';
import { headerView } from './views/layout/header';
import { notFoundView } from './views/notfound/notfound';

const header = el('header', { id: 'header', class: 'header' });
const page = el('main', { id: 'page' });
const app = el('div', { id: 'app' }, header, page);
document.body.append(app);

const cartStore = new Store<CartItem[]>([]);
const catalogStore = new Store<CatalogState>({ filters: EMPTY_FILTERS, sort: 'asc' });

const renderHeader = (): void => {
  const count = cartStore.getState().reduce((sum, item) => sum + item.quantity, 0);
  header.replaceChildren(headerView(count, catalogStore.getState().filters.query));
};
cartStore.subscribe(renderHeader);
renderHeader();

const toCartRow = (item: CartItem): CartRowData => ({
  name: item.product.name,
  image: item.product.image,
  unitPrice: item.product.price,
  quantity: item.quantity,
  total: item.product.price * item.quantity,
});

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

startRouter(page, {
  about: aboutView,
  cart: () => cartView(cartStore.getState().map(toCartRow)),
  catalog: () => catalogView(getCatalogData()),
  '404': notFoundView,
});

startCatalogController({
  root: app,
  page,
  store: catalogStore,
  getData: getCatalogData,
});
