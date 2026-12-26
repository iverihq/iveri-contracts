/** All money is in tetri: 100 is one lari. A split payment exists in lari only. */
export const CREATOR_CURRENCY = 'GEL';
export const CREATOR_GIFT_MIN_MINOR = 100;
export const CREATOR_GIFT_MAX_MINOR = 50_000;
export const CREATOR_LEVEL_MIN_MINOR = 200;
export const CREATOR_LEVEL_MAX_MINOR = 50_000;
export const CREATOR_MAX_LEVELS = 5;
export const CREATOR_MAX_OPEN_GOALS = 3;
export const CREATOR_MAX_LINKS = 6;
export const CREATOR_MAX_BLOCKED_WORDS = 200;
export const CREATOR_CHANNEL_NAME_MAX_LENGTH = 60;
export const CREATOR_ABOUT_MAX_LENGTH = 400;
export const CREATOR_VIEWER_NAME_MAX_LENGTH = 30;
export const CREATOR_MESSAGE_MAX_LENGTH = 200;
export const CREATOR_REPORT_MAX_LENGTH = 1000;
/** The channel's own part of the address: `/mtis-samzareulo`. */
export const CREATOR_SLUG_PATTERN = /^[a-z0-9](?:[a-z0-9-]{1,38}[a-z0-9])$/;
/** The same for a new creator, without two hyphens in a row: it is also the word the company signs in with, and identity takes none. */
export const CREATOR_SIGN_UP_SLUG_PATTERN = /^(?=.{3,40}$)[a-z0-9]+(?:-[a-z0-9]+)*$/;
/** Identity's own rule for a password: its length and nothing else. */
export const CREATOR_PASSWORD_MIN_LENGTH = 12;
export const CREATOR_PASSWORD_MAX_LENGTH = 128;
export const CREATOR_PERSON_NAME_MAX_LENGTH = 100;
export const CREATOR_INVITATION_NOTE_MAX_LENGTH = 500;
/** How far ahead the last day of an invitation may be. */
export const CREATOR_INVITATION_MAX_DAYS = 90;
/** A Georgian account number: the only kind the banks split a payment to. */
export const CREATOR_IBAN_PATTERN = /^GE\d{2}[A-Z]{2}\d{16}$/;
/** `YYYY-MM`. */
export const CREATOR_MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;
/** How often the screen on the stream and the list of waiting messages ask again. */
export const CREATOR_POLL_SECONDS = 3;
/** How long one message stays on the stream. */
export const CREATOR_ALERT_SECONDS = 12;
/** How long after paying a viewer may ask for the money back. */
export const CREATOR_REFUND_HOURS = 24;
/** Days before a monthly payment when the supporter is reminded. */
export const CREATOR_RENEWAL_REMINDER_DAYS = 3;
/** A changed account number is used only after this many hours. */
export const CREATOR_PAYOUT_CHANGE_HOURS = 24;
