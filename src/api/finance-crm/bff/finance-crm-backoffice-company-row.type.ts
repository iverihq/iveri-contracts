import type { BackofficeTenantSummary } from '../../platform/backoffice.type.js';

import type { FinanceCrmBackofficeCompanyPart } from './finance-crm-backoffice-company-part.type.js';

/** One accounting firm on the backoffice's list: its counts, who it is and its licence, side by side. */
export interface FinanceCrmBackofficeCompanyRow extends BackofficeTenantSummary, FinanceCrmBackofficeCompanyPart {}
