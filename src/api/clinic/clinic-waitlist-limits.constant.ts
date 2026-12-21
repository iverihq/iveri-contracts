/** How many requests for an earlier time one client may have waiting at a clinic at once. */
export const CLINIC_WAITLIST_MAX_OPEN_PER_CLIENT = 3;

/** How many calendar days one request may cover, both ends included. */
export const CLINIC_WAITLIST_MAX_SPAN_DAYS = 14;

/** The longest note a client may leave with a request, after trimming. */
export const CLINIC_WAITLIST_NOTE_MAX_LENGTH = 300;
