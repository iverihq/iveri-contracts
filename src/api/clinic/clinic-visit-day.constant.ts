/** How long before a visit starts a client may first say they have arrived, in minutes. */
export const CLINIC_ARRIVAL_MINUTES_BEFORE = 60;

/** How long after a visit was due to start a client may still say they have arrived, in minutes. */
export const CLINIC_ARRIVAL_MINUTES_AFTER = 30;

/** How far behind reception may say a specialist is running, in minutes. */
export const CLINIC_DELAY_MINUTES_CHOICES = [10, 15, 20, 30, 45, 60, 90] as const;

/** Clients whose visit starts within this many hours read that their specialist is running behind. */
export const CLINIC_DELAY_SHOWN_HOURS_AHEAD = 3;
