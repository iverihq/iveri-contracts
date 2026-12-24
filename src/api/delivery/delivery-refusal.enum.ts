/**
 * A delivery refusal a person can act on, sent as `details.reason` so a sender's or a courier's app says it in the
 * reader's language rather than showing the API's English. A company whose licence has lapsed is refused with the
 * platform's own `licence-inactive`, which is not repeated here.
 */
export enum DeliveryRefusal {
    /** The price was not accepted in time, so the delivery has to be requested again. */
    QUOTE_EXPIRED = 'quote-expired',
    /** A courier is being found or already has the parcel, so the delivery can no longer be cancelled. */
    NOT_CANCELLABLE = 'not-cancellable',
    /** The delivery has already moved past that step, or ended; refreshing shows where it stands. */
    JOB_MOVED_ON = 'job-moved-on',
    /** The delivery was given to another courier, or was never this courier's. */
    NOT_ASSIGNED_COURIER = 'not-assigned-courier',
    /** The proof photo is larger than the API takes; `details.maxMegabytes` says how large it may be. */
    PHOTO_TOO_LARGE = 'photo-too-large',
    /** The proof photo is neither a JPEG nor a PNG. */
    PHOTO_FORMAT = 'photo-format',
    /** The proof photo could not be read as an image. */
    PHOTO_UNREADABLE = 'photo-unreadable',
    /** The delivery already holds as many proof photos as it takes; `details.limit` says how many. */
    PHOTO_LIMIT = 'photo-limit',
    /** The same photo is still being stored, or its upload ran out of time; sending it again finishes it. */
    PHOTO_RETRY = 'photo-retry',
    /** The sender already keeps as many saved addresses as one person may; `details.limit` says how many. */
    PLACES_FULL = 'places-full',
    /** The sender already has a saved address by that name (compared without case). */
    PLACE_NAME_TAKEN = 'place-name-taken',
    /** A problem was already reported for this delivery; there is one report per delivery. */
    ISSUE_ALREADY_REPORTED = 'issue-already-reported',
    /**
     * Only a delivery that was delivered or brought back can have a problem reported, and only for a while after it
     * ended; `details.days` says how long.
     */
    ISSUE_WINDOW = 'issue-window',
    /**
     * The chosen collection time is too soon or too far ahead; `details.minLeadMinutes` and `details.maxDays` say how
     * soon and how far it may be.
     */
    PICKUP_TIME = 'pickup-time',
    /** A hand-over wish the courier could not follow without a detail that is missing; `details.field` names it. */
    WISH_INCOMPLETE = 'wish-incomplete',
    /** The delivery cannot be finished before the courier types in the code the recipient was given. */
    CODE_REQUIRED = 'code-required',
    /** Not the right code; `details.attemptsLeft` says how many more tries there are. */
    CODE_WRONG = 'code-wrong',
    /** Too many wrong codes. Only the sender can go on: with a new code, or without one. */
    CODE_LOCKED = 'code-locked',
    /** A code cannot be asked for together with leaving the parcel with a neighbour, who was never told it. */
    CODE_WITH_NEIGHBOUR = 'code-with-neighbour',
    /**
     * The company takes no new deliveries now; `details.opensAt` says when it does (null when no opening is in sight) and
     * `details.closedBecause` why, a `DeliveryClosedReason`.
     */
    COMPANY_CLOSED = 'company-closed',
    /** The chosen collection time falls while the company is closed; `details.opensAt` is its next opening after it. */
    PICKUP_OUTSIDE_HOURS = 'pickup-outside-hours',
    /** Larger than the company carries; `details.largestSize` is the largest it takes, a `DeliveryParcelSize`. */
    PARCEL_TOO_LARGE = 'parcel-too-large',
    /** Needs care the company cannot give; `details.refusedCare` lists which of those asked for, `DeliveryParcelCare`. */
    PARCEL_CARE_REFUSED = 'parcel-care-refused',
    /** Couriers are already shown as many notices as there is room for; `details.limit` says how many. */
    NOTICES_FULL = 'notices-full',
    /** The sender already marked as many couriers this way as one person may; `details.limit` says how many. */
    COURIER_MARKS_FULL = 'courier-marks-full',
    /** The link to this parcel was sent as many times as it may be; `details.limit` says how many. */
    LINK_MESSAGES_FULL = 'link-messages-full',
    /** Neither a number an SMS can go to nor an email address was given, so there is nobody to send the link to. */
    LINK_MESSAGE_NOBODY = 'link-message-nobody',
    /** The answer from the link changed as many times as it may; `details.limit` says how many. */
    RECEIVER_ANSWERS_FULL = 'receiver-answers-full',
    /** Two of the planned periods overlap, a neighbouring week's included; `details.date` is the day of the later one. */
    PLAN_OVERLAPS = 'plan-overlaps',
    /** That week is over or too far ahead to plan; `details.currentWeekFrom` and `details.lastWeekFrom` are the ends. */
    PLAN_WEEK_CLOSED = 'plan-week-closed',
    /** The courier has a delivery to finish first, so no break begins; `details.jobId` is that one. */
    BREAK_DURING_JOB = 'break-during-job',
}
