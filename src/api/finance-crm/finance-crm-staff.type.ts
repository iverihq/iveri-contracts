import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { FinanceCrmStandingInFor } from './finance-crm-stand-in.type.js';

/** Somebody who can be given clients and jobs: a member of the firm whose roles grant `finance-crm:job:manage`. */
export interface FinanceCrmStaffMember {
    userId: UUID;
    displayName: string;
    avatarUrl: Nullable<string>;
}

/** `GET /staff`. */
export interface FinanceCrmStaff {
    items: FinanceCrmStaffMember[];

    /** False when the firm has more people than one answer names. */
    isComplete: boolean;
}

/** `GET /me`: the caller's own reminders. */
export interface FinanceCrmMe {
    userId: UUID;

    /** Whether this person sees every client of the firm, or only the ones they look after. */
    canSeeEveryClient: boolean;

    /** Accountants who are away and whose clients the caller covers now, the nearest last day first. */
    standingInFor: FinanceCrmStandingInFor[];

    /**
     * This sign-in had a password only, so every other staff route answers 403 `two-factor-required`. Setting the
     * second step up does not change it: the person signs in again.
     */
    isTwoFactorMissing: boolean;

    /** Where their reminders go. Null until identity could be asked. */
    emailAddress: Nullable<string>;

    /** Reminders always reach the notices in the product; email can be switched off. */
    isReminderEmailOn: boolean;

    /** The language reminders are written in. */
    localeCode: string;
}

/** `PATCH /me`. */
export interface UpdateFinanceCrmMeBody {
    isReminderEmailOn?: boolean;
    localeCode?: string;
}
