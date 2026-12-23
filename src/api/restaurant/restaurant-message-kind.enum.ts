/** What a restaurant tells a diner, and may tell them by SMS. */
export enum RestaurantMessageKind {
    RESERVATION_REMINDER = 'reservation-reminder',
    /** Only an order somebody collects. Nothing is sent about it while the switch is off. */
    ORDER_READY = 'order-ready',
}
