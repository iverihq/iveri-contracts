import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ClinicNoticeStatus } from './clinic-notice-status.enum.js';
import type { LocalizedText } from './localized-text.type.js';

/**
 * Something visitors to a branch should know for some days ("the entrance is from the courtyard this week").
 *
 * `startsOn` and `endsOn` are calendar days (`YYYY-MM-DD`), both included, read in each branch's own time zone. What
 * matters is the day of the visit: a notice for next week is told to whoever books next week.
 */
export interface ClinicNotice {
    id: UUID;
    /** Plain text, at most `CLINIC_NOTICE_TEXT_MAX_LENGTH` characters a language. */
    text: LocalizedText;
    /** One branch at least. A branch opened later is not added by itself. */
    locationIds: UUID[];
    startsOn: string;
    endsOn: string;
    status: ClinicNoticeStatus;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

/** `POST /notices` and `PUT /notices/:id`, saved whole. */
export interface SaveClinicNoticeRequest {
    text: LocalizedText;
    locationIds: UUID[];
    startsOn: string;
    /** From `startsOn`, at most `CLINIC_NOTICE_MAX_DAYS` days long, and not over yet at every branch. */
    endsOn: string;
}

/**
 * `GET /public/:slug/notices`: every notice that has not ended, the planned ones too, naming only open branches. A client
 * shows one for a branch and a day when `locationIds` has the branch and the day is from `startsOn` to `endsOn`.
 */
export interface PublicClinicNotice {
    id: UUID;
    text: LocalizedText;
    locationIds: UUID[];
    startsOn: string;
    endsOn: string;
}
