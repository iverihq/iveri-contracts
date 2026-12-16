/** Where one box is. `expected` is a parcel known from a shop's tracking before the forwarder has it. */
export enum ParcelStatus {
    EXPECTED = 'expected',
    AT_WAREHOUSE = 'at-warehouse',
    IN_TRANSIT = 'in-transit',
    ARRIVED = 'arrived',
    DELIVERED = 'delivered',
    LOST = 'lost',
}
