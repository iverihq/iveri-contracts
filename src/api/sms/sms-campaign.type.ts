import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { MessagingMessageKind } from '../messaging/messaging-message.enum.js';
import type { MessagingMessageStatus } from '../messaging/messaging-message.enum.js';
import type { MessagingMessage } from '../messaging/messaging-message.type.js';
import type { MessagingRefusal } from '../messaging/messaging-refusal.enum.js';
import type { MessagingFigures } from '../messaging/messaging-statistics.type.js';

import type { SmsCampaignCode } from './sms-code.type.js';

export enum SmsCampaignState {
    DRAFT = 'draft',
    SCHEDULED = 'scheduled',
    SENDING = 'sending',
    /** Stopped for now: by somebody, for want of credits, or until marketing's hours begin. */
    PAUSED = 'paused',
    /** Everything was handed over. Adverts may still wait for the hours of marketing, and reports may still come. */
    SENT = 'sent',
    /** Stopped for good. What was sent stays sent. */
    STOPPED = 'stopped',
}

export enum SmsCampaignPause {
    BY_PERSON = 'by-person',
    NOT_ENOUGH_CREDITS = 'not-enough-credits',
    OUTSIDE_HOURS = 'outside-hours',
    SENDER_NAME = 'sender-name',
    COMPANY_SUSPENDED = 'company-suspended',
}

/** Why somebody in the chosen groups and audiences is left out. */
export enum SmsLeftOutReason {
    NO_CONSENT = 'no-consent',
    STOPPED = 'stopped',
    OPERATOR_NOT_REACHED = 'operator-not-reached',
    /** In more than one chosen group or audience: sent to once. */
    REPEATED = 'repeated',
}

/** A saved text. */
export interface SmsTemplate {
    id: UUID;
    name: string;
    kind: MessagingMessageKind.TRANSACTIONAL | MessagingMessageKind.MARKETING;
    text: string;
    updatedAt: IsoDateTime;
}

export interface SmsTemplates {
    items: SmsTemplate[];
}

export type SaveSmsTemplateRequest = Pick<SmsTemplate, 'name' | 'kind' | 'text'>;

/** Whom a campaign writes to again, by what they did with the counted link of an earlier one. */
export enum SmsFollowUpAudience {
    OPENED = 'opened',
    NOT_OPENED = 'not-opened',
}

/** `POST /campaigns` and `PUT /campaigns/:id`. A draft may be incomplete; starting one may not. */
export interface SaveSmsCampaignRequest {
    name: string;
    kind: MessagingMessageKind.TRANSACTIONAL | MessagingMessageKind.MARKETING;
    text?: string;
    senderName?: string;
    /** Not together with `followUp`. */
    groupIds?: UUID[];
    /** Beside the groups: whoever is in any of them. Not together with `followUp`. Omitted, none. */
    audienceIds?: UUID[];
    /**
     * One address in the text, `http` or `https`, as it is written there. Each person gets a short link of their own instead,
     * and opening it is counted. Omitted or null for none.
     */
    countedUrl?: Nullable<string>;
    /** Instead of groups: the people a sent campaign with a counted link was handed over for. */
    followUp?: Nullable<{ campaignId: UUID; audience: SmsFollowUpAudience }>;
    /**
     * A code of their own for each person, where the text says `{code}` (`SMS_CODE_FIELD`): the text must say it, or starting is
     * refused. A contact's own field of that name gives way to it. Omitted or null for none.
     */
    code?: Nullable<SmsCampaignCode>;
}

