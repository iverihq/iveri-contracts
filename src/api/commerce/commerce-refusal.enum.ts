/**
 * A Commerce refusal a person can act on, sent as `details.reason` so a client says it in the reader's language rather
 * than showing the API's English.
 *
 * Two audiences read these. The first six, `review-not-purchased`, `shop-on-break`, the five `discount-code-*` refusals
 * a checkout meets, the four from `questions-waiting-full` to `email-not-confirmed`, `not-available-yet` and `delivery-details-closed`
 * reach a shopper through `commerce-storefront-api`, which passes on the reason and nothing else; the rest are the
 * merchant's, in the panel. **A detail named here is the merchant's**: the shopfront never forwards one, because
 * `out-of-stock`'s `quantityAvailable` is exactly the number a shop must not publish. The one exception is
 * `discount-code-below-minimum`'s minimum, which the shop states on the code itself.
 */
export enum CommerceRefusal {
    /** Not enough stock for a line; `details.quantityAvailable` says how many could be sold (merchant only). */
    OUT_OF_STOCK = 'out-of-stock',
    /** The product, or the chosen variant of it, is no longer sold. */
    NOT_FOR_SALE = 'not-for-sale',
    /** The lines are priced in different currencies, so they cannot be one order. */
    MIXED_CURRENCY = 'mixed-currency',
    /** The order is paid, or called off, so there is nothing to pay now. */
    NOT_AWAITING_PAYMENT = 'not-awaiting-payment',
    /** The order has moved on or been paid for, so the shopper can no longer call it off. */
    NOT_CANCELLABLE = 'not-cancellable',
    /** The shopper's saved list holds as many products as it can; `details.limit` says how many. */
    SAVED_FULL = 'saved-full',
    /** Another product or category already has that web address. */
    SLUG_TAKEN = 'slug-taken',
    /** Another product or variant already has that SKU. */
    SKU_TAKEN = 'sku-taken',
    /** The product already has a variant with exactly these options. */
    VARIANT_OPTIONS_TAKEN = 'variant-options-taken',
    /** A product keeps at least one variant; archive the product instead. */
    LAST_VARIANT = 'last-variant',
    /** The adjustment would leave less stock than open orders hold; `details.quantityReserved` says how much they hold. */
    STOCK_BELOW_RESERVED = 'stock-below-reserved',
    /** A product holds at most `details.limit` images. */
    IMAGE_LIMIT = 'image-limit',
    /** Only a confirmed order can be prepared for shipping. */
    ORDER_NOT_CONFIRMED = 'order-not-confirmed',
    /** The order already has a shipment. */
    FULFILLMENT_EXISTS = 'fulfillment-exists',
    /** A courier collects only a packed shipment. */
    NOT_PACKED = 'not-packed',
    /** This shop is not set up to send couriers. */
    COURIERS_OFF = 'couriers-off',
    /**
     * The order, or its shipment, cannot make that move from where it is now, usually because somebody else moved it
     * first; `details.currentStatus` says where it is (merchant only).
     */
    ORDER_MOVED_ON = 'order-moved-on',
    /** Only a cancelled order that was paid online can be refunded here, and only once. */
    NOT_REFUNDABLE = 'not-refundable',
    /** The bank refused to give the money back, or could not; nothing was returned. Asking again tries once more. */
    REFUND_FAILED = 'refund-failed',
    /** A refund of this order is still being confirmed with the bank; it finishes on its own. */
    REFUND_PENDING = 'refund-pending',
    /** Only a shopper with a delivered order holding the product may review it. */
    REVIEW_NOT_PURCHASED = 'review-not-purchased',
    /** No discount code of this shop matches, or it is switched off, or it is for another currency than the order. */
    DISCOUNT_CODE_INVALID = 'discount-code-invalid',
    /** The code exists but is not valid today: it has not started or it has ended. */
    DISCOUNT_CODE_EXPIRED = 'discount-code-expired',
    /** The code has been used as many times as the shop allows. */
    DISCOUNT_CODE_USED_UP = 'discount-code-used-up',
    /** The code may be used once per shopper, and this shopper already used it. */
    DISCOUNT_CODE_ALREADY_USED = 'discount-code-already-used',
    /**
     * The goods do not reach the code's minimum; `details.minGoodsMinor` and `details.currency` say what it is. The
     * shopfront forwards those two, because the shop publishes them with the code.
     */
    DISCOUNT_CODE_BELOW_MINIMUM = 'discount-code-below-minimum',
    /** The shop already has a discount code with that text (merchant only). */
    DISCOUNT_CODE_TAKEN = 'discount-code-taken',
    /** The shop is on a break and takes no new orders; the shop's own read says until when. */
    SHOP_ON_BREAK = 'shop-on-break',
    /** As many of the shopper's questions wait for the shop's answer as may at once. */
    QUESTIONS_WAITING_FULL = 'questions-waiting-full',
    /** The shopper already waits for as many products as they may. */
    STOCK_ALERTS_FULL = 'stock-alerts-full',
    /** The variant can be bought now, so there is nothing to wait for. */
    STOCK_ALERT_IN_STOCK = 'stock-alert-in-stock',
    /** The shopper has not confirmed their email address, and the shop writes only to a confirmed one. */
    EMAIL_NOT_CONFIRMED = 'email-not-confirmed',
    /** The product is announced and cannot be bought yet; the product's own read says from when. Reaches a shopper. */
    NOT_AVAILABLE_YET = 'not-available-yet',
    /** A product is announced at most `details.maxDays` days ahead (merchant only). */
    AVAILABLE_FROM_TOO_FAR = 'available-from-too-far',
    /** The order has been sent or has ended, or is not paid for yet, so it has no day to move (merchant only). */
    SEND_BY_CLOSED = 'send-by-closed',
    /** An order is sent between `details.from` and `details.to`, both `YYYY-MM-DD` (merchant only). */
    SEND_BY_OUT_OF_RANGE = 'send-by-out-of-range',
    /** The shop has begun to prepare the order, or it ended, so the shopper can no longer change where it goes. */
    DELIVERY_DETAILS_CLOSED = 'delivery-details-closed',
    /**
     * The order would cost more than the page it was placed from showed: a sale ended, or the shop raised a price or its
     * delivery fee meanwhile. Nothing was placed; the client reads the basket again and shows the new total. Reaches a shopper.
     */
    PRICE_CHANGED = 'price-changed',
    /** A sale's first or last day is outside `details.from` to `details.to`, both `YYYY-MM-DD` (merchant only). */
    SALE_DAYS_OUT_OF_RANGE = 'sale-days-out-of-range',
    /** A sale that begins later was asked for products already on sale now; `details.productCount` says how many (merchant only). */
    ALREADY_ON_SALE = 'already-on-sale',
}
