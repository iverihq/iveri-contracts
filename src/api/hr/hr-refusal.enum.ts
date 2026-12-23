/**
 * An HR refusal a person can act on, sent as `details.reason` so a client says it in the reader's language rather than
 * showing the API's English. A number a sentence needs travels beside it in `details`, named on the member. A refusal
 * nobody meets through a client, such as a malformed body, has no member and keeps its English.
 */
export enum HrRefusal {
    // Time off and plans

    /** There is already time off, waiting or agreed, on some of those days. */
    TIME_OFF_OVERLAP = 'time-off-overlap',
    /** That kind of time off is no longer offered. */
    LEAVE_TYPE_RETIRED = 'leave-type-retired',
    /** It starts too soon; `details.minNoticeDays` says how much notice it needs. */
    NOTICE_TOO_SHORT = 'notice-too-short',
    /** The waiting period for that kind of time off has not ended; `details.availableFrom` is the first day it may start. */
    LEAVE_NOT_YET = 'leave-not-yet',
    /** Not enough days are left in the year for it. */
    NOT_ENOUGH_DAYS = 'not-enough-days',
    /** Not enough days are left in that quarter for it. */
    NOT_ENOUGH_DAYS_IN_QUARTER = 'not-enough-days-in-quarter',
    /** None of the days asked for is a working day. */
    NO_WORKING_DAYS = 'no-working-days',
    /** The days fall before the person's first day or after their last. */
    OUTSIDE_EMPLOYMENT = 'outside-employment',
    /** The time off has started, so only HR can change it. */
    LEAVE_STARTED = 'leave-started',
    /** The request can no longer be cancelled. */
    NOT_CANCELLABLE = 'not-cancellable',
    /** Somebody has already decided it: a request, a correction, a letter, a claim or a probation. */
    ALREADY_DECIDED = 'already-decided',
    /**
     * It was taken back before anybody decided it, so there is nothing left to decide: a claim or a letter the person
     * withdrew, or time off called off while it was waiting.
     */
    WITHDRAWN = 'withdrawn',
    /** The person has left the company. */
    PERSON_LEFT = 'person-left',
    /** Some of those days are already in a plan. */
    PLAN_OVERLAP = 'plan-overlap',
    /** That day has already gone. */
    DAY_PASSED = 'day-passed',

    // Office and home days

    /** That day is not a working day. */
    NOT_A_WORKING_DAY = 'not-a-working-day',
    /** Time off already covers that day. */
    TIME_OFF_THAT_DAY = 'time-off-that-day',
    /** The week already has as many home days as the company allows; `details.homeDaysPerWeek` says how many. */
    HOME_DAY_LIMIT = 'home-day-limit',
    /** Too far ahead; `details.maxDaysAhead` says how far a day may be. */
    TOO_FAR_AHEAD = 'too-far-ahead',

    // Trips

    /** The person already has a trip, waiting or agreed, on some of those days. */
    TRIP_OVERLAP = 'trip-overlap',
    /** A trip, waiting or agreed, covers some of those days, so they cannot be time off or a day at a place of work. */
    TRIP_THAT_DAY = 'trip-that-day',
    /** Longer than a trip may be; `details.maxDays` says how long. */
    TRIP_TOO_LONG = 'trip-too-long',
    /** The trip has begun, so only HR can call it off. */
    TRIP_STARTED = 'trip-started',
    /** Somebody else decides a person's own trip. */
    OWN_TRIP = 'own-trip',

    // Questions to HR

    /** The person already has as many open questions as they may; `details.maxQuestions` says how many. */
    QUESTION_LIMIT = 'question-limit',
    /** A message arrived since the question was read, so it is read again before it is closed. */
    QUESTION_MOVED = 'question-moved',

    // Hours

    /** The person is not clocked in. */
    NOT_CLOCKED_IN = 'not-clocked-in',
    /** An earlier shift was never clocked out of, so that one is corrected first. */
    OPEN_SHIFT = 'open-shift',
    /** The shift overlaps another one. */
    SHIFT_OVERLAP = 'shift-overlap',
    /** The shift is longer than a shift may be; `details.maxHours` says how long. */
    SHIFT_TOO_LONG = 'shift-too-long',
    /** The shift ends in the future. */
    SHIFT_IN_FUTURE = 'shift-in-future',
    /** That shift already has a correction waiting. */
    CORRECTION_PENDING = 'correction-pending',

    // Stand-ins

