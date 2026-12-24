import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** What one person holds of the conversations that are not closed, or what nobody holds. */
export interface ConversationHolder {
    /** The person, whom a client names from `GET /agents`; null for the conversations nobody holds. */
    assigneeUserId: Nullable<UUID>;

    /** Open and pending: what the inbox shows as still to be done. */
    toDo: number;

    /** Of `toDo`, those whose customer waits for an answer. */
    waiting: number;

    /** Since when the customer who has waited longest waits. Null when `waiting` is 0. */
    longestWaitingSince: Nullable<IsoDateTime>;

    /** Put off until later, and in none of the other numbers. */
    snoozed: number;
}

/**
 * `GET /api/v1/conversations/workload`, behind `unibox:team:manage`: who holds how much, now.
 *
 * Only holders of at least one conversation that is not closed, in no order: somebody of `GET /agents` who is missing
 * holds nothing, and a holder missing there has left the company or can no longer open the inbox.
 */
export interface ConversationWorkload {
    items: ConversationHolder[];
}
