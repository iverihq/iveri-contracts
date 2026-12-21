/** The delays a client may tell the clinic about, in minutes. */
export const CLINIC_LATE_MINUTES_CHOICES = [5, 10, 15, 20, 30] as const;

/** How long before a visit starts a client may first say they are running late. */
export const CLINIC_LATE_NOTICE_HOURS_BEFORE = 3;

/** How long after a visit was due to start a client may still say they are running late. */
export const CLINIC_LATE_NOTICE_MINUTES_AFTER = 30;
