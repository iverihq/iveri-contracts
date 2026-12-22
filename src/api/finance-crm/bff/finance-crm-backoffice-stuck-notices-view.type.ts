import type { Paginated } from '../../../type/paginated.type.js';
import type { FinanceCrmStuckNotice } from '../finance-crm-backoffice.type.js';

import type { FinanceCrmBackofficeCompanyPart } from './finance-crm-backoffice-company-part.type.js';

/** A notice that was given up on, and whose it was. */
export interface FinanceCrmBackofficeStuckNoticeRow
    extends FinanceCrmStuckNotice, Pick<FinanceCrmBackofficeCompanyPart, 'company' | 'companyGap'> {}

/** `GET /api/stuck-notices` of `finance-crm-backoffice-bff`, newest first. */
export type FinanceCrmBackofficeStuckNoticesView = Paginated<FinanceCrmBackofficeStuckNoticeRow>;
