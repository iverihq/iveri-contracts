/** Where a courier has got to. Null on an order means nobody has been asked. */
export enum RestaurantDeliveryState {
    SEARCHING = 'searching',
    COURIER_ASSIGNED = 'courier-assigned',
    PICKED_UP = 'picked-up',
    IN_TRANSIT = 'in-transit',
    DELIVERED = 'delivered',
    /** No courier could be found, or the search was called off. The food never left. */
    UNDELIVERABLE = 'undeliverable',
    /** The courier could not hand it over and is bringing it back. Nobody can be asked again until it is back. */
    RETURNING = 'returning',
    /** Back at the restaurant. Staff send it again or call the order off. */
    RETURNED = 'returned',
}
