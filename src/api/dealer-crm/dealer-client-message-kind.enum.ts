/** What a dealer's own server writes to a client. */
export enum DealerClientMessageKind {
    /** The private page of the car, sent when somebody at the dealer presses the button. */
    CAR_LINK = 'car-link',
    /** The car came off the ship. Sent by itself. */
    CAR_ARRIVED = 'car-arrived',
    /** The car can be collected. Sent by itself. */
    CAR_READY = 'car-ready',
}
