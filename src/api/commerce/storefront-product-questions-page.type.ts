import type { StorefrontProductQuestion } from './storefront-product-question.type.js';

/** A product's answered questions, the newest answer first, one page at a time. */
export interface StorefrontProductQuestionsPage {
    items: StorefrontProductQuestion[];
    total: number;
    limit: number;
    offset: number;
}
