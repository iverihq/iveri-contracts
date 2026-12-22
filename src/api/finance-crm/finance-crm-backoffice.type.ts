import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { BackofficeTenantSummary } from '../platform/backoffice.type.js';

import type { FinanceCrmDutyRule } from './finance-crm-duty.type.js';
import type { FinanceCrmFirmClosure } from './finance-crm-firm-closure.type.js';
import type { FinanceCrmStuckNoticeKind } from './finance-crm-stuck-notice-kind.enum.js';

/**
 * `GET /backoffice/tenants/:tenantId`: one firm as Iveri's staff read it. **Counts and settings only**: never a client's
 * name, number or paper, so it has no list of recent records as other products' backoffices do.
 */
export interface FinanceCrmBackofficeFirm extends BackofficeTenantSummary {
    timeZone: string;
    keepYears: number;

    /** Null unless the firm asked to leave. */
    closure: Nullable<FinanceCrmFirmClosure>;

    stuckNoticeCount: number;
}

/** A notice or an email that was tried as often as it may be and given up on. */
export interface FinanceCrmStuckNotice {
    id: UUID;
    tenantId: UUID;
    kind: FinanceCrmStuckNoticeKind;
    attemptCount: number;
    createdAt: IsoDateTime;
    lastTriedAt: Nullable<IsoDateTime>;
}

/** `GET /backoffice/stuck-notices`, newest first. */
export type FinanceCrmStuckNoticesPage = Paginated<FinanceCrmStuckNotice>;

/** One shared deadline, and how many would feel a change to it. */
export interface FinanceCrmBackofficeDutyRule extends FinanceCrmDutyRule {
    /** Firms with at least one client who has it switched on. */
    firmCount: number;

    /** Clients who have it switched on. */
    clientCount: number;
}

/** `GET /backoffice/duty-rules`. */
export interface FinanceCrmBackofficeDutyRules {
    items: FinanceCrmBackofficeDutyRule[];
}

/** `PUT /backoffice/duty-rules/:code/confirmation`: an accountant looked at this deadline and agreed. */
export interface ConfirmFinanceCrmDutyRuleBody {
    /** The accountant's name. */
    confirmedBy: string;

    /** The day they did, `YYYY-MM-DD`, not in the future. */
    confirmedOn: string;
}
