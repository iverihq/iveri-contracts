/**
 * Why a part of a social-app screen view is missing, so the app asks for that part itself or says the right sentence
 * instead of drawing a blank.
 */
export enum SocialAppViewGap {
    /** The service behind that part did not answer in time, or answered with a server error. */
    UNAVAILABLE = 'unavailable',
    /** The service refused this member that part (a 403 that is not about the whole screen). */
    NOT_ALLOWED = 'not-allowed',
    /** This deployment has no such service (Baasi switched off). */
    NOT_CONFIGURED = 'not-configured',
    /**
     * Only on {@link SocialAppSessionView.member}: the account has no Ezo profile yet (social-api's
     * `profile-missing`), so the app sends the person to finish joining.
     */
    PROFILE_MISSING = 'profile-missing',
}
