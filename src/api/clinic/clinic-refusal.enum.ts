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
    /** The visit can no longer be cancelled online (too close to its time, or no longer booked); the clinic can. */
    CANCEL_CLOSED = 'cancel-closed',
    /** The visit can no longer be moved online (too close to its time, or no longer booked); the clinic can. */
    MOVE_CLOSED = 'move-closed',
    /** This visit has already been reviewed; there is one review per visit. */
    ALREADY_REVIEWED = 'already-reviewed',
    /** The consent form changed while it was being read; the new version has to be read before signing. */
    CONSENT_CHANGED = 'consent-changed',
    /** The visit is not waiting for a deposit any more (paid, or the time was released). */
    DEPOSIT_NOT_DUE = 'deposit-not-due',
    /** Somebody changed the visit first; `details.currentStatus` is what it is now. */
    VISIT_MOVED_ON = 'visit-moved-on',
    /** A session is written up only once the client has checked in. */
    NOT_CHECKED_IN = 'not-checked-in',
    /** This session has already been written up; correct the entry instead. */
    SESSION_LOGGED = 'session-logged',
    /** This entry has already been corrected; correct the newest one. */
    ENTRY_CORRECTED = 'entry-corrected',
    /** The screening questions have not been answered for this visit. */
    SCREENING_MISSING = 'screening-missing',
    /** The treatment's current consent form has not been signed for this visit. */
    CONSENT_MISSING = 'consent-missing',
    /** The visit was cancelled or nobody came, so nothing can be paid towards it. */
    VISIT_NOT_HELD = 'visit-not-held',
    /** The visit is already paid in full. */
    VISIT_PAID = 'visit-paid',
    /** The amount is more than the visit still owes; `details.dueMinor` is what it owes. */
    MORE_THAN_DUE = 'more-than-due',
    /** The course has no sessions left. */
    COURSE_USED_UP = 'course-used-up',
    /** The course covers nothing on this visit. */
    COURSE_NOT_APPLICABLE = 'course-not-applicable',
    /** The part of the visit the course covers is already paid for. */
    COURSE_PART_SETTLED = 'course-part-settled',
    /** The course is no longer sold. */
    COURSE_RETIRED = 'course-retired',
    /** This payment has already been given back in full. */
    ALREADY_REFUNDED = 'already-refunded',
    /** The amount is more than is left to give back; `details.remainingMinor` is what is left. */
    MORE_THAN_REFUNDABLE = 'more-than-refundable',
    /** The client does not hold that much bonus. */
    BONUS_INSUFFICIENT = 'bonus-insufficient',
    /** A treatment keeps at least one option, so its last one cannot be removed. */
    LAST_OPTION = 'last-option',
    /** This clinic does not take payments online, so it cannot ask for a deposit or set a rule for one. */
    DEPOSITS_UNAVAILABLE = 'deposits-unavailable',
    /** The clinic's public address changes only while it is unpublished. */
    UNPUBLISH_FIRST = 'unpublish-first',
    /** Another article already uses this address. */
    ARTICLE_ADDRESS_TAKEN = 'article-address-taken',
    /** The picture is larger than allowed; `details.maxMegabytes` says how large it may be. */
    PICTURE_TOO_LARGE = 'picture-too-large',
    /** The picture is not a JPEG, PNG or WebP, or could not be read. */
    PICTURE_UNREADABLE = 'picture-unreadable',
    /** The branch is closed on that day; `details.closedOn` is the day, in the branch's zone. */
    BRANCH_CLOSED = 'branch-closed',
    /**
     * The clinic pauses online booking for a client after repeated no-shows; `details.pausedUntil` says until when.
     * Reception can still book them.
     */
    BOOKING_PAUSED = 'booking-paused',
    /** The client already has as many requests for an earlier time waiting as allowed; `details.limit` says how many. */
    WAITLIST_FULL = 'waitlist-full',
    /** The client is already waiting for this treatment at this branch. */
    ALREADY_WAITING = 'already-waiting',
    /** The request for an earlier time is no longer waiting (booked, closed, withdrawn or past its days). */
    WAITLIST_NOT_WAITING = 'waitlist-not-waiting',
    /**
     * The visit is not one a client can say they are late for now: it is not booked, or it starts more than
     * `CLINIC_LATE_NOTICE_HOURS_BEFORE` hours away or began more than `CLINIC_LATE_NOTICE_MINUTES_AFTER` minutes ago.
     */
    LATE_NOTICE_CLOSED = 'late-notice-closed',
    /**
     * The visit is not one a client can confirm now: it is not booked, it has begun, or it starts more than
     * `CLINIC_CONFIRM_HOURS_BEFORE` hours away. `details.currentStatus` is what it is.
     */
    CONFIRM_CLOSED = 'confirm-closed',
    /** A client is asked back only after a completed visit; `details.currentStatus` is what this one is. */
    VISIT_NOT_COMPLETED = 'visit-not-completed',
    /** The clinic's question about moving the visit was answered or taken back, or no longer matters. */
    MOVE_REQUEST_CLOSED = 'move-request-closed',
    /** The time is not among those the clinic offers now; it changed its offer while it was being read. */
    MOVE_OFFER_CHANGED = 'move-offer-changed',
    /**
     * The visit is not one a client can say they have arrived for now: it is not booked, or it starts more than
     * `CLINIC_ARRIVAL_MINUTES_BEFORE` minutes away or began more than `CLINIC_ARRIVAL_MINUTES_AFTER` minutes ago.
     * `details.currentStatus` is what it is.
     */
    ARRIVAL_CLOSED = 'arrival-closed',
    /** The branch cannot call back then any more (the time has passed, or the day closed); read `callback-times` again. */
    CALLBACK_TIME_GONE = 'callback-time-gone',
    /** The client already has a call back waiting; it is changed rather than added to. */
    CALLBACK_WAITING = 'callback-waiting',
    /** The clinic has already answered this request, so it can no longer be changed. */
    CALLBACK_ANSWERED = 'callback-answered',
    /** The clinic already has as many notices that have not ended as allowed; `details.limit` says how many. */
    NOTICES_FULL = 'notices-full',
    /**
     * The visit is not one a client can ask an earlier time for now: it is not booked, waits for its deposit, or starts in
     * less than `CLINIC_EARLIER_WISH_MIN_HOURS_BEFORE` hours. `details.currentStatus` is what it is.
     */
    EARLIER_WISH_CLOSED = 'earlier-wish-closed',
    /** The visit is with another specialist, or the signed-in person is no specialist here; reception can finish it. */
    NOT_OWN_VISIT = 'not-own-visit',
}
