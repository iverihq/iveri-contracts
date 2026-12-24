import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { CreatorLink } from './creator-channel.type.js';
import type { CreatorMembershipState } from './creator-membership.type.js';
import type { CreatorGiftState } from './creator-money.type.js';
import type { CreatorLocale, CreatorText } from './creator-text.type.js';

export interface CreatorPublicLevel {
    id: UUID;
    name: CreatorText;
    benefit: CreatorText;
    amountMinor: number;
}

export interface CreatorPublicGoal {
    name: CreatorText;
    targetMinor: number;
    raisedMinor: number;
}

export interface CreatorPublicFinishedGoal {
    name: CreatorText;
    raisedMinor: number;
    proof: CreatorText;
    finishedAt: IsoDateTime;
}

/** `GET /public/channels/:slug`. A draft, a channel being checked and an unknown one are all 404. */
export interface CreatorPublicChannel {
    slug: string;
    name: string;
    about: CreatorText;
    links: CreatorLink[];
    avatarUrl: Nullable<string>;
    coverUrl: Nullable<string>;
    /** False while the creator takes a break or Iveri stopped the channel: the page stays and says so. */
    takesMoney: boolean;
    /** Whether a person reads a message before it goes live. */
    holdsMessages: boolean;
    /** The fee in hundredths of a percent (500 is 5%), so the page says what the creator gets while the amount is typed. */
    giftFeeBasisPoints: number;
    membershipFeeBasisPoints: number;
    levels: CreatorPublicLevel[];
    goals: CreatorPublicGoal[];
    finishedGoals: CreatorPublicFinishedGoal[];
}

/** `POST /public/channels/:slug/gifts`. Answers `CreatorCheckout`. */
export interface GiveCreatorGiftRequest {
    amountMinor: number;
    viewerName?: string;
    message?: string;
    /** Made up by the page once per form. Sending the form twice answers the same checkout. */
    requestKey: UUID;
    locale: CreatorLocale;
}

/** `POST /public/channels/:slug/memberships`. Answers `CreatorCheckout`. */
export interface StartCreatorMembershipRequest {
    levelId: UUID;
    viewerName?: string;
    /** For the receipt, the reminder and the link that cancels. */
    email: string;
    requestKey: UUID;
    locale: CreatorLocale;
}

export interface CreatorCheckout {
    /** Opens the gift or the monthly support later. The whole authorization, so never in a log or an address sent to a server. */
    token: string;
    /** The bank's page. */
    checkoutUrl: string;
}

/** `GET /public/gifts/:token`. */
export interface CreatorViewerGift {
    channelSlug: string;
    channelName: string;
    state: CreatorGiftState;
    amountMinor: number;
    netMinor: number;
    /** Until when the money can be asked back, or null when it no longer can or already was. */
    refundUntil: Nullable<IsoDateTime>;
    refundState: Nullable<CreatorRefundState>;
}

export enum CreatorRefundState {
    ASKED = 'asked',
    REFUNDED = 'refunded',
    REFUSED = 'refused',
}

/** `POST /public/gifts/:token/refund`. Answers `CreatorViewerGift`. */
export interface AskCreatorRefundRequest {
    reason?: string;
}

/** `GET /public/memberships/:token` and `POST /public/memberships/:token/cancel`, which needs no reason and works at once. */
export interface CreatorViewerMembership {
    channelSlug: string;
    channelName: string;
    levelName: CreatorText;
    benefit: CreatorText;
    amountMinor: number;
    state: CreatorMembershipState;
    /** Null once nothing more is taken. */
    nextPaymentAt: Nullable<IsoDateTime>;
    reminderAt: Nullable<IsoDateTime>;
    /** Until when the benefits stay after cancelling. */
    endsAt: Nullable<IsoDateTime>;
}

export enum CreatorReportReason {
    /** Somebody promises a prize or a win for a gift. */
    FALSE_PROMISE = 'false-promise',
    NOT_THE_CREATOR = 'not-the-creator',
    HARMFUL_CONTENT = 'harmful-content',
    CHILD_AT_RISK = 'child-at-risk',
    OTHER = 'other',
}

/** `POST /public/channels/:slug/reports`. Answers 204. */
export interface ReportCreatorChannelRequest {
    reason: CreatorReportReason;
    text?: string;
    email?: string;
}

export interface CreatorScreenAlert {
    id: UUID;
    viewerName: Nullable<string>;
    text: Nullable<string>;
    amountMinor: number;
    isMonthly: boolean;
    shownAt: IsoDateTime;
}

/**
 * `GET /public/screens/:token`: the stream and the second phone. Never a sum of the day.
 *
 * `POST /screen/clear` takes every message off both. No body, answers 204, needs `creator:message:moderate`.
 */
export interface CreatorScreen {
    channelName: string;
    /** The latest messages somebody let through, the newest first. Empty after the screen was cleared. */
    alerts: CreatorScreenAlert[];
    goal: Nullable<CreatorPublicGoal>;
    asOf: IsoDateTime;
}
