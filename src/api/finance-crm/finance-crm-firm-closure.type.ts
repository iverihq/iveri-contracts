import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** The firm asked to leave. Until `deleteOn` it works as before and can change its mind. */
export interface FinanceCrmFirmClosure {
    requestedAt: IsoDateTime;
    requestedByUserId: UUID;

    /** The day everything the firm has here is deleted, in its own time zone. */
    deleteOn: string;
}

/** `POST /firm/closure`. */
export interface CloseFinanceCrmFirmBody {
    /** The firm's name, typed again so that a slip deletes nothing. */
    firmName: string;
}
