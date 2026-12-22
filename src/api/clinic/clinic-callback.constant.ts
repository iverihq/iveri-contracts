/** How many open days ahead, today included, a call back may be asked for. */
export const CLINIC_CALLBACK_DAYS_OFFERED = 7;

/** A part of today is offered only while at least this many minutes of it are left. */
export const CLINIC_CALLBACK_MIN_MINUTES_LEFT = 30;

/** How many days a client still sees a call back after the clinic answered it. */
export const CLINIC_CALLBACK_ANSWERED_SHOWN_DAYS = 14;

/** How many calls nobody answered are kept on one request; the oldest go first. */
export const CLINIC_CALLBACK_MAX_UNANSWERED_CALLS = 10;
