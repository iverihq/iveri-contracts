import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { TwoFactorMethod } from './two-factor-method.enum.js';

/**
 * `POST /users/:userId/two-factor/reset` — a company administrator (`user:two-factor:reset`) turns off a member's
 * two-factor in their own company. Refused with 403 `two-factor-reset-self` for the caller themselves, 403
 * `two-factor-reset-exceeds-caller` for a member holding a permission the caller does not, 404 for nobody of that id
 * here, and 409 `two-factor-not-enabled` when the member has nothing on.
 */
export interface ResetMemberTwoFactorBody {
    /** Why, for the record the reset leaves (at most 500 characters). Say why, not who: it is kept. */
    reason?: Nullable<string>;

    /** The language of the email that tells the member. Unset falls back to the workspace's source locale. */
    localeCode?: Nullable<string>;
}

/**
 * `POST /platform/tenants/:tenantId/two-factor-resets` — one of Iveri's operators (`user:two-factor:reset` and
 * `user:two-factor:reset-any`, from the operator workspace) turns off the two-factor of somebody in a company, its
 * owner included. Refused with 404 for nobody with that email in that company, 409 `two-factor-not-enabled`, and 409
 * `two-factor-reset-operator-workspace` when the company is Iveri's own.
 */
export interface ResetTenantMemberTwoFactorBody {
    /** The person's email in that company, as they sign in with it (any case). */
    email: string;

    /** Why, for the record (1 to 500 characters): a support ticket, how they were identified. Required here. */
    reason: string;

    /** The language of the email that tells the person. */
    localeCode?: Nullable<string>;
}

/**
 * What a reset did. The person's authenticator app, emailed codes and recovery codes are gone and every session they
 * held has ended; at their next sign-in the password alone opens a session, or, in a workspace that requires
 * two-factor, they set a method up first.
 */
export interface TwoFactorReset {
    /** The record of this reset. */
    id: UUID;
    userId: UUID;
    resetAt: IsoDateTime;

    /** What was on before: `totp`, `email`, or both. Never empty (a reset with nothing to remove is refused). */
    removedMethods: TwoFactorMethod[];

    /** Unused recovery codes deleted with them. */
    recoveryCodesDeleted: number;

    /** Sessions (refresh tokens) that were live and have now ended. */
    sessionsEnded: number;

    /** Whether the person was emailed about it (false when the email could not be sent, which does not undo the reset). */
    isPersonNotified: boolean;
}
