import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { MessagingLocale } from '../messaging/messaging-otp.type.js';

/** `GET /settings` and `PUT /settings`. */
export interface SmsSettings {
    /** What people read on the stop page and in a code. */
    companyName: string;
    /** Somebody is told when the balance falls under this many credits. Null for never. */
    lowBalanceAt: Nullable<number>;
    lowBalanceEmails: string[];
    codeLocale: MessagingLocale;
}

export enum SmsAttentionKind {
    LOW_BALANCE = 'low-balance',
    CAMPAIGN_PAUSED = 'campaign-paused',
    /** The credits will not reach a campaign that begins within a week. */
    CREDITS_SHORT = 'credits-short',
    AUTOMATION_PAUSED = 'automation-paused',
    SENDER_NAME_REFUSED = 'sender-name-refused',
    /** No approved sender name yet, so nothing can be sent. */
    NO_SENDER_NAME = 'no-sender-name',
    PURCHASE_WAITING = 'purchase-waiting',
    COMPANY_SUSPENDED = 'company-suspended',
    /** A webhook's deliveries were given up on. */
    WEBHOOK_FAILING = 'webhook-failing',
}

export interface SmsAttention {
    kind: SmsAttentionKind;
    /** The campaign, automation, name, purchase or webhook it is about. */
    subjectId: Nullable<UUID>;
    subjectName: Nullable<string>;
    since: Nullable<IsoDateTime>;
}

/** `GET /attention`. */
export interface SmsAttentions {
    items: SmsAttention[];
}

/** One company in Iveri's backoffice: what `sms-api` knows about it. */
export interface SmsBackofficeCompany {
    tenantId: UUID;
    companyName: string;
    contactCount: number;
    campaignCount: number;
    paidPurchaseCount: number;
    /** In tetri, before VAT. */
    paidMinor: number;
    creditsBought: number;
    createdAt: IsoDateTime;
}

/** `GET /platform/companies`. */
export type SmsBackofficeCompaniesPage = Paginated<SmsBackofficeCompany>;
