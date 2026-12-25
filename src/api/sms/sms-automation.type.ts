import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { SmsCampaignPause, SmsCampaignResults, SmsLeftOutReason } from './sms-campaign.type.js';
import type { SmsContactGroupRef } from './sms-contact.type.js';

export enum SmsAutomationKind {
    /** On the day kept as `birthday`. Somebody born on 29 February is greeted on the 28th in other years. */
    BIRTHDAY = 'birthday',
    /** When somebody joins a group by a form or by hand. An import sets none off. Once per person and group, for ever. */
    WELCOME = 'welcome',
    /** So many days before a date kept on the contact. */
    BEFORE_DATE = 'before-date',
}

export enum SmsAutomationState {
    OFF = 'off',
    ON = 'on',
    /** Something only a person can put right. What fell due meanwhile is not sent later, except on the same day. */
    PAUSED = 'paused',
}

/** `POST /automations` and `PUT /automations/:id`. Every one is an advert. Only one that is off can be changed. */
export interface SaveSmsAutomationRequest {
    kind: SmsAutomationKind;
    name: string;
    text: string;
    senderName?: string;
    /** `welcome`: the group joined, and needed. The others: only its people. Omitted, all contacts. */
    groupId?: UUID;
    /** `before-date` only, and needed: the name of the date on the contact. */
    dateName?: string;
    /** `before-date` only, and needed: 0 to `SMS_LIMITS.automationDaysBefore`. 0 is the day itself. */
    daysBefore?: number;
    /** The hour in Tbilisi, inside marketing's hours. Not for `welcome`, which goes at once or when the hours begin. */
    hour?: number;
}

export interface SmsAutomation {
    id: UUID;
    kind: SmsAutomationKind;
    state: SmsAutomationState;
    pause: Nullable<SmsCampaignPause>;
    name: string;
    text: string;
    senderName: Nullable<string>;
    group: Nullable<SmsContactGroupRef>;
    dateName: Nullable<string>;
    daysBefore: Nullable<number>;
    hour: Nullable<number>;
    /** People it has written to since it was made. */
    sentToCount: number;
    turnedOnAt: Nullable<IsoDateTime>;
    lastSentAt: Nullable<IsoDateTime>;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

export interface SmsAutomations {
    items: SmsAutomation[];
}

/** `GET /automations/:id`. */
export interface SmsAutomationDetail extends SmsAutomation {
    /** Null when the messaging service did not answer. */
    results: Nullable<SmsCampaignResults>;
}

/** `POST /automations/:id/check`. Whom it reaches in the next 30 days if it is turned on now. Nothing is sent. */
export interface SmsAutomationCheck {
    /** Sent back when turning on, so nobody turns on something other than what they saw. */
    checkId: string;
    peopleCount: number;
    /** `welcome`: a guess, from how many joined in the last 30 days. */
    isGuess: boolean;
    leftOut: { reason: SmsLeftOutReason; count: number }[];
    /** How many more are left out because messages have stopped arriving at their number, as in `SmsCampaignCheck`. */
    unreachedCount?: number;
    examples: { text: string; partCount: number }[];
    maxPartCount: number;
    creditCount: number;
    availableCredits: number;
    hasEnoughCredits: boolean;
}

/** `POST /automations/:id/turn-on`. Also continues a paused one. `POST /automations/:id/turn-off` has no body. */
export interface TurnOnSmsAutomationRequest {
    checkId: string;
}
