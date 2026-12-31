/** What a shop tells a shopper about an order. */
export enum OrderMessageKind {
    /** The parcel left the shop. */
    SENT = 'sent',
    /** The shop called the order off. By email only. */
    CALLED_OFF = 'called-off',
    /** The money of an order called off went back. By email only. */
    REFUNDED = 'refunded',
}
