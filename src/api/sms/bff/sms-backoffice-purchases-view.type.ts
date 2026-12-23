import type { Paginated } from '../../../type/paginated.type.js';
import type { SmsPurchaseAdmin } from '../sms-package.type.js';

import type { SmsBackofficeCompanyPart } from './sms-backoffice-company-part.type.js';

/** A purchase, with who made it. */
export interface SmsBackofficePurchaseRow extends SmsPurchaseAdmin, SmsBackofficeCompanyPart {}

/** `GET /api/v1/screens/purchases` of `sms-backoffice-bff`. Paged as `sms-api` pages it. */
export type SmsBackofficePurchasesView = Paginated<SmsBackofficePurchaseRow>;
