/** What a shop tells a shopper about an order on its way to them. */
export enum OrderMessageKind {
    /** The parcel left the shop. */
    SENT = 'sent',
    /** The parcel is packed and waits for the shopper at the shop. */
    READY_TO_COLLECT = 'ready-to-collect',
}
