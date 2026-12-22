import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** One archive of an export. The first also holds the firm's lists. */
export interface FinanceCrmExportPart {
    /** From 1. */
    number: number;
    paperCount: number;

    /** The papers' own sizes together. The archive is about as large. */
    paperBytes: number;
}

/**
 * Everything the firm has, or everything about one client, as it stood at `createdAt`. An archive is made while it is
 * downloaded, from `GET /exports/:id/parts/:number`. What was said in conversations is not in it.
 */
export interface FinanceCrmExport {
    id: UUID;

    /** Null when it is the whole firm. */
    clientId: Nullable<UUID>;
    clientName: Nullable<string>;

    requestedByUserId: UUID;
    createdAt: IsoDateTime;
    expiresAt: IsoDateTime;
    parts: FinanceCrmExportPart[];
}

/** `GET /exports`: those that can still be downloaded, newest first. */
export interface FinanceCrmExports {
    items: FinanceCrmExport[];
}

/** `POST /exports`. */
export interface CreateFinanceCrmExportBody {
    /** Left out, the whole firm. */
    clientId?: UUID;
}
