import type { Nullable } from '../../../type/nil.type.js';
import type { UUID } from '../../../type/uuid.type.js';
import type { MessagingCompany } from '../../messaging/messaging-platform.type.js';

import type { SmsBackofficeCompanyPart } from './sms-backoffice-company-part.type.js';

/**
 * `GET /api/v1/screens/companies/:tenantId` of `sms-backoffice-bff`. Messaging's answer is the screen, so the screen
 * fails without it; who the company is stays a part.
 */
export interface SmsBackofficeCompanyView extends SmsBackofficeCompanyPart {
    tenantId: UUID;
    /** Null: it has never sent anything and holds no credits. */
    messaging: Nullable<MessagingCompany>;
}
