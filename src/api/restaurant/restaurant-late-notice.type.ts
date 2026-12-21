/**
 * A diner telling the restaurant they will be late (`POST /me/reservations/:id/late`). Saying it again replaces the last
 * one; `DELETE` on the same address takes it back. The booking keeps its time: how long a table is held is the
 * restaurant's call.
 */
export interface ReportMyRestaurantLatenessRequest {
    /** One of `RESTAURANT_LATE_MINUTES_CHOICES`. */
    minutes: number;
}
