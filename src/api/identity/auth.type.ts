import type { UserPermission } from '../../enum/user-permission.enum.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { MembershipStatus } from './membership-status.enum.js';
import type { TenantStatus } from './tenant-status.enum.js';

/** `POST /auth/signup` — creates a tenant and its first owner in one call. */
export interface SignupBody {
    tenantName: string;

    /** Login identifier for the tenant. Globally unique and permanent. */
    tenantSlug: string;

    email: string;
    password: string;
    firstName: string;
    lastName: string;
}

/** `POST /auth/login`. */
export interface LoginBody {
    /**
     * Users are tenant-scoped — `(tenantId, email)` is what is unique, not the email — so a
     * login cannot be resolved without knowing the tenant. That is the decision that lets
     * `BaseRepository` scope every table with no exceptions; the slug on this body is its
     * visible cost.
     */
    tenantSlug: string;

    email: string;
    password: string;
}

/**
 * `POST /auth/register` — somebody creates their own account in a company that opened registration (a shopper, a
 * diner). There is deliberately no role field: the request cannot name one.
 *
 * Registering emails a link that confirms the address, in `localeCode`'s language. Until it is used the address is an
 * identifier and not a proven contact: see {@link Principal.emailVerifiedAt}.
 */
export interface RegisterShopperBody {
    tenantSlug: string;
    email: string;
    password: string;
    firstName: string;
    lastName: string;

    /** The language of the confirmation email. Unset falls back to the workspace's source locale. */
    localeCode?: Nullable<string>;
}

/**
 * `POST /auth/me/email-confirmation` — the signed-in person asks for a new confirmation link for their own address.
 * Answered 202 with no body. A spent or expired link is replaced by asking here; a newer link spends the older ones.
 * Asking when the address is already confirmed sends nothing and still answers 202.
 */
export interface RequestEmailConfirmationBody {
    /** The language of the email. Unset falls back to the workspace's source locale. */
    localeCode?: Nullable<string>;
}

/**
 * `POST /auth/email-confirmation/confirm` — confirm an address from the emailed link. Public: the link may be opened
 * on another device, signed out. Answered 204. Every bad link (unknown, spent by a newer one, expired, or for an
 * address the account no longer has) is one 401, except a link whose address is already confirmed, which answers
 * 204 again, so pressing the link twice is not an error.
 */
export interface ConfirmEmailBody {
    /** The workspace the link names. Resolves the tenant before the token is looked up within it. */
    tenantSlug: string;
    confirmationToken: string;
}

/** `POST /auth/refresh` and `POST /auth/logout`. */
export interface RefreshTokenBody {
    refreshToken: string;
}

/** `POST /auth/accept-invitation` — the invitee sets a password and the membership activates. */
export interface AcceptInvitationBody {
    invitationToken: string;
    password: string;
}

/**
 * `POST /auth/password-reset` — ask for a reset email. Always answered with a 202 and no body, whether or not the
 * workspace or the address exist, so the route says nothing about who has an account.
 */
export interface RequestPasswordResetBody {
    tenantSlug: string;
    email: string;

    /** The language of the email. Unset falls back to the workspace's source locale. */
    localeCode?: Nullable<string>;
}

/**
 * `POST /auth/password-reset/confirm` — set a new password from the emailed link. The token is single-use and short
 * lived; using it signs the person out everywhere, because every refresh token they held is revoked.
 */
export interface ConfirmPasswordResetBody {
    /** The workspace the link names. Resolves the tenant before the token is looked up within it. */
    tenantSlug: string;
    resetToken: string;
    password: string;
}

/** Returned by `POST /auth/refresh`, and nested inside {@link AuthSession}. */
export interface AuthTokens {
    /** Send as `Authorization: Bearer <accessToken>`. */
    accessToken: string;

    /**
     * Opaque. Rotated on every refresh — the previous value stops working immediately, and
     * presenting a spent one is treated as a leak and revokes every token for that user.
     *
     * A client therefore needs a **single-flight guard** around refresh: four honest concurrent
     * requests reacting to one expired access token would send the same refresh token four
     * times, and three of those are replays. `conduit-admin-web/src/lib/auth` has the reference
     * implementation; any new frontend needs it on day one, not after the first logout bug.
     */
    refreshToken: string;

    /** Lifetime of `accessToken` in seconds, not of `refreshToken`. */
    expiresInSeconds: number;
}

/**
 * Returned by `POST /auth/token` — the API-key-for-JWT exchange a service makes so that other
 * Iveri services can authorize it **without calling identity**.
 *
 * **There is deliberately no refresh token.** The API key already is the long-lived credential,
 * and it is revocable by a row. A refresh token here would be a second long-lived credential
 * with its own independent lifetime, rotation rule and leak story, obtained from the first —
 * so revoking the key would no longer be enough to stop the caller. A service re-exchanges
 * instead, which costs one call per {@link expiresInSeconds}.
 *
 * The key travels as `x-api-key`, so this call has no request body.
 */
export interface ServiceToken {
    /** Send as `Authorization: Bearer <accessToken>`. Carries `pt: 'service'`. */
    accessToken: string;

    /**
     * Lifetime in seconds. Shorter than a human session's: a service re-exchanges with nobody
     * waiting, so the revocation window is cheap to shrink.
     */
    expiresInSeconds: number;
}

