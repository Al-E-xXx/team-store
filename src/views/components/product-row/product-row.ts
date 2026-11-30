import { el } from '../../../shared/dom';
import { formatPrice } from '../../../shared/format';
import type { Product } from '../../../shared/types';

export function productRowView(product: Product, onBuy?: (product: Product) => void): HTMLElement {
  const buyButton = el('button', { class: 'button button--primary product-row__button', type: 'button' }, 'Купить');
  if (onBuy) {
    buyButton.onclick = () => onBuy(product);
  }

  return el('article', { class: 'product-row' },
    el('img', { class: 'product-row__image', src: product.image, alt: product.name }),
    el('div', { class: 'product-row__info' },
      el('h3', { class: 'product-row__title' }, product.name),
      el('ul', { class: 'product-row__specs' },
        ...product.specs.map((spec) => el('li', {}, spec)),
      ),
      ...(product.inStock ? [el('p', { class: 'product-row__stock' }, 'В наличии')] : []),
    ),
    el('div', { class: 'product-row__buy' },
      el('p', { class: 'product-row__price' }, formatPrice(product.price)),
      buyButton,
    ),
  );
}
