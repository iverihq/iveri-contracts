import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { GymNoticePhase } from './gym-notice-phase.enum.js';

/**
 * Something the gym tells everybody for a few days, such as "The sauna is closed until Friday": shown on the site and in
 * the app between two calendar dates. Nothing is sent to anybody.
 */
export interface GymNotice {
    id: UUID;
    title: LocalizedText;
    /** Plain text; line breaks are kept. */
    body: Nullable<LocalizedText>;
    /** The one branch it is about, or null for every branch. */
    branchId: Nullable<UUID>;
    /** `YYYY-MM-DD`, the first day it is shown. */
    startsOn: string;
    /** `YYYY-MM-DD`, the last day it is shown, inclusive. */
    endsOn: string;
    phase: GymNoticePhase;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

/** A notice is shown for at most `GYM_NOTICE_MAX_DAYS` days and never ends before today. */
export interface CreateGymNoticeRequest {
    title: LocalizedText;
    body?: Nullable<LocalizedText>;
    branchId?: Nullable<UUID>;
    startsOn: string;
    endsOn: string;
}

/** Only what is sent changes. */
export interface UpdateGymNoticeRequest {
    title?: LocalizedText;
    body?: Nullable<LocalizedText>;
    branchId?: Nullable<UUID>;
    startsOn?: string;
    endsOn?: string;
}

/** A notice as a member or a visitor reads it, only while it is showing. */
export interface PublicGymNotice {
    id: UUID;
    title: LocalizedText;
    body: Nullable<LocalizedText>;
    branchId: Nullable<UUID>;
    startsOn: string;
    endsOn: string;
}
