/** What money moved for. Only the first came to the company; every other one left it. */
export enum DealerMovementKind {
    PAYMENT = 'payment',
    /** Given back to a client. */
    REFUND = 'refund',
    /** A bill of one car. */
    BILL = 'bill',
    /** A bill of a whole shipment, counted once and not per car. */
    SHARED_BILL = 'shared-bill',
}
