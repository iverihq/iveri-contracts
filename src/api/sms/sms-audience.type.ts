import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { SmsContact } from './sms-contact.type.js';

/** One thing that is true of everybody in an audience. Days are days in Tbilisi. */
export enum SmsAudienceRuleKind {
    /** `groupId`. */
    IN_GROUP = 'in-group',
    /** `groupId`. */
    NOT_IN_GROUP = 'not-in-group',
    /** They agreed to adverts and did not stop. An advert goes to nobody else, whatever the rules say. */
    AGREED = 'agreed',
    /** Added to the contacts in the last `days` days. */
    ADDED_WITHIN = 'added-within',
    /** Born in `month`. Without it, in the month it is when somebody looks. */
    BIRTHDAY_MONTH = 'birthday-month',
    /** The date kept as `dateName` is today or in the next `days` days. */
    DATE_WITHIN = 'date-within',
    /** Opened the counted link of any campaign in the last `days` days. A link is known for 90 days after its campaign. */
    OPENED_WITHIN = 'opened-within',
    /**
     * No campaign and no automatic message was handed over for them in the last `days` days. A message sent by hand or by a
     * program is not seen.
     */
    NOT_WRITTEN_WITHIN = 'not-written-within',
}

/** Only the values its kind names; any other is refused. */
export interface SmsAudienceRule {
    kind: SmsAudienceRuleKind;
    groupId?: UUID;
    /** 1 to `SMS_AUDIENCE_DAYS` of the kind. */
    days?: number;
    /** 1 to 12. */
    month?: number;
    dateName?: string;
}

/** The most days a rule can look back or ahead. */
export const SMS_AUDIENCE_DAYS = Object.freeze({
    [SmsAudienceRuleKind.ADDED_WITHIN]: 366,
    [SmsAudienceRuleKind.DATE_WITHIN]: 366,
    [SmsAudienceRuleKind.OPENED_WITHIN]: 90,
    [SmsAudienceRuleKind.NOT_WRITTEN_WITHIN]: 366,
});

/** `POST /audiences` and `PUT /audiences/:id`. A change also holds for the campaigns that use it and have not begun. */
export interface SaveSmsAudienceRequest {
    name: string;
    /** 1 to `SMS_LIMITS.audienceRules`. Somebody belongs when **every** rule is true of them. */
    rules: SmsAudienceRule[];
}

/**
 * People described by rules and not by a list. Nobody is ever written into one: who belongs is worked out when somebody looks and
 * again when a campaign begins.
 */
export interface SmsAudience {
    id: UUID;
    name: string;
    rules: SmsAudienceRule[];
    /** Now. */
    contactCount: number;
    /** How many of them marketing may be sent to. */
    consentCount: number;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

/** `GET /audiences`, by name. */
export interface SmsAudiences {
    items: SmsAudience[];
}

/** `POST /audiences/count`: the same rules before they are saved. */
export type CountSmsAudienceRequest = Pick<SaveSmsAudienceRequest, 'rules'>;

export interface SmsAudienceCount {
    contactCount: number;
    consentCount: number;
    /** At most `SMS_LIMITS.audienceExamples`, the newest contacts first. */
    examples: Pick<SmsContact, 'id' | 'number' | 'firstName' | 'lastName'>[];
}
