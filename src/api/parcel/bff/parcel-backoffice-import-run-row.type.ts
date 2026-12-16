import type { IsoDateTime } from '../../../type/iso-date-time.type.js';
import type { Nullable } from '../../../type/nil.type.js';
import type { UUID } from '../../../type/uuid.type.js';
import type { ParcelImportMode } from '../parcel-import-mode.enum.js';
import type { ParcelImportStatus } from '../parcel-import-status.enum.js';

/** One import run as staff see it: its outcome and sizes, never the file or the household's data. */
export interface ParcelBackofficeImportRunRow {
    id: UUID;
    householdId: UUID;
    mode: ParcelImportMode;
    status: ParcelImportStatus;
    rowCount: number;
    issueCount: number;
    /** The issue reasons, without paths or values. */
    issueReasons: string[];
    startedAt: IsoDateTime;
    durationMs: Nullable<number>;
}
