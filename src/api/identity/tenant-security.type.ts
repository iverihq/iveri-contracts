/**
 * `GET /tenants/current/security` (`tenant:read`) — the workspace's sign-in rules.
 */
export interface TenantSecuritySettings {
    /**
     * Everybody must pass a second step to sign in. Somebody with nothing set up is asked to set up an authenticator app
     * at their next sign-in, and a session started with a password alone is not renewed.
     */
    twoFactorRequired: boolean;

    /** Iveri's operator workspace always requires two-factor, and the setting cannot be changed there. */
    isLocked: boolean;
}

/**
 * `PUT /tenants/current/security` (`tenant:update`). Refused with 409 `two-factor-policy-locked` in Iveri's operator
 * workspace.
 */
export interface UpdateTenantSecuritySettingsBody {
    twoFactorRequired: boolean;
}
