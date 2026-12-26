/** What a sender pays when their parcel comes back. Each company chooses for itself. */
export enum DeliveryReturnPriceKind {
    /** Nothing. How it is until a company chooses. */
    NOBODY = 'nobody',
    /** One price for every return. */
    FIXED = 'fixed',
    /** A share of the delivery's own price. */
    SHARE = 'share',
}