export interface SmsCampaign {
    id: UUID;
    name: string;
    state: SmsCampaignState;
    pause: Nullable<SmsCampaignPause>;
    kind: MessagingMessageKind.TRANSACTIONAL | MessagingMessageKind.MARKETING;
    text: string;
    senderName: Nullable<string>;
    groups: { id: UUID; name: string }[];
    audiences: { id: UUID; name: string }[];
    countedUrl: Nullable<string>;
    followUp: Nullable<{ campaignId: UUID; campaignName: string; audience: SmsFollowUpAudience }>;
    code: Nullable<SmsCampaignCode>;
    scheduledAt: Nullable<IsoDateTime>;
    startedAt: Nullable<IsoDateTime>;
    finishedAt: Nullable<IsoDateTime>;
    /** Frozen when it starts. Nought before. */
    peopleCount: number;
    /** Handed over so far. */
    handedOverCount: number;
    /** Refused while being handed over, for example stopped since the start. They have no message, so no result counts them. */
    refusedCount: number;
    createdByUserId: Nullable<UUID>;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

/** Reports by status, asked of the messaging service and never kept here. Null when it did not answer. */
export interface SmsCampaignDetail extends SmsCampaign {
    results: Nullable<SmsCampaignResults>;
    /** Why the people of `refusedCount` were refused, the most first. Empty when nobody was. */
    refusals: SmsCampaignRefusal[];
    /**
     * People who opened the counted link, each once. Null without such a link. Programs that open links for a preview and do not
     * run the page are not counted.
     */
    openedCount: Nullable<number>;
    /** People whose code was used. Null without codes. */
    usedCodeCount: Nullable<number>;
    /** Until when the short links work and the campaign can be followed up. Null without a counted link or before it began. */
    linksEndAt: Nullable<IsoDateTime>;
    /**
     * `POST /campaigns/:id/stop` would still call something back: it is planned, sending or paused, or it is `sent` and some of
     * its messages have not left yet. False for a `sent` one when the messaging service did not answer.
     */
    isStoppable: boolean;
}

export interface SmsCampaignRefusal {
    /**
     * `RECIPIENT_STOPPED` is somebody who stopped after the campaign began. Campaigns sent before 2026-12-24 have them
     * under `CONSENT_MISSING`.
     */
    reason: MessagingRefusal;
    count: number;
}

export interface SmsCampaignResults {
    byStatus: Record<MessagingMessageStatus, number>;
    creditsSpent: number;
}

/** A campaign in the list, with how it went. */
export interface SmsCampaignListItem extends SmsCampaign {
    /** Null before it began, and when the messaging service did not answer. Zeros while nothing has left yet. */
    figures: Nullable<MessagingFigures>;
}

export type SmsCampaignsPage = Paginated<SmsCampaignListItem>;

/** `POST /campaigns/:id/check`. What starting it now would do. Nothing is sent. */
export interface SmsCampaignCheck {
    /** Sent back when starting, so nobody starts something other than what they saw. */
    checkId: string;
    peopleCount: number;
    leftOut: { reason: SmsLeftOutReason; count: number }[];
    /**
     * How many more an advert leaves out because messages have stopped arriving at their number (`MESSAGING_UNREACHED`). Apart from
     * `leftOut`, whose reasons an open page of an older panel has no words for.
     */
    unreachedCount?: number;
    /** The text as the first people will read it, with an invented name when nobody has one. */
    examples: { text: string; partCount: number }[];
    /** The most parts anybody's text takes: names make some longer. */
    maxPartCount: number;
    creditCount: number;
    availableCredits: number;
    hasEnoughCredits: boolean;
    /** Links in the text outside Georgia's `.ge`, which an operator may bill as international. */
    foreignLinks: string[];
}

/** `POST /campaigns/:id/start`. */
export interface StartSmsCampaignRequest {
    checkId: string;
    /** Omitted, at once. */
    scheduledAt?: IsoDateTime;
}

/**
 * `POST /messages`, with an `Idempotency-Key`: at most `SMS_LIMITS.sendPeople` people, from the panel. `POST /messages/:id/cancel`
 * calls one back that has not left yet and answers it; too late is a 409, `MessagingRefusal.MESSAGE_LEFT`.
 */
export interface SendSmsRequest {
    recipients: string[];
    text: string;
    kind: MessagingMessageKind.TRANSACTIONAL | MessagingMessageKind.MARKETING;
    senderName?: string;
    /** Only to `MESSAGING_TEST_RECIPIENTS`: free, reaches nobody, and needs neither an agreement nor an approved name. */
    isTest?: boolean;
    /** Not before this moment, at most `SMS_LIMITS.sendAheadDays` from now. One that has passed means at once. */
    sendAt?: IsoDateTime;
}

/**
 * `POST /messages/table`, with an `Idempotency-Key`: 1 to `SMS_LIMITS.tableRows` messages, each with a text and a time of its
 * own, out of a table somebody pasted. Always service messages (`transactional`) and never adverts. Answers `SmsSendAnswer`, a
 * line's result in its place.
 */
export interface SendSmsTableRequest {
    rows: SmsTableRow[];
    senderName?: string;
}

export interface SmsTableRow {
    recipient: string;
    /** As this person reads it. Nothing in it is filled in. */
    text: string;
    /** As for `SendSmsRequest`. */
    sendAt?: IsoDateTime;
    /** Not after this moment: the visit it reminds of. Too late, it is not sent and costs nothing. After `sendAt`. */
    sendBy?: IsoDateTime;
}

/** `POST /public/links/:token/open`, asked by the page behind `…/l/<token>`. An unknown or old one is a 404, `link-ended`. */
export interface SmsOpenedLink {
    /** The address the campaign was written with. Never anything a request can choose. */
    url: string;
}

/** One person of a send: a message, or why there is none. */
export interface SmsSendResult {
    recipient: string;
    message: Nullable<MessagingMessage>;
    refusal: Nullable<MessagingRefusal>;
}

/** In the order asked. */
export interface SmsSendAnswer {
    results: SmsSendResult[];
}
