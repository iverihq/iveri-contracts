/**
 * Why a part of a chat-backoffice-web screen is missing, so the page says the right sentence instead of a blank.
 *
 * Only a part the screen can be drawn without carries one: an app's name, which chat-api gives and billing does not.
 */
export enum ChatBackofficeViewGap {
    /** The service behind that part did not answer in time, or answered with a server error. */
    UNAVAILABLE = 'unavailable',
    /** The service refused this person that part (no permission for it). */
    NOT_ALLOWED = 'not-allowed',
}
