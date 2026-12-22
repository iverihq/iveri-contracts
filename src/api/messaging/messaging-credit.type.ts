import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { MessagingCreditEntryKind } from './messaging-credit-entry-kind.enum.js';

/** `GET /credits`. One credit is one part to a Georgian mobile number. */
export interface MessagingCreditBalance {
    available: number;
    /** Set aside for messages in the queue. */
    held: number;
    /** Spent since the beginning. */
    spent: number;
}

export interface MessagingCreditEntry {
    id: UUID;
    kind: MessagingCreditEntryKind;
    /** Positive when credits came in or back, negative when they were set aside or taken. Nought for `spent`. */
    availableChange: number;
    amount: number;
    /** `message:<id>`, `purchase:<id>`, or the words staff gave. */
    reference: string;
    /** Why staff gave or took them. */
    note: Nullable<string>;
    createdAt: IsoDateTime;
}

/** `GET /credits/entries`. Newest first. */
export type MessagingCreditEntriesPage = CursorPage<MessagingCreditEntry>;

/**
 * `POST /credits/grants`, with an `Idempotency-Key`. Only Iveri's operator workspace, with
 * `messaging:credit:manage-any`. The same purchase gives credits once, whatever is repeated.
 */
export interface GrantMessagingCreditsRequest {
    tenantId: UUID;
    amount: number;
    /** A confirmed purchase of `sms-api`. Its id is the ledger's key. */
    purchaseId?: UUID;
    /** Needed without a purchase. */
    note?: string;
}

/** `POST /credits/removals`. Never below nought. */
export interface RemoveMessagingCreditsRequest {
    tenantId: UUID;
    amount: number;
    note: string;
}
