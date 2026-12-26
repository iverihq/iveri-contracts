/**
 * The panel's sign-up. `GET /api/v1/sign-up` of `creator-tenant-admin-bff` answers `CreatorSignUp`.
 *
 * `POST /api/v1/sign-up/invitation` answers `CreatorSignUpInvitation`. The token is in the body, because servers, proxies and
 * error reports write addresses down.
 */
export interface CreatorTenantAdminInvitationRequest {
    token: string;
}

/**
 * `POST /api/v1/sign-up` takes `CreatorSignUpRequest` and answers this, with the session's cookie when `isSignedIn`.
 */
export interface CreatorTenantAdminSignedUp {
    /** The word to sign in with. */
    workspace: string;
    email: string;
    /** False when the account is there and the session could not begin. The page then leads to the sign-in. */
    isSignedIn: boolean;
}