    /** Somebody already stands in for the person on some of those days. */
    STAND_IN_OVERLAP = 'stand-in-overlap',
    /** The person decides nobody's requests, so there is nothing to hand over. */
    NOTHING_TO_HAND_OVER = 'nothing-to-hand-over',
    /** Longer than a stand-in may last; `details.maxDays` says how long. */
    STAND_IN_TOO_LONG = 'stand-in-too-long',

    // Expenses

    /** A claim is sent with its receipt. */
    RECEIPT_REQUIRED = 'receipt-required',
    /** Somebody else decides a person's own claim. */
    OWN_CLAIM = 'own-claim',
    /** A pay run has taken the claim; it is removed from the run first. */
    CLAIM_IN_PAY_RUN = 'claim-in-pay-run',
    /** That expense category can no longer be claimed for. */
    CATEGORY_RETIRED = 'category-retired',
    /** Only a draft can be thrown away. */
    NOT_A_DRAFT = 'not-a-draft',

    // Growth, surveys, policies and referrals

    /** It has already been handed in: a review or a survey's answers. */
    ALREADY_ANSWERED = 'already-answered',
    /** It is not open for answers: a review round or a survey. */
    NOT_OPEN = 'not-open',
    /** A review is handed in with an overall rating. */
    RATING_REQUIRED = 'rating-required',
    /** Every question is answered before it is handed in. */
    ANSWERS_REQUIRED = 'answers-required',
    /** The course ends in a certificate, which is attached. */
    CERTIFICATE_REQUIRED = 'certificate-required',
    /** The person already works on as many goals as they may; `details.maxGoals` says how many. */
    GOAL_LIMIT = 'goal-limit',
    /** The goal is finished; it is reopened before it changes. */
    GOAL_FINISHED = 'goal-finished',
    /** The meeting has already happened. */
    MEETING_HAPPENED = 'meeting-happened',
    /** The policy changed since it was opened, so it is read again. */
    POLICY_CHANGED = 'policy-changed',
    /** Nobody puts themselves forward; they apply through the careers page. */
    SELF_REFERRAL = 'self-referral',
    /** The role is not taking applications. */
    OPENING_CLOSED = 'opening-closed',

    // Bank account changes

    /** A change of bank account is already waiting for HR; it is decided or withdrawn first. */
    BANK_CHANGE_PENDING = 'bank-change-pending',
    /** That is not a valid IBAN. */
    IBAN_INVALID = 'iban-invalid',
    /** Pay already goes to that account. */
    IBAN_UNCHANGED = 'iban-unchanged',

    // Rota

    /** The person no longer works here, or will not yet, on that day. */
    NOT_ON_ROTA = 'not-on-rota',

    // Shift swaps

    /** The shift is already in a swap; that one is taken back or decided first. */
    SHIFT_ON_OFFER = 'shift-on-offer',
    /** Somebody else answered the offer first. */
    SWAP_TAKEN = 'swap-taken',
    /** The swap was called off: a shift in it was changed, taken off the rota or has begun. */
    SWAP_LAPSED = 'swap-lapsed',
    /** Nobody plans both people, so the shift cannot go to that colleague. */
    SWAP_COLLEAGUE = 'swap-colleague',
    /** Somebody would work on a day of their time off; the planner approves it knowingly or declines. */
    SWAP_AWAY = 'swap-away',

    // Open shifts

    /** The open shift was given to somebody, taken off the rota or has begun. */
    OPEN_SHIFT_GONE = 'open-shift-gone',

    // Booking rooms and shared things

    /** Somebody has it for some of those hours. */
    BOOKING_TAKEN = 'booking-taken',
    /** Those hours have already gone. */
    BOOKING_PAST = 'booking-past',
    /** That day is further ahead than can be booked; `details.maxDaysAhead` says how far. */
    BOOKING_TOO_FAR = 'booking-too-far',
    /** The person has as many bookings ahead as one person can; `details.maxBookings` says how many. */
    BOOKING_LIMIT = 'booking-limit',
    /** The booking has ended or was already taken back or called off. */
    BOOKING_OVER = 'booking-over',
    /** HR has closed it, so it takes no bookings. */
    BOOKABLE_CLOSED = 'bookable-closed',

    // Company events

