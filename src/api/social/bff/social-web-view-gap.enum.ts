/**
 * Why a part of an Ezo website screen view is missing, so the page draws the rest and says the right thing in the gap
 * instead of blanking.
 */
export enum SocialWebViewGap {
    /** The service behind that part did not answer in time, or answered with a server error. */
    UNAVAILABLE = 'unavailable',
    /** `social-api` refused this reader that part (a private account, a block, a restricted member). */
    NOT_ALLOWED = 'not-allowed',
}
