import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { FinanceCrmDutyAudience } from './finance-crm-duty-audience.enum.js';
import type { FinanceCrmDutyFrequency } from './finance-crm-duty-frequency.enum.js';
import type { FinanceCrmDutyState } from './finance-crm-duty-state.enum.js';

/** One day of the year a yearly duty is due. */
export interface FinanceCrmYearlyDueDate {
    month: number;

    /** 1 to 31; a month without that day takes its last one. */
    day: number;

    /** 0 when due inside the year it is about, 1 when due the year after. */
    yearOffset: number;
}

/** When a duty is due. `dueDay` and `monthOffset` for monthly and quarterly ones, `dueDates` for yearly ones. */
export interface FinanceCrmDutySchedule {
    frequency: FinanceCrmDutyFrequency;
    dueDay: Nullable<number>;
    monthOffset: Nullable<number>;
    dueDates: FinanceCrmYearlyDueDate[];

    /** Whether a day off moves the date to the next working day (Tax Code, Art. 3(6)). */
    movesOffDaysOff: boolean;
}

/**
 * One deadline: what is owed, by whom and when. **Data for an accountant to confirm, never tax advice**: until
 * `confirmedOn` is set every screen and every reminder says it is unconfirmed.
 */
export interface FinanceCrmDutyRule extends FinanceCrmDutySchedule {
    id: UUID;

    /** Kept by Iveri for every firm, or added by this firm for itself. */
    isShared: boolean;

    /** Stable name of a shared deadline, e.g. `vat-return`. Null for a firm's own. */
    code: Nullable<string>;

    name: LocalizedText;

    /** What is doubtful about it, or what it means, in each language it was written in. */
    note: Nullable<LocalizedText>;

    audience: FinanceCrmDutyAudience;

    /** The first and last day it can fall due. Null when open. */
    validFrom: Nullable<string>;
    validUntil: Nullable<string>;

    /** Where the date comes from. */
    sourceName: Nullable<string>;
    sourceUrl: Nullable<string>;

    confirmedBy: Nullable<string>;
    confirmedOn: Nullable<string>;

    updatedAt: IsoDateTime;
}

/** `GET /duty-rules`: Iveri's shared deadlines, then the firm's own. */
export interface FinanceCrmDutyRules {
    items: FinanceCrmDutyRule[];
}

/** `POST /duty-rules` (a firm's own) and the shape of a shared one. */
export interface SaveFinanceCrmDutyRuleBody extends FinanceCrmDutySchedule {
    name: LocalizedText;
    note?: Nullable<LocalizedText>;
    audience: FinanceCrmDutyAudience;
    validFrom?: Nullable<string>;
    validUntil?: Nullable<string>;
    sourceName?: Nullable<string>;
    sourceUrl?: Nullable<string>;
    confirmedBy?: Nullable<string>;
    confirmedOn?: Nullable<string>;
}

/** `PUT /backoffice/duty-rules/:code`: Iveri adds or replaces one shared deadline. */
export type SaveFinanceCrmSharedDutyRuleBody = SaveFinanceCrmDutyRuleBody;

/** One deadline as it stands for one client. */
export interface FinanceCrmClientDuty {
    dutyRule: FinanceCrmDutyRule;
    state: FinanceCrmDutyState;

    /** Who last switched it, and when. Null while it is only suggested. */
    decidedByUserId: Nullable<UUID>;
    decidedAt: Nullable<IsoDateTime>;

    /** The next legal date it gives this client. Null when it makes no jobs. */
    nextLegalDate: Nullable<string>;
}

/** `GET /clients/:id/duties`. */
export interface FinanceCrmClientDuties {
    items: FinanceCrmClientDuty[];
}

/** `PUT /clients/:id/duties`: a person confirms or switches off deadlines. Null goes back to what the facts suggest. */
export interface SetFinanceCrmClientDutiesBody {
    items: { dutyRuleId: UUID; isOn: Nullable<boolean> }[];
}
