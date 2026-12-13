import type { CommerceAppProduct } from './commerce-app-product.interface.js';

/** One page of the shop's products, as the shopfront answers `GET /catalog/products`. */
export interface CommerceAppProductsPage {
    items: CommerceAppProduct[];
    total: number;
    limit: number;
    offset: number;
}
