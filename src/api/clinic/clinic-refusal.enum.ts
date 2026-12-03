/**
 * A clinic refusal a person can act on, sent as `details.reason` so a client says it in the reader's language rather than
 * showing the API's English.
 */
export enum ClinicRefusal {
    /** Somebody else holds that time, or the specialist, room or machine is no longer free. */
    TIME_TAKEN = 'time-taken',
    /** The visit is checked in, finished or cancelled, so it can no longer be moved. */
    NOT_BOOKED = 'not-booked',
    /** Too close to another session of the same treatment; `details.minDaysBetweenSessions` says how far apart. */
    SESSION_GAP = 'session-gap',
    /** The chosen specialist does not perform this treatment at this branch. */
    SPECIALIST_INELIGIBLE = 'specialist-ineligible',
    /** The bank refused to give the online payment back, or could not; nothing was returned and nothing recorded. */
    ONLINE_REFUND_FAILED = 'online-refund-failed',
    /** A refund of this online payment is still being confirmed with the bank; wait for it before asking again. */
    ONLINE_REFUND_PENDING = 'online-refund-pending',
    /** This clinic cannot give online payments back from here; the money goes back from the payment provider. */
    ONLINE_REFUND_UNAVAILABLE = 'online-refund-unavailable',
    /** The date is further ahead than the clinic takes bookings; `details.bookingHorizonDays` says how far. */
    BEYOND_BOOKING_HORIZON = 'beyond-booking-horizon',
}
