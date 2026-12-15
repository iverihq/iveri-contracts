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
    /**
     * `POST /auth/login`: no account in that workspace opens with that email and password. **One reason for an unknown
     * workspace, an unknown email and a wrong password**, answered 401: telling them apart would make sign-in an oracle
     * for which workspaces exist and who belongs to them.
     */
    CREDENTIALS_INCORRECT = 'credentials-incorrect',
    /**
     * `POST /auth/login`: the password was right but the workspace is suspended or being deleted, so signing in again
     * will not help. Answered 403, and only after the password has been checked.
     */
    WORKSPACE_INACTIVE = 'workspace-inactive',
    /**
     * `POST /auth/login`: the password was right but this person's place in the workspace is suspended or still waits
     * on an invitation being accepted. Answered 403, and only after the password has been checked.
     */
    ACCOUNT_INACTIVE = 'account-inactive',
    /**
     * A second-step code that is wrong, or an authenticator code already used. On `POST /auth/login/two-factor` answered
     * 401 with `details.attemptsLeft`; on the `/auth/me/two-factor` routes 403 (the session is fine, the code is not);
     * when confirming a new authenticator app 400, so the person tries the next code.
     */
    TWO_FACTOR_CODE_INCORRECT = 'two-factor-code-incorrect',
    /** The sign-in's second step ran out (ten minutes) or was already used. Sign in again with the password. 401. */
    TWO_FACTOR_CHALLENGE_EXPIRED = 'two-factor-challenge-expired',
    /** Five wrong codes ended this sign-in. Sign in again with the password. 401. */
    TWO_FACTOR_ATTEMPTS_EXHAUSTED = 'two-factor-attempts-exhausted',
    /**
     * `POST /auth/refresh`: the workspace requires two-factor and this session was started with a password alone, so it
     * is not renewed. Sign in again; the person is asked to set up an authenticator app. 401.
     */
    TWO_FACTOR_ENROLLMENT_REQUIRED = 'two-factor-enrollment-required',
    /** Emailed codes are not possible: the address is not confirmed, or (at sign-in) the person has not turned them on. 400. */
    TWO_FACTOR_EMAIL_UNAVAILABLE = 'two-factor-email-unavailable',
    /** The sign-in's second step does not offer the method answered with. 400. */
    TWO_FACTOR_METHOD_UNAVAILABLE = 'two-factor-method-unavailable',
    /** A code was emailed less than a minute ago; `details.retryAfterSeconds` says when another may be asked for. 409. */
    TWO_FACTOR_EMAIL_CODE_COOLDOWN = 'two-factor-email-code-cooldown',
    /** An authenticator app is already on; turn it off first to replace it. 409. */
    TWO_FACTOR_ALREADY_ENABLED = 'two-factor-already-enabled',
    /** The authenticator setup ran out (ten minutes) or was replaced; start it again. 404. */
    TWO_FACTOR_SETUP_EXPIRED = 'two-factor-setup-expired',
    /** The workspace requires two-factor, so the person's last method cannot be turned off. 409. */
    TWO_FACTOR_REQUIRED = 'two-factor-required',
    /** Nothing to act on: no method is on (recovery codes), or emailed codes are off (asking for one). 409. */
    TWO_FACTOR_NOT_ENABLED = 'two-factor-not-enabled',
    /** `PUT /tenants/current/security` in Iveri's operator workspace, which always requires two-factor. 409. */
    TWO_FACTOR_POLICY_LOCKED = 'two-factor-policy-locked',
    /**
     * `POST /users/:userId/two-factor/reset`: the caller named themselves. Their own two-factor is changed at
     * `/auth/me/two-factor`, with the password and a code, so a stolen admin session cannot strip it. 403.
     */
    TWO_FACTOR_RESET_SELF = 'two-factor-reset-self',
    /**
     * `POST /users/:userId/two-factor/reset`: the member holds a permission the caller does not (an admin resetting an
     * owner). Somebody who outranks the caller resets it, or Iveri's operators do. 403.
     */
    TWO_FACTOR_RESET_EXCEEDS_CALLER = 'two-factor-reset-exceeds-caller',
    /**
     * `POST /platform/tenants/:tenantId/two-factor-resets` naming Iveri's own operator workspace: its people are reset
     * from inside it, by somebody who outranks them, never through the route that acts on companies. 409.
     */
    TWO_FACTOR_RESET_OPERATOR_WORKSPACE = 'two-factor-reset-operator-workspace',
}
