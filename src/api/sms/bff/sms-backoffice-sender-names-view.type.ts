import type { Nullable } from '../../../type/nil.type.js';
import type { Paginated } from '../../../type/paginated.type.js';
import type { UUID } from '../../../type/uuid.type.js';
import type { MessagingSenderNameReview } from '../../messaging/messaging-sender-name.type.js';

import type { SmsBackofficeCompanyPart } from './sms-backoffice-company-part.type.js';

/** Another company that uses the same sender name. */
export interface SmsBackofficeSameNameCompany {
    tenantId: UUID;
    /** Null when identity could not name it. */
    name: Nullable<string>;
}

/** A sender name to decide on, with who asks for it and who already uses it. */
export interface SmsBackofficeSenderNameRow extends MessagingSenderNameReview, SmsBackofficeCompanyPart {
    sameNameCompanies: SmsBackofficeSameNameCompany[];
}

/** `GET /api/v1/screens/sender-names` of `sms-backoffice-bff`. Paged as `iveri-messaging-api` pages it. */
export type SmsBackofficeSenderNamesView = Paginated<SmsBackofficeSenderNameRow>;
