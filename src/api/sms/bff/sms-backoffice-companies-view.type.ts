import type { Nullable } from '../../../type/nil.type.js';
import type { Paginated } from '../../../type/paginated.type.js';
import type { MessagingCompany } from '../../messaging/messaging-platform.type.js';
import type { SmsBackofficeCompany } from '../sms-setting.type.js';

import type { SmsBackofficeCompanyPart } from './sms-backoffice-company-part.type.js';
import type { SmsBackofficeViewGap } from './sms-backoffice-view-gap.enum.js';

/** A company that uses Tsnoba, with who it is and what it holds in messaging. */
export interface SmsBackofficeCompanyRow extends SmsBackofficeCompany, SmsBackofficeCompanyPart {
    /** Null with `messagingGap` null: it has never sent anything. */
    messaging: Nullable<MessagingCompany>;
    /** Why `messaging` could not be read, or null when it was. */
    messagingGap: Nullable<SmsBackofficeViewGap>;
}

/** `GET /api/v1/screens/companies` of `sms-backoffice-bff`. Paged as `sms-api` pages it. */
export type SmsBackofficeCompaniesView = Paginated<SmsBackofficeCompanyRow>;
