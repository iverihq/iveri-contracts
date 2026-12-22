import type { FinanceCrmBackofficeFirm } from '../finance-crm-backoffice.type.js';

import type { FinanceCrmBackofficeCompanyPart } from './finance-crm-backoffice-company-part.type.js';

/**
 * `GET /api/companies/:tenantId` of `finance-crm-backoffice-bff`: one accounting firm's page.
 *
 * `activity` is the screen, so when `finance-crm-api` cannot give it the whole answer fails. Identity's name and
 * billing's licence are drawn or marked on their own.
 */
export interface FinanceCrmBackofficeCompanyView extends FinanceCrmBackofficeCompanyPart {
    activity: FinanceCrmBackofficeFirm;
}
