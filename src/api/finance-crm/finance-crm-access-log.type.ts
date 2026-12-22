import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { FinanceCrmAccessAction } from './finance-crm-access-action.enum.js';

/** One line of who opened or changed what. It can only be added to. */
export interface FinanceCrmAccessLogEntry {
    id: UUID;
    action: FinanceCrmAccessAction;
    userId: UUID;

    clientId: Nullable<UUID>;
    clientName: Nullable<string>;
    jobId: Nullable<UUID>;

    /** Names of what changed (`note`, `status`), never the values. */
    fields: string[];

    /** How many rows a bulk action touched. */
    count: Nullable<number>;

    createdAt: IsoDateTime;
}

/** `GET /access-log`, newest first. */
export type FinanceCrmAccessLogPage = CursorPage<FinanceCrmAccessLogEntry>;