/**
 * Who the caller is. Returned by `GET /auth/me` and nested inside {@link AuthSession}.
 *
 * The user fields are nullable because a machine principal — an API key — has permissions and
 * a tenant but no person behind it. A client rendering this must handle that.
 *
 * `permissions` is a **snapshot resolved when the access token was issued**, not a live read.
 * Access tokens are stateless JWTs carrying their permissions precisely so a service like
 * `conduit-api` can authorize locally without calling identity on the hot path; the price is
 * that a permission revoked elsewhere stays effective until the token expires. Do not "fix"
 * that with a database read in a guard.
 */
export interface Principal {
    /** Null for an API-key principal. */
    userId: Nullable<UUID>;

    email: Nullable<string>;

    /**
     * When the person proved they receive mail at {@link email}, or null while they have not (and for an API key).
     *
     * Set by using an emailed confirmation link, by accepting an invitation (somebody in the company typed the address,
     * and the person holds the link), and by completing an emailed password reset. **Until it is set the address is an
     * identifier, not a contact**: anybody may register with an address that is not theirs, so nothing may send an
     * order confirmation, a receipt or anything else personal to it. Read from the database on every `GET /auth/me`,
     * so it changes without signing in again; the copy inside a session is as of when it was issued.
     */
    emailVerifiedAt: Nullable<IsoDateTime>;

    firstName: Nullable<string>;
    lastName: Nullable<string>;

    /**
     * E.164, or null where nobody has given one.
     *
     * Stored as typed, not normalised: a Georgian number written `+995 555 12 34 56` and the
     * same number without spaces are one number to a person and two strings to a column, and
     * guessing a country code for a bare `555123456` is how a driver ends up unreachable.
     */
    phone: Nullable<string>;

    /**
     * Absolute URL of this person's photo, or null.
     *
     * The key is a digest of the bytes, so the URL changes whenever the photo does and may be
     * cached for a year. It carries **no tenant id** — these are fetched by a passenger's phone
     * looking at their driver, the same reason a product image carries none.
     */
    avatarUrl: Nullable<string>;

    tenantId: UUID;
    tenantName: string;
    tenantSlug: string;
    tenantStatus: TenantStatus;

    /** Null for an API-key principal. */
    membershipStatus: Nullable<MembershipStatus>;

    roleSlugs: string[];

    /** What this credential can do right now, as of token issue. */
    permissions: UserPermission[];
}

/**
 * Returned by signup, login and invitation acceptance.
 *
 * Tokens and principal together, so a client does not have to follow every login with a call
 * to `/auth/me` before it can render anything.
 */
export interface AuthSession {
    principal: Principal;
    tokens: AuthTokens;
}

/**
 * `PATCH /auth/me` — a person editing their own profile.
 *
 * Self-service, so it carries **no permission**: the subject of the presented token is the row
 * that changes and there is no field that could name anybody else. That is what lets a driver,
 * a courier and a shopper — none of whom hold `USER_UPDATE` — put their own name right, where
 * `PATCH /users/:userId` is the administrative route and answers 403 to all three.
 *
 * Every field is optional and an omitted one is left alone. `phone` is the one that accepts an
 * explicit `null`, which clears it; omitting it and clearing it are different instructions, and
 * a form that sent its empty input as `''` rather than `null` would be asking for a third thing
 * again.
 */
export interface UpdateProfileBody {
    firstName?: string;
    lastName?: string;
    phone?: Nullable<string>;
}

/**
 * `DELETE /auth/me` — a person deletes the account they made for themselves (a shopper, a diner, a gym member).
 *
 * The current password is asked again, so a stolen access token cannot delete an account. Answered 204: the person is
 * removed from the company and everything identifying them is erased, exactly as when a company removes somebody. Only
 * an account made through `POST /auth/register` that holds nothing beyond that may be deleted this way; anybody else is
 * refused with `IdentityRefusal.NOT_SELF_REGISTERED` and is removed by their company.
 */
export interface DeleteOwnAccountBody {
    password: string;
}

/**
 * What one person may see about another. Returned by `GET /users/:userId/profile` behind
 * {@link UserPermission.PROFILE_READ}.
 *
 * **The whole value of this type is what it leaves out.** No email, no phone, no role, no
 * membership, no tenant — a passenger looking at their driver gets a name and a face, which is
 * what makes getting into a stranger's car reasonable, and nothing that would make the route a
 * way to enumerate a workforce.
 *
 * `displayName` is composed by the server rather than assembled by each client, so a driver is
 * named identically on a phone, in a panel and in a receipt.
 */
export interface PublicProfile {
    userId: UUID;

    /** `firstName lastName`, trimmed; the email's local part where no name is set. */
    displayName: string;

    avatarUrl: Nullable<string>;
}

/**
 * The address one person signs in with. Returned by `GET /users/:userId/email` behind
 * {@link UserPermission.USER_EMAIL_READ}, to a service that is about to write to them.
 *
 * **Write to nobody whose `confirmedAt` is null**: whoever registered may have typed a stranger's address.
 */
export interface UserEmailAddress {
    email: string;

    /** When they pressed the link sent to this address; null while they have not. */
    confirmedAt: Nullable<IsoDateTime>;
}

/**
 * `GET /users/profiles?permission=`: the public profiles of a company's **active** members whose roles grant
 * `permission`, ordered by name. Behind {@link UserPermission.PROFILE_DIRECTORY_READ}; `tenantId` names another company
 * only beside `profile:directory:read-any` from Iveri's operator workspace.
 *
 * An invited, suspended or removed person is absent, so a caller holding an id this list does not name knows the person
 * cannot do the thing asked about here any more — the list is the answer, not a cache to patch.
 */
export type ProfileDirectoryPage = Paginated<PublicProfile>;
