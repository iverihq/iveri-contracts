/** The most characters of a facility's name, per language. */
export const GYM_FACILITY_NAME_MAX_LENGTH = 80;

/** The most characters of what is said about it, per language. */
export const GYM_FACILITY_DESCRIPTION_MAX_LENGTH = 500;

/** How many people can have it at once, at most. */
export const GYM_FACILITY_MAX_PLACES = 50;

/** How long one slot can be. The gym picks one of these. */
export const GYM_FACILITY_SLOT_MINUTES = [15, 20, 30, 45, 60, 90, 120] as const;

/** How many slots a day one member may be allowed. */
export const GYM_FACILITY_MAX_PER_DAY = 8;

/** How many days ahead a gym may let its members book. */
export const GYM_FACILITY_MAX_DAYS_AHEAD = 30;

/** How many days ahead the desk can book for a member. */
export const GYM_FACILITY_DESK_DAYS_AHEAD = 60;

/** The longest one can be paused for, counted from today. It can be paused again. */
export const GYM_FACILITY_PAUSE_MAX_DAYS = 92;

/** The most characters of why it is paused, per language. */
export const GYM_FACILITY_PAUSE_REASON_MAX_LENGTH = 120;
