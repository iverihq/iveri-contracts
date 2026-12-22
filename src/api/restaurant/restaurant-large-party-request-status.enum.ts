/** How a diner's question about a table for a large party ended, or that it has not. */
export enum RestaurantLargePartyRequestStatus {
    WAITING = 'waiting',
    /** Staff booked it; the booking is an ordinary one of the diner's. */
    BOOKED = 'booked',
    DECLINED = 'declined',
    /** The diner took it back. */
    WITHDRAWN = 'withdrawn',
    /** Nobody answered before the time asked for had passed. */
    EXPIRED = 'expired',
}
