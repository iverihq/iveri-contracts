/**
 * A taxi refusal a person can act on, sent as `details.reason` so a passenger's or a driver's app says it in the
 * reader's language rather than showing the API's English. A company whose licence has lapsed is refused with the
 * platform's own `licence-inactive`, which is not repeated here.
 */
export enum TaxiRefusal {
    /** The fare was not accepted in time, so the ride has to be requested again. */
    QUOTE_EXPIRED = 'quote-expired',
    /** The driver is on the way or the ride has ended, so it can no longer be cancelled. */
    NOT_CANCELLABLE = 'not-cancellable',
    /** The ride has already moved past that step, or ended; refreshing shows where it stands. */
    RIDE_MOVED_ON = 'ride-moved-on',
    /** The ride was given to another driver, or was never this driver's. */
    NOT_ASSIGNED_DRIVER = 'not-assigned-driver',
    /**
     * A ride booked ahead falls outside the window the company takes bookings for; `details.minLeadMinutes` and
     * `details.maxDays` say what it is.
     */
    SCHEDULE_WINDOW = 'schedule-window',
    /** The passenger already keeps as many saved places as there is room for; `details.limit` says how many. */
    PLACES_FULL = 'places-full',
    /** The passenger already has a saved place with that name. */
    PLACE_NAME_TAKEN = 'place-name-taken',
    /** A problem was already reported for this ride; there is one report per ride. */
    ISSUE_ALREADY_REPORTED = 'issue-already-reported',
    /**
     * Only a completed ride can have a problem reported, and only for a while after it ended; `details.days` says how
     * long.
     */
    ISSUE_WINDOW = 'issue-window',
    /** The driver already reported something found after this ride; there is one report per ride. */
    FOUND_ITEM_ALREADY_REPORTED = 'found-item-already-reported',
    /**
     * Only a completed ride can have something found after it, and only for a while after it ended; `details.days` says
     * how long.
     */
    FOUND_ITEM_WINDOW = 'found-item-window',
    /** The company already handed the item back or stopped keeping it. */
    FOUND_ITEM_CLOSED = 'found-item-closed',
    /** Drivers are already shown as many notices as there is room for; `details.limit` says how many. */
    NOTICES_FULL = 'notices-full',
    /** The passenger already keeps as many drivers of that kind as there is room for; `details.limit` says how many. */
    DRIVER_MARKS_FULL = 'driver-marks-full',
    /** A passenger asked for this ride themselves, so the company can neither accept its fare nor call it off here. */
    NOT_BOOKED_BY_COMPANY = 'not-booked-by-company',
}
