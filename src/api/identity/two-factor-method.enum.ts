/**
 * A second step that proves a sign-in belongs to the person, after their password. Named in
 * {@link TwoFactorChallenge.methods} and in `VerifyTwoFactorLoginBody.method`.
 */
export enum TwoFactorMethod {
    /**
     * A six-digit code from an authenticator app (RFC 6238: SHA-1, 30-second steps, one step either side accepted).
     * A code that already signed somebody in is refused, so a code read over a shoulder cannot be used twice.
     */
    TOTP = 'totp',
    /**
     * A six-digit code emailed for this sign-in, valid ten minutes. Offered only to an address the person has confirmed
     * (`Principal.emailVerifiedAt`); a new code may be asked for once a minute and replaces the one before it.
     */
    EMAIL = 'email',
    /**
     * One of the ten single-use recovery codes shown when two-factor was first turned on, for a lost phone. Using one
     * signs the person out everywhere else.
     */
    RECOVERY_CODE = 'recovery-code',
}
