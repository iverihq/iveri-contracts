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
     * Only a completed ride, or one the driver ended because nobody came, can have a problem reported, and only for a while after it ended; `details.days` says how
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
    /** The driver has not said they are at the pickup, so nobody can have failed to come out yet. */
    NOT_AT_PICKUP = 'not-at-pickup',
    /** The driver has to wait a little longer before ending the ride; `details.allowedAt` says until when. */
    NO_SHOW_TOO_EARLY = 'no-show-too-early',
    /** Two of the planned periods overlap; `details.date` says on which day. */
    PLAN_OVERLAPS = 'plan-overlaps',
    /**
     * That week is over or too far ahead to plan; `details.currentWeekFrom` and `details.lastWeekFrom` are the Mondays
     * of the first and the last week that can be planned.
     */
    PLAN_WEEK_CLOSED = 'plan-week-closed',
    /**
     * The company takes no rides now; `details.opensAt` says when it does (null when no opening is in sight) and
     * `details.closedBecause` why, a `TaxiClosedReason`.
     */
    COMPANY_CLOSED = 'company-closed',
    /** The time asked for falls while the company is closed; `details.opensAt` is its next opening after it. */
    PICKUP_OUTSIDE_HOURS = 'pickup-outside-hours',
    /** A ride has to have stars before anything is said about it, and only for a while after it ended; `details.days`. */
    REMARK_WINDOW = 'remark-window',
    /** The driver has a ride to finish first. */
    BREAK_DURING_RIDE = 'break-during-ride',
    /** This ride's caller was already sent as many texts as there is room for; `details.limit` says how many. */
    CALLER_MESSAGES_FULL = 'caller-messages-full',
    /** The company sends no SMS, or the caller's number is not one an SMS can go to. */
    CALLER_NOT_REACHABLE = 'caller-not-reachable',
    /** The company booked this ride for a caller, so it moves it itself rather than suggesting a time to nobody. */
    BOOKED_BY_COMPANY = 'booked-by-company',
    /** The passenger has not answered the last suggestion yet; it has to be taken back before another is made. */
    SUGGESTION_OPEN = 'suggestion-open',
    /** The suggested time was taken back, replaced, answered already or ran out; the booking stands as it is shown. */
    SUGGESTION_OVER = 'suggestion-over',
}
