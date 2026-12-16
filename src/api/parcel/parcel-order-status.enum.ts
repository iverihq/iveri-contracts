/** The shop's view of a purchase. Where the goods are after the warehouse is told by their parcels. */
export enum ParcelOrderStatus {
    PLACED = 'placed',
    SHIPPED = 'shipped',
    AT_WAREHOUSE = 'at-warehouse',
    ARRIVED = 'arrived',
    DELIVERED = 'delivered',
    REFUNDED = 'refunded',
    CANCELLED = 'cancelled',
    LOST = 'lost',
}
