/**
 * Why stock moved. `receipt` and `sale-return` bring units in; the rest take them out, oldest units first. A movement
 * carries the units' cost at landed cost, so stock value and the cost of what was sold always add up.
 */
export enum ParcelStockMovementKind {
    /** Arrived units put into stock, from a parcel or entered by hand. */
    RECEIPT = 'receipt',
    SALE = 'sale',
    /** A buyer brought units back and they went back on the shelf. */
    SALE_RETURN = 'sale-return',
    /** Sent back to the shop the reseller bought them from. */
    RETURN_TO_SHOP = 'return-to-shop',
    GIFT = 'gift',
    /** Damaged or lost. */
    WRITE_OFF = 'write-off',
}
