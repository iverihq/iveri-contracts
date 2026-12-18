/** How a forwarder's declaration compares with what the shop's order says was paid. */
export enum ParcelDeclaredCheck {
    /** Within the larger of 2 ₾ and 3% of what was paid (`PARCEL_LIMITS.declaredTolerance*`), in lari at the order's day. */
    MATCHES = 'matches',
    /** Further apart than that. */
    DIFFERS = 'differs',
    /** Declared in a currency none of the compared orders was paid in. */
    WRONG_CURRENCY = 'wrong-currency',
    /** The declaration names the parcel by an order number of the household instead of its tracking. */
    REFERENCE_IS_ORDER_NUMBER = 'reference-is-order-number',
    /** A rate either side needs is not there yet; nothing is guessed. */
    RATE_PENDING = 'rate-pending',
    /** No declared value, or no order tied to the parcel. */
    NOTHING_TO_COMPARE = 'nothing-to-compare',
}
