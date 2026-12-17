import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ParcelImportAction } from './parcel-import-action.enum.js';
import type { ParcelImportEntity } from './parcel-import-entity.enum.js';
import type { ParcelImportMode } from './parcel-import-mode.enum.js';
import type { ParcelImportStatus } from './parcel-import-status.enum.js';

/** A problem in an import file, at a JSON pointer into it (`/orders/12/items/0/qty`). */
export interface ParcelImportIssue {
    path: string;
    /**
     * A stable reason a client words: `required`, `unknown-ref`, `unknown-forwarder`, `unknown-warehouse`, and for a zip
     * upload `file-missing` (a path the file names is not in the archive), `file-invalid` (not a JPEG, PNG, WebP, GIF
     * or PDF) and `file-too-large`; …
     */
    reason: string;
    /** The server's English sentence, for a log or a reason the client does not know. */
    message: string;
}

/** What an import does to one row, by the file's own `ref` and natural key. */
export interface ParcelImportChange {
    entity: ParcelImportEntity;
    ref: string;
    action: ParcelImportAction;
    /** A short description a person recognises: an order number, a tracking, a name. */
    summary: string;
}

/** The counts of one entity in an import. */
export interface ParcelImportCount {
    entity: ParcelImportEntity;
    created: number;
    updated: number;
    unchanged: number;
}

/**
 * One import, dry run or applied. Running the same file twice changes nothing the second time. A refused file
 * (`issues` not empty) changes nothing at all.
 */
export interface ParcelImportRun {
    id: UUID;
    mode: ParcelImportMode;
    status: ParcelImportStatus;
    fileName: Nullable<string>;
    counts: ParcelImportCount[];
    issues: ParcelImportIssue[];
    /** Every row the import created or updated, or on a dry run would. */
    changes: ParcelImportChange[];
    /** Items whose category was guessed, for the person to confirm. */
    guessedCategoryRefs: string[];
    startedByUserId: UUID;
    startedAt: IsoDateTime;
    finishedAt: Nullable<IsoDateTime>;
}
