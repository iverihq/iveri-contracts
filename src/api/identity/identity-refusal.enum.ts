/**
 * An identity refusal a person can act on, sent as `details.reason` so an app says it in the reader's language rather
 * than showing the API's English.
 */
export enum IdentityRefusal {
    /**
     * `DELETE /auth/me`: the password given does not open this account, so nothing was deleted. Answered 403, never
     * 401: a 401 tells a client its session has run out, and it would refresh and sign the person out for a typing
     * mistake.
     */
    PASSWORD_INCORRECT = 'password-incorrect',
    /**
     * `DELETE /auth/me`: the account is more than one the person made for themselves (staff of the company, an owner, or
     * a self-registered account the company has since given a role), so only the company can remove it.
     */
    NOT_SELF_REGISTERED = 'not-self-registered',
}
