/** The delays a diner may tell the restaurant about, in minutes. */
export const RESTAURANT_LATE_MINUTES_CHOICES = [10, 15, 20, 30, 45] as const;

/** How long before a booking a diner may first say they are running late. */
export const RESTAURANT_LATE_NOTICE_HOURS_BEFORE = 3;

/** How long after a booking was due a diner may still say they are running late. */
export const RESTAURANT_LATE_NOTICE_MINUTES_AFTER = 30;
