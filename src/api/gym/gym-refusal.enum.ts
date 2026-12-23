/**
 * A gym refusal a person can act on, sent as `details.reason` so a client says it in the reader's language rather than
 * showing the API's English. Booking a place and the door keep their own enums, `GymBookingRefusal` and
 * `GymCheckInRefusal`; these are the rest, and no value is shared with either.
 */
export enum GymRefusal {
    /** The trainer has time off then. */
    TRAINER_AWAY = 'trainer-away',
    /** Outside the trainer's working hours. */
    TRAINER_NOT_WORKING = 'trainer-not-working',
    /** The trainer does not take personal sessions booked by members. */
    TRAINER_NO_PERSONAL = 'trainer-no-personal',
    /** The trainer or the room already has a session at that time. */
    TIME_TAKEN = 'time-taken',
    /** The trainer does not work at that branch. */
    TRAINER_OTHER_BRANCH = 'trainer-other-branch',
    /** The session has started, so it, or a place in it, can no longer be given up. */
    SESSION_STARTED = 'session-started',
    /** A session cannot be made smaller than the people already booked; `details.bookedCount` says how many. */
    CAPACITY_BELOW_BOOKED = 'capacity-below-booked',
    /** The trainer already has time off overlapping those days. */
    TIME_OFF_OVERLAP = 'time-off-overlap',
    /** The plan is no longer sold. */
    PLAN_OFF_SALE = 'plan-off-sale',
    /** The member already has that plan on those days. */
    PLAN_OVERLAP = 'plan-overlap',
    /** The member cannot freeze this membership themselves; the desk can. */
    FREEZE_AT_DESK = 'freeze-at-desk',
    /** Only a current or upcoming membership can be frozen. */
    FREEZE_NOT_CURRENT = 'freeze-not-current',
    /** More days than the membership has left to freeze; `details.freezeDaysLeft` says how many it has. */
    FREEZE_DAYS_EXCEEDED = 'freeze-days-exceeded',
    /** Those days overlap another freeze or a renewal already paid for. */
    FREEZE_OVERLAP = 'freeze-overlap',
    /** More than is left of the payment to give back. */
    REFUND_EXCEEDS_PAYMENT = 'refund-exceeds-payment',
    /** The branch is closed, so nobody is let in there. */
    BRANCH_CLOSED = 'branch-closed',
    /** The same code was scanned a moment ago. */
    JUST_SCANNED = 'just-scanned',
    /** The promo code cannot be used. Which rule refused it is not said: a code is not an oracle for its limits. */
    PROMO_INVALID = 'promo-invalid',
    /** The member already has an app account, so there is nothing to invite. */
    MEMBER_HAS_ACCOUNT = 'member-has-account',
    /** This account already belongs to a member of this gym. */
    ALREADY_A_MEMBER = 'already-a-member',
    /** The email confirmation link is too old; a new one is sent from the account. */
    LINK_EXPIRED = 'link-expired',
    /** The member has already signed this version of the waiver. */
    WAIVER_SIGNED = 'waiver-signed',
    /** This month's free guest visits are used; `details.resetsOn` is the date the count starts again. */
    GUEST_PASSES_USED = 'guest-passes-used',
    /** Guest visits ride on a membership that is current today, so not a frozen, ended, unpaid or future one. */
    GUEST_PASS_NOT_CURRENT = 'guest-pass-not-current',
    /**
     * Only a trainer who has a personal session with the member (booked, attended or missed) writes notes about them;
     * the screen was stale, for example the only session was called off.
     */
    NOT_THEIR_TRAINER = 'not-their-trainer',
    /**
     * Somebody else holds that numbered place in the class (or took it a moment ago). The member or the desk picks
     * another; the class itself may still have room.
     */
    PLACE_TAKEN = 'place-taken',
    /**
     * The challenge has started, so its metric, target and dates are fixed: changing them would move somebody's finish
     * under them. The wording, the reward and archiving still change.
     */
    CHALLENGE_STARTED = 'challenge-started',
    /** The member has not reached the challenge's target (yet), so there is no reward to hand over. */
    CHALLENGE_NOT_COMPLETED = 'challenge-not-completed',
    /** The challenge names no reward, so there is nothing to record as handed over. */
    CHALLENGE_NO_REWARD = 'challenge-no-reward',
    /** A product in the sale was taken off sale while the desk had it on screen. The desk sells it without that line. */
    PRODUCT_OFF_SALE = 'product-off-sale',
    /**
     * Only a class the member was marked at can be rated, once it is over: not a personal session, not a class they
     * missed or gave up, not one still to come.
     */
    RATING_NOT_OPEN = 'rating-not-open',
    /** Ratings close a set number of days after the class (`details.closedAt` says when this one closed). */
    RATING_CLOSED = 'rating-closed',
    /**
     * The branch is closed that day (`details.closedOn`, the day, `YYYY-MM-DD`): nothing is put on the timetable or booked
     * then, by a member or by the desk. Whoever needs the day takes the closure back.
     */
    CLOSED_DAY = 'closed-day',
    /**
     * The member already has as many unsettled fault reports as one member may (`details.limit`); the gym settles one
     * first.
     */
    TOO_MANY_FAULT_REPORTS = 'too-many-fault-reports',
    /** The class is not on the weekly timetable (one date only, or taken off it), so it cannot be booked every week. */
    CLASS_NOT_WEEKLY = 'class-not-weekly',
    /** Somebody has that locker (given a moment ago, perhaps at another desk). The desk picks another. */
    LOCKER_TAKEN = 'locker-taken',
    /** The locker is out of use, so it is given to nobody. */
    LOCKER_OUT_OF_USE = 'locker-out-of-use',
    /** The branch already has lockers with those labels; `details.labels` names them. */
    LOCKER_LABEL_TAKEN = 'locker-label-taken',
    /** The locker was already taken back, so there is nothing to extend. */
    LOCKER_RETURNED = 'locker-returned',
    /** Every place in that slot is taken, perhaps a moment ago. */
    FACILITY_FULL = 'facility-full',
    /** The member already holds as many slots of it that day as the gym allows (`details.limit`). */
    FACILITY_DAY_LIMIT = 'facility-day-limit',
    /** The member already has this or another facility booked at that time. */
    FACILITY_OVERLAP = 'facility-overlap',
    /** The gym has paused it; `details.until` is the last day, `YYYY-MM-DD`. */
    FACILITY_PAUSED = 'facility-paused',
    /** That time is not a slot any more: it has started, or the gym changed the hours. The screen reads the day again. */
    FACILITY_SLOT_GONE = 'facility-slot-gone',
    /** The slot has started, so it can no longer be given up or called off. */
    FACILITY_STARTED = 'facility-started',
    /** People still have it booked (`details.count`), so it cannot be taken out of use. Pausing it calls those off. */
    FACILITY_HAS_BOOKINGS = 'facility-has-bookings',
    /** The gym no longer has the found thing: it was handed over, or it is gone. */
    FOUND_ITEM_GONE = 'found-item-gone',
    /** Another member was told the found thing is theirs. Their answer has to change first. */
    FOUND_ITEM_PROMISED = 'found-item-promised',
    /** The member already has as many open lost reports as one member may (`details.limit`). */
    TOO_MANY_LOST_REPORTS = 'too-many-lost-reports',
    /** The report is over: handed over, or taken back by the member. */
    LOST_REPORT_CLOSED = 'lost-report-closed',
    /** The member's record is closed, so nothing can be done for them until it is opened again. Answered with a 403. */
    MEMBER_CLOSED = 'member-closed',
    /** Every place of the event is taken, perhaps a moment ago (`details.limit`). */
    EVENT_FULL = 'event-full',
    /** The event has begun, so names, its time and its places stay as they are. */
    EVENT_STARTED = 'event-started',
    /** The gym called the event off. */
    EVENT_CALLED_OFF = 'event-called-off',
    /** More people have signed up (`details.count`) than the places it would leave. */
    EVENT_PLACES_TAKEN = 'event-places-taken',
    /** Members have answered (`details.count`), so what they were asked can no longer change. */
    QUESTION_ANSWERED = 'question-answered',
    /** The question is closed: it takes no answers, and its last day has passed. */
    QUESTION_CLOSED = 'question-closed',
    /** A choice sent is not one of the question's any more. The screen reads the question again. */
    QUESTION_CHANGED = 'question-changed',
    /** A workout with no exercises is not published, and a published one is not emptied. */
    ROUTINE_EMPTY = 'routine-empty',
    /** The list for newcomers already holds as many steps as a gym may keep (`details.limit`). */
    FIRST_STEPS_FULL = 'first-steps-full',
    /** The member's first weeks are over, or never began, so there is nothing to ask for here. */
    NOT_A_NEWCOMER = 'not-a-newcomer',
    /** The gym has marked that step done, so it is neither asked for nor taken back. */
    FIRST_STEP_DONE = 'first-step-done',
    /** The class has begun or was called off, or it is personal training, so nothing can be written about it here. */
    CLASS_NOTE_CLOSED = 'class-note-closed',
    /** The class's note was emailed as often as it may be (`details.limit`). It can still be saved without an email. */
    CLASS_NOTE_EMAILS_SPENT = 'class-note-emails-spent',
    /** The branch's book already holds as many unfinished notes as it may (`details.limit`). */
    DESK_BOOK_FULL = 'desk-book-full',
}
