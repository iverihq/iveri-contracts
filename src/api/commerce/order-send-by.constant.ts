/** The most days a shop may say it needs to send an order. 0 is the same day. */
export const SHOP_DISPATCH_DAYS_MAX = 60;

/** The most days one product may need, longer than the shop's because it can be made to order. */
export const PRODUCT_DISPATCH_DAYS_MAX = 90;

/** How many days ahead the shop may move an order's day. */
export const ORDER_SEND_BY_MAX_DAYS_AHEAD = 180;

/** The longest the shop's words about a moved day may be, after trimming. */
export const ORDER_SEND_BY_NOTE_MAX_LENGTH = 300;
