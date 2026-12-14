/**
 * How a person proved who they are, carried in an access token's `amr` claim (RFC 8176 names where one exists).
 *
 * A sign-in with only a password carries `[PASSWORD]`; one that also passed a second step carries `[PASSWORD, …]` with
 * that step. An API can therefore refuse an action unless a second factor was used, without asking identity. A token
 * renewed with a refresh token carries the methods of the sign-in that started the session.
 */
export enum AuthenticationMethod {
    /** A password. */
    PASSWORD = 'pwd',
    /** A code from an authenticator app (RFC 8176's `otp`). */
    ONE_TIME_PASSWORD = 'otp',
    /** A code emailed to a confirmed address. */
    EMAIL = 'email',
    /** A single-use recovery code. */
    RECOVERY_CODE = 'recovery',
}
