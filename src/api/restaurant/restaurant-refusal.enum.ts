/**
 * A restaurant refusal a person can act on, sent as `details.reason` so a client says it in the reader's language rather
 * than showing the API's English. A diner meets the ordering and booking ones; staff meet the bill, kitchen and set-up
 * ones as well.
 */
export enum RestaurantRefusal {
    /** A dish is off the menu or cannot be ordered right now; `details.itemId` names it. */
    DISH_UNAVAILABLE = 'dish-unavailable',
    /**
     * A dish is outside its hours or its category's at the time the kitchen would make it; `details.itemId` names it. For
     * another time it may be fine.
     */
    DISH_NOT_SERVED = 'dish-not-served',
    /**
     * The order would cost more than the page showed: a dish of the day or an offer ended, or a price or the delivery fee
     * went up. Nothing was placed; `details.totalMinor` is the new total and `details.currency` its currency.
     */
    PRICE_CHANGED = 'price-changed',
    /** The branch is not taking orders of that kind (eaten in, taken away, delivered, or from the table). */
    CHANNEL_CLOSED = 'channel-closed',
    /** This restaurant cannot take money online, so the order has to be paid at the restaurant. */
    ONLINE_PAYMENT_UNAVAILABLE = 'online-payment-unavailable',
    /** Paying at the restaurant needs an account; a guest pays online. */
    SIGN_IN_TO_PAY = 'sign-in-to-pay',
    /** A delivery is below the branch's minimum; `details.shortOfMinimumMinor` says by how much. */
    BELOW_DELIVERY_MINIMUM = 'below-delivery-minimum',
    /** The branch is closed now, so an order has to be for a later time. */
    CLOSED_NOW = 'closed-now',
    /** That time is too soon to be ready or too far ahead. */
    TIME_UNAVAILABLE = 'time-unavailable',
    /** The branch is closed at the time chosen. */
    CLOSED_AT_TIME = 'closed-at-time',
    /**
     * The branch is closed that whole day, a holiday say, so nothing can be ordered or booked online for it;
     * `details.closedOn` is the day (`YYYY-MM-DD`).
     */
    CLOSED_ON_DAY = 'closed-on-day',
    /** The address is further than the branch delivers. */
    OUT_OF_DELIVERY_RANGE = 'out-of-delivery-range',
    /** The branch has stopped trading, so nothing can be ordered or booked there. */
    BRANCH_CLOSED = 'branch-closed',
    /** The order can no longer be paid for: it is paid, cancelled or past paying online. */
    ORDER_NOT_PAYABLE = 'order-not-payable',
    /** The payment page could not be opened; trying again may work. */
    PAYMENT_PAGE_FAILED = 'payment-page-failed',
    /** An order is reviewed once it has reached the diner, and a visit once its booking is completed. */
    REVIEW_TOO_EARLY = 'review-too-early',
    /** The order, or the visit, has already been reviewed. */
    ALREADY_REVIEWED = 'already-reviewed',
    /** The visit was too long ago to review. */
    REVIEW_CLOSED = 'review-closed',
    /** The order has not reached the diner yet, did so too long ago, or was not placed online. */
    PROBLEM_REPORT_CLOSED = 'problem-report-closed',
    /** Somebody has already said what was wrong with the order. */
    PROBLEM_ALREADY_REPORTED = 'problem-already-reported',
    /**
     * Saying "I'm here" is only for an online order somebody collects, close to its time and before it is handed over;
     * `details.arrivalFrom` is when it opens, if it still will.
     */
    ARRIVAL_CLOSED = 'arrival-closed',
    /** The order was not placed online, is not paid yet, or is already ready or finished, so its time cannot be changed. */
    EXPECTED_TIME_CLOSED = 'expected-time-closed',
    /** The branch does not take bookings. */
    BOOKINGS_OFF = 'bookings-off',
    /** A party that size is arranged by phone. */
    PARTY_TOO_LARGE = 'party-too-large',
    /** The branch does not take questions about a table for a large party, so they have to call. */
    LARGE_PARTY_REQUESTS_OFF = 'large-party-requests-off',
    /** A party that size can book online; `details.maxPartySize` is the largest that can. */
    LARGE_PARTY_NOT_NEEDED = 'large-party-not-needed',
    /** The question has been answered or taken back, or its time has passed. */
    LARGE_PARTY_REQUEST_ENDED = 'large-party-request-ended',
    /** That time cannot be booked. */
    BOOKING_TIME_UNAVAILABLE = 'booking-time-unavailable',
    /** The part of the room chosen is not offered for a choice there, or not any more. */
    AREA_NOT_OFFERED = 'area-not-offered',
    /** No table is free at that time in the part of the room chosen; elsewhere there may be. */
    AREA_FULL = 'area-full',
    /** Somebody else has the table, or one of the tables, at that time. */
    TABLE_TAKEN = 'table-taken',
    /** No single table seats the party, so staff choose tables to push together. */
    NO_TABLE_FITS = 'no-table-fits',
    /** The booking is seated, completed, cancelled or a no-show, so it can no longer be changed. */
    BOOKING_FINISHED = 'booking-finished',
    /** The booking cannot make that move from where it is now, usually because somebody else moved it first. */
    BOOKING_MOVED_ON = 'booking-moved-on',
    /**
     * The restaurant pauses online booking for somebody after repeated no-shows; `pausedUntil` says until when. Staff
     * can still book them.
     */
    BOOKING_PAUSED = 'booking-paused',
    /** A time that suits is free, so there is nothing to wait for; `details.freeTimes` says which. */
    WAITLIST_TIMES_FREE = 'waitlist-times-free',
    /** They have booked, left the list, or the evening has passed. */
    WAITLIST_ENDED = 'waitlist-ended',
    /** No table that suits them is free, so there is nothing to tell them. */
    WAITLIST_NOTHING_FREE = 'waitlist-nothing-free',
    /** The diner has no confirmed address, so staff have to call. */
    WAITLIST_NO_EMAIL = 'waitlist-no-email',
    /** Too early or too late to say online that they are running late, or the booking has been seated or has ended. */
    LATE_NOTICE_CLOSED = 'late-notice-closed',
    /** The branch does not let diners choose dishes ahead for a booking. */
    DISHES_AHEAD_OFF = 'dishes-ahead-off',
    /**
     * Too close to the booking to choose or change its dishes, or it has been seated or has ended;
     * `details.changeUntil` is when choosing closed.
     */
    DISHES_AHEAD_CLOSED = 'dishes-ahead-closed',
    /** The dishes chosen ahead are already in the kitchen. */
    DISHES_ALREADY_SENT = 'dishes-already-sent',
    /** The dishes chosen ahead are sent once the party is at its table. */
    BOOKING_NOT_SEATED = 'booking-not-seated',
    /**
     * The branch has paused takeaway and delivery orders for a while because it is busy; `pausedUntil` says until when.
     * An order for a time after that is still taken.
     */
    ONLINE_ORDERS_PAUSED = 'online-orders-paused',
    /** Fewer portions of a dish are left today than were asked for; `itemId` and `portionsLeft` say which and how many. */
    NOT_ENOUGH_LEFT = 'not-enough-left',
    /** The order is completed or cancelled. */
    ORDER_FINISHED = 'order-finished',
    /** The order cannot make that move from where it is now, usually because somebody else moved it first. */
    ORDER_MOVED_ON = 'order-moved-on',
    /** The kitchen can only change plates on an order that is in the kitchen or ready. */
    NOT_IN_KITCHEN = 'not-in-kitchen',
    /** The bill is settled or cancelled. */
    BILL_CLOSED = 'bill-closed',
    /** More than is owing on the bill; `details.balanceMinor` says what is. */
    MORE_THAN_OWING = 'more-than-owing',
    /** Somebody has already paid for one of the dishes named; `details.lineId` says which. */
    DISH_ALREADY_PAID = 'dish-already-paid',
    /** The dishes named do not come to that amount, because the bill has moved; `details.amountMinor` says what they do. */
    BILL_CHANGED = 'bill-changed',
    /** More than is left of the payment to give back; `details.refundableMinor` says what is. */
    REFUND_EXCEEDS_PAYMENT = 'refund-exceeds-payment',
    /** The bill still has orders to finish. */
    BILL_ORDERS_OPEN = 'bill-orders-open',
    /** The bill still has money owing. */
    BILL_MONEY_OWING = 'bill-money-owing',
    /**
     * The table a party is being moved to is not as it was shown: somebody sat down there, or the bill it was to be
     * joined with has gone.
     */
    FLOOR_CHANGED = 'floor-changed',
    /** Money has been taken on both bills, so they cannot be joined; settle one of them first. */
    BOTH_BILLS_PAID = 'both-bills-paid',
    /** The restaurant's public address changes only while it is unpublished. */
    UNPUBLISH_FIRST = 'unpublish-first',
    /** The restaurant's profile has not been set up, so nothing can be ordered yet. */
    SETUP_INCOMPLETE = 'setup-incomplete',
    /** Not a booking still ahead or, for its diner, too long before it (`RESTAURANT_CONFIRMATION_HOURS_BEFORE`). */
    CONFIRMATION_CLOSED = 'confirmation-closed',
    /** The evening has ended or was called off, so it does not change any more. */
    EVENING_OVER = 'evening-over',
    /** The branch has another evening in those hours (`details.eveningId`). */
    EVENING_OVERLAPS = 'evening-overlaps',
}
