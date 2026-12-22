import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { FinanceCrmDeletionCause } from './finance-crm-deletion-cause.enum.js';

/** Somebody at the firm asked for this client to be kept past the keeping time. */
export interface FinanceCrmClientHold {
    reason: string;
    heldByUserId: UUID;
    heldAt: IsoDateTime;
}

/** A client's deletion that has not happened yet. */
export interface FinanceCrmPlannedDeletion {
    cause: FinanceCrmDeletionCause;

    /** The first day it may happen, in the firm's time zone. */
    deleteOn: string;

    plannedAt: IsoDateTime;

    /** Null when the keeping time planned it. */
    plannedByUserId: Nullable<UUID>;

    /** It has begun and cannot be stopped any more. */
    isStarted: boolean;
}

/** A client who left, and until when the firm keeps it. */
export interface FinanceCrmKeptClient {
    clientId: UUID;
    name: string;
    servedUntil: string;

    /**
     * The last day of the firm's own keeping time, worked out when read. **The firm's setting, never a statement of what
     * the law asks.**
     */
    keptUntil: string;

    /** Null when nobody asked to keep it longer. */
    hold: Nullable<FinanceCrmClientHold>;

    /** Null when no deletion is planned. */
    deletion: Nullable<FinanceCrmPlannedDeletion>;
}

/** `GET /kept-clients`: the soonest `keptUntil` first. */
export type FinanceCrmKeptClientsPage = Paginated<FinanceCrmKeptClient>;

/** `PUT /clients/:id/hold`. */
export interface HoldFinanceCrmClientBody {
    reason: string;
}

/** `POST /clients/:id/deletion`. */
export interface DeleteFinanceCrmClientBody {
    /** The client's name as the firm wrote it, typed again so that a slip deletes nobody. */
    clientName: string;
}

/** A client that was deleted. It carries no name, because nothing of the client is left. */
export interface FinanceCrmDeletion {
    id: UUID;
    cause: FinanceCrmDeletionCause;
    deletedAt: IsoDateTime;

    /** Null when the keeping time asked for it. */
    requestedByUserId: Nullable<UUID>;

    paperCount: number;
    jobCount: number;
    requestCount: number;
}

/** `GET /deletions`, newest first. */
export type FinanceCrmDeletionsPage = Paginated<FinanceCrmDeletion>;
