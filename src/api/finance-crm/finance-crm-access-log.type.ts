import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { FinanceCrmAccessAction } from './finance-crm-access-action.enum.js';
import type { FinanceCrmAccessActor } from './finance-crm-access-actor.enum.js';

/** One line of who opened or changed what. A line is never changed; it goes only when its client, or the firm, is deleted. */
export interface FinanceCrmAccessLogEntry {
    id: UUID;
    action: FinanceCrmAccessAction;
    actor: FinanceCrmAccessActor;

    /** Null for somebody who came by a request's link. */
    userId: Nullable<UUID>;

    /** The client's person, for the two actors who are not staff. */
    contactName: Nullable<string>;

    clientId: Nullable<UUID>;
    clientName: Nullable<string>;
    jobId: Nullable<UUID>;
    paperId: Nullable<UUID>;
    requestId: Nullable<UUID>;

    /** Names of what changed (`note`, `status`), never the values. */
    fields: string[];

    /** How many rows a bulk action touched. */
    count: Nullable<number>;

    createdAt: IsoDateTime;
}

/** `GET /access-log`, newest first. */
export type FinanceCrmAccessLogPage = CursorPage<FinanceCrmAccessLogEntry>;
