export const QUEUE_MAX_PLACES = 50;
export const QUEUE_MAX_SERVICES_PER_PLACE = 20;
export const QUEUE_MAX_DESKS_PER_PLACE = 50;
/** People waiting for one service at once. */
export const QUEUE_MAX_WAITING_PER_SERVICE = 300;
export const QUEUE_PLACE_NAME_MAX_LENGTH = 100;
export const QUEUE_PLACE_ADDRESS_MAX_LENGTH = 200;
export const QUEUE_SERVICE_NAME_MAX_LENGTH = 60;
/** What to bring or do before joining, in one language. */
export const QUEUE_SERVICE_INSTRUCTIONS_MAX_LENGTH = 300;
export const QUEUE_DESK_NAME_MAX_LENGTH = 30;
export const QUEUE_VISITOR_NAME_MAX_LENGTH = 40;
/** People a visitor may let go before them at once. */
export const QUEUE_LET_PASS_MAX = 10;
/** Days one statistics question may cover. */
export const QUEUE_STATISTICS_MAX_DAYS = 92;
/** Services finished today before a wait in minutes is said; until then only how many are ahead. */
export const QUEUE_ESTIMATE_MIN_SERVED = 5;
/** How often the visitor's page, the screen and the desk ask again. */
export const QUEUE_POLL_SECONDS = 5;
/** The changing code of a television: six digits, shown in two groups of three. */
export const QUEUE_SCREEN_CODE_PATTERN = /^\d{6}$/;
/** How long a television shows one code before the next. */
export const QUEUE_SCREEN_CODE_SECONDS = 60;
/** The letter before a number, one per service of a place. */
export const QUEUE_SERVICE_LETTER_PATTERN = /^[A-Z]$/;
/** `HH:MM`, from 00:00 to 23:59. */
export const QUEUE_CLOCK_TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;
