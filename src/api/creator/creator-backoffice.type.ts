import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { CreatorChannelState, CreatorLink } from './creator-channel.type.js';
import type { CreatorRefundState, CreatorReportReason } from './creator-public.type.js';
import type { CreatorText } from './creator-text.type.js';

/**
 * What Iveri's own staff see. Reading needs `platform:backoffice:read`, deciding `creator:review:manage-any`, both only in
 * a token of Iveri's operator workspace. **Never an account number, a viewer's email or a screen's address.**
 */
export interface CreatorBackofficeChannel {
    /** `creator-api` holds no company's name: identity does. */
    tenantId: UUID;
    channelId: UUID;
    slug: string;
    name: string;
    state: CreatorChannelState;
    /** When it was sent for a check, while it waits. */
    waitingSince: Nullable<IsoDateTime>;
    openReportCount: number;
    memberCount: number;
    last30DaysGiftCount: number;
    last30DaysAmountMinor: number;
    createdAt: IsoDateTime;
}

/** `GET /platform/channels?state=&search=&page=&limit=`: those waiting for a check first, the oldest on top. */
export type CreatorBackofficeChannels = Paginated<CreatorBackofficeChannel>;

export interface CreatorBackofficeDecision {
    action: CreatorBackofficeAction;
    note: Nullable<string>;
    decidedBy: UUID;
    decidedAt: IsoDateTime;
}

/** `GET /platform/channels/:channelId`. */
export interface CreatorBackofficeChannelDetail extends CreatorBackofficeChannel {
    about: CreatorText;
    links: CreatorLink[];
    proofCode: string;
    hasPayoutAccount: boolean;
    decisions: CreatorBackofficeDecision[];
}

/** `POST /platform/channels/:channelId/<action>`. Each answers `CreatorBackofficeChannelDetail`. */
export enum CreatorBackofficeAction {
    APPROVE = 'approve',
    /** Back to a draft, with a note the creator reads. */
    SEND_BACK = 'send-back',
    STOP = 'stop',
    /** A stopped channel may take money again. */
    ALLOW = 'allow',
}

/** The note is required for `send-back` and `stop`, because the creator reads it. */
export interface DecideCreatorChannelRequest {
    note?: string;
}

/** `GET /platform/reports?isOpen=&page=&limit=`, the newest first; `POST /platform/reports/:id/close` closes one. */
export interface CreatorBackofficeReport {
    id: UUID;
    channelId: UUID;
    channelName: string;
    reason: CreatorReportReason;
    text: Nullable<string>;
    hasEmail: boolean;
    createdAt: IsoDateTime;
    closedAt: Nullable<IsoDateTime>;
}

export type CreatorBackofficeReports = Paginated<CreatorBackofficeReport>;

/** `GET /platform/refunds?state=&page=&limit=`; `POST /platform/refunds/:id/refund` and `/refuse` decide one. */
export interface CreatorBackofficeRefund {
    id: UUID;
    channelId: UUID;
    channelName: string;
    amountMinor: number;
    paidAt: IsoDateTime;
    askedAt: IsoDateTime;
    reason: Nullable<string>;
    state: CreatorRefundState;
}

export type CreatorBackofficeRefunds = Paginated<CreatorBackofficeRefund>;
