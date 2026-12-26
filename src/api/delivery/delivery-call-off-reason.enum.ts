/**
 * Why the company called off a delivery a courier already had. The sender and the courier both read it, so no value blames
 * either of them.
 */
export enum DeliveryCallOffReason {
    /** The sender asked the company to. */
    SENDER_ASKED = 'sender-asked',
    /** The company cannot carry it out now. */
    CANNOT_CARRY_OUT = 'cannot-carry-out',
    /** The parcel cannot be collected at the pickup. */
    PICKUP_PROBLEM = 'pickup-problem',
    /** The company does not carry a parcel like this one. */
    PARCEL_NOT_CARRIED = 'parcel-not-carried',
    OTHER = 'other',
}
