import type { ShopperProductQuestion } from './shopper-product-question.type.js';

/** A signed-in shopper's own questions about one product, newest first, and whether they may ask another. */
export interface ShopperProductQuestions {
    items: ShopperProductQuestion[];
    /** False while as many of their questions wait for this shop as may (`PRODUCT_QUESTIONS_WAITING_MAX`), on any product. */
    canAsk: boolean;
}
