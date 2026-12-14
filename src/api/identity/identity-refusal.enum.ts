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
}