    /** The last day to say yes has gone. Saying no still works. */
    EVENT_REPLIES_CLOSED = 'event-replies-closed',
    /** The event has begun, so nothing about it changes any more. */
    EVENT_OVER = 'event-over',
    /** The event was called off. */
    EVENT_CALLED_OFF = 'event-called-off',
    /** A published event keeps whom it is for. */
    EVENT_AUDIENCE_FIXED = 'event-audience-fixed',
    /** More people are coming than that leaves places for; `details.going` says how many. */
    EVENT_PLACES_TAKEN = 'event-places-taken',
    /** The event would begin in the past. */
    EVENT_PAST = 'event-past',
    /** It is already published, so it is called off rather than deleted, and not published again. */
    EVENT_PUBLISHED = 'event-published',
    /** It is still a draft, so it is deleted rather than called off. */
    EVENT_DRAFT = 'event-draft',

    // Papers HR asks for

    /** Nothing has been added to send. */
    DOCUMENT_REQUEST_EMPTY = 'document-request-empty',
    /** It already has as many files as one paper can; `details.maxFiles` says how many. */
    DOCUMENT_REQUEST_FULL = 'document-request-full',
    /** Only a PDF, a Word document, a JPEG or a PNG can be sent. */
    DOCUMENT_TYPE = 'document-type',
    /** It has been sent, taken back, answered or called off since the reader looked. */
    DOCUMENT_REQUEST_MOVED = 'document-request-moved',

    // Something wrong at the workplace

    /** The person has as many unsettled reports as one person can; `details.maxOpen` says how many. */
    WORKPLACE_PROBLEM_LIMIT = 'workplace-problem-limit',
    /** It has been answered, settled or taken back since the reader looked. */
    WORKPLACE_PROBLEM_MOVED = 'workplace-problem-moved',
    /** Somebody else has it too, so its reporter cannot take it back for them. */
    WORKPLACE_PROBLEM_SHARED = 'workplace-problem-shared',

    // Interviews

    /** The applicant or whoever hires has answered, moved or called it off since the reader looked. */
    INTERVIEW_MOVED = 'interview-moved',
    /** That time has already gone, or a time offered would be in the past. */
    INTERVIEW_TIME_PAST = 'interview-time-past',
    /** An interviewer has another interview then. */
    INTERVIEW_TIME_TAKEN = 'interview-time-taken',
    /** The applicant already has an interview ahead or one they have not answered. */
    INTERVIEW_EXISTS = 'interview-exists',
    /** The applicant has an interview ahead, so it is called off before they are turned down or hired. */
    INTERVIEW_AHEAD = 'interview-ahead',
    /** The applicant was hired, turned down or withdrew. */
    APPLICATION_CLOSED = 'application-closed',
    /** An opinion is written from when the interview begins until some days later; `details.days` says how many. */
    INTERVIEW_OPINION_CLOSED = 'interview-opinion-closed',

    // Time on projects

    /** The project is closed, or it is not for the reader. */
    PROJECT_CLOSED = 'project-closed',
    /** Time is put down for today and some days back; `details.maxDaysBack` says how many. */
    PROJECT_DAY_CLOSED = 'project-day-closed',
    /** A day has only 24 hours. */
    PROJECT_DAY_FULL = 'project-day-full',

    // The company's own records

    /** The company's licence covers no more people; `details.seats` says how many it covers. */
    LICENCE_SEATS = 'licence-seats',
    /** Something of that kind already has that name: a department, a location, a team or a job title. */
    NAME_TAKEN = 'name-taken',
    /** Something of that kind already has that code: a kind of time off or an expense category. */
    CODE_TAKEN = 'code-taken',
    /** Somebody here already has that work email. */
    WORK_EMAIL_TAKEN = 'work-email-taken',
    /** The person already has a sign-in. */
    HAS_SIGN_IN = 'has-sign-in',
    /** People still report to this person; who they move to is said first. */
    REPORTS_REMAIN = 'reports-remain',
    /** Somebody has the item, so it is taken back first. */
    EQUIPMENT_HELD = 'equipment-held',
    /** A problem with that item is already reported and not settled yet. */
    EQUIPMENT_REPORTED = 'equipment-reported',
    /** Only an item on the shelf can be handed over: this one is with somebody, in repair or retired. */
    EQUIPMENT_NOT_ON_SHELF = 'equipment-not-on-shelf',
    /** There is already a pay run for that month. */
    PAY_RUN_EXISTS = 'pay-run-exists',
    /** The pay run has been approved, so it no longer changes. */
    PAY_RUN_APPROVED = 'pay-run-approved',
}
