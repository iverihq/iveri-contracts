import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { CreatorText } from './creator-text.type.js';

/** `paid` only after the bank's own answer, never because the viewer came back to the page. */
export enum CreatorGiftState {
    PENDING = 'pending',
    PAID = 'paid',
    FAILED = 'failed',
    REFUNDED = 'refunded',
}

export enum CreatorGiftKind {
    ONCE = 'once',
    MONTHLY = 'monthly',
}

export enum CreatorMessageState {
    WAITING = 'waiting',
    SHOWN = 'shown',
    HIDDEN = 'hidden',
}

/** Why the filter held a message. It then waits even when `holdsMessages` is off. */
export enum CreatorMessageHold {
    PHONE_NUMBER = 'phone-number',
    LINK = 'link',
    INSULT = 'insult',
    BLOCKED_WORD = 'blocked-word',
}

/** One paid gift with its words. `GET /messages?state=&cursor=` lists them, the newest first. */
export interface CreatorMessage {
    id: UUID;
    /** Null for somebody who gave no name. */
    viewerName: Nullable<string>;
    text: Nullable<string>;
    amountMinor: number;
    kind: CreatorGiftKind;
    state: CreatorMessageState;
    hold: Nullable<CreatorMessageHold>;
    paidAt: IsoDateTime;
}

export type CreatorMessages = CursorPage<CreatorMessage>;

/** What `POST /messages/:id/<action>` is called with. Both answer `CreatorMessage`. */
export enum CreatorMessageAction {
    SHOW = 'show',
    HIDE = 'hide',
}

/** One payment as the creator's books see it. `GET /gifts?month=&cursor=`. */
export interface CreatorGift {
    id: UUID;
    kind: CreatorGiftKind;
    state: CreatorGiftState;
    viewerName: Nullable<string>;
    amountMinor: number;
    /** What we and the bank keep, out of `amountMinor`. */
    feeMinor: number;
    /** What the creator gets: `amountMinor - feeMinor`. */
    netMinor: number;
    paidAt: Nullable<IsoDateTime>;
    refundedAt: Nullable<IsoDateTime>;
}

export type CreatorGifts = CursorPage<CreatorGift>;

/** `GET /summary`. What the creator gets, after the fee, on Tbilisi's clock. */
export interface CreatorSummary {
    todayMinor: number;
    monthMinor: number;
    memberCount: number;
    /** What the running monthly supports bring in one month. */
    membersMonthlyMinor: number;
    waitingMessageCount: number;
}

/** `GET /statements/:month` (`YYYY-MM`). */
export interface CreatorStatement {
    month: string;
    giftCount: number;
    amountMinor: number;
    feeMinor: number;
    refundedMinor: number;
    netMinor: number;
    days: { date: string; giftCount: number; netMinor: number }[];
}

export enum CreatorGoalState {
    OPEN = 'open',
    FINISHED = 'finished',
}

/** `GET /goals` answers `CreatorGoal[]`: the open ones first, then the finished, the newest first. */
export interface CreatorGoal {
    id: UUID;
    name: CreatorText;
    targetMinor: number;
    raisedMinor: number;
    state: CreatorGoalState;
    /** What the money became, which the creator writes when finishing. */
    proof: Nullable<CreatorText>;
    finishedAt: Nullable<IsoDateTime>;
}

/** `POST /goals` and `PUT /goals/:id`. */
export interface SaveCreatorGoalRequest {
    name: CreatorText;
    targetMinor: number;
}

/** `POST /goals/:id/finish`. */
export interface FinishCreatorGoalRequest {
    proof: CreatorText;
}
