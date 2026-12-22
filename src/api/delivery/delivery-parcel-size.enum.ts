/**
 * How big a parcel is, in words a sender can judge by eye. No measurements are taken, and **the size never changes the
 * price**: it is there so a courier knows what they are accepting.
 */
export enum DeliveryParcelSize {
    /** Fits in a bag: documents, a phone, a book. */
    SMALL = 'small',
    /** One box a person carries in their hands. */
    MEDIUM = 'medium',
    /** Needs the boot of a car. */
    LARGE = 'large',
    /** Needs a van, or a second person to lift it. */
    BULKY = 'bulky',
}
