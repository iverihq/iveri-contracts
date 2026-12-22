import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** How this firm does one kind of work. Every new job of the deadline starts with these steps. */
export interface FinanceCrmJobTemplate {
    id: UUID;
    name: string;

    /** The deadline it is for. Null for a template chosen by hand when adding a one-off job. */
    dutyRuleId: Nullable<UUID>;

    /** Instead of the firm's own `internalDaysBefore`, in working days. */
    internalDaysBefore: Nullable<number>;

    steps: string[];
    updatedAt: IsoDateTime;
}

/** `GET /job-templates`. */
export interface FinanceCrmJobTemplates {
    items: FinanceCrmJobTemplate[];
}

/** `POST /job-templates` and `PUT /job-templates/:id`. A change reaches jobs made afterwards, never those already made. */
export interface SaveFinanceCrmJobTemplateBody {
    name: string;
    dutyRuleId?: Nullable<UUID>;
    internalDaysBefore?: Nullable<number>;
    steps: string[];
}
