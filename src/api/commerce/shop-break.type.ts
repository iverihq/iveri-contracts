import type { Nullable } from '../../type/nil.type.js';

/**
 * A break the shop is on now, as a shopper sees it: the catalogue stays open and no new order is taken. Sent only while
 * it is on, by the shop's own calendar; an order placed before it is paid and delivered as usual.
 */
export interface ShopBreak {
    /** The first day orders are taken again, `YYYY-MM-DD` in the shop's time zone. Null: the shop has not said. */
    reopensOn: Nullable<string>;
    /** The shop's own words to shoppers, in whatever language it wrote them. Plain text. */
    message: Nullable<string>;
}
