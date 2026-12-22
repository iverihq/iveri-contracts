/** What cars travel in. */
export enum DealerShipmentKind {
    CONTAINER = 'container',
    /** A ship cars are driven onto. */
    CAR_CARRIER = 'car-carrier',
    LORRY = 'lorry',
}

/** Where a shipment is, in order. `UNLOADED` finishes it, and its cars can join another. */
export enum DealerShipmentStatus {
    PLANNED = 'planned',
    LOADED = 'loaded',
    DEPARTED = 'departed',
    ARRIVED = 'arrived',
    UNLOADED = 'unloaded',
}

/** The states in the order a shipment goes through them. */
export const DEALER_SHIPMENT_STATUSES: readonly DealerShipmentStatus[] = Object.freeze(
    Object.values(DealerShipmentStatus),
);

/** How a shared bill is divided over the cars. */
export enum DealerSplitMethod {
    EQUAL = 'equal',
    /** By whole numbers: a pickup that takes two places counts two. */
    WEIGHTS = 'weights',
    /** By amounts somebody typed, which must add up to the bill. */
    AMOUNTS = 'amounts',
}
