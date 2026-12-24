import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { MessagingCreditBalance } from './messaging-credit.type.js';
import type { MessagingMessageKind, MessagingMessageStatus } from './messaging-message.enum.js';
import type {
    MessagingOperator,
    MessagingRouteHoldReason,
    MessagingRouteLimitUnit,
    MessagingRouteState,
} from './messaging-operator.enum.js';

/**
 * A route that stopped by itself. Messages are still taken and wait, using up no try. It opens again by itself when the
 * operator answers.
 */
export interface MessagingRouteHold {
    since: IsoDateTime;
    reason: MessagingRouteHoldReason;
}

/** One operator's route, as Iveri's staff see it. */
export interface MessagingRoute {
    operator: MessagingOperator;
    state: MessagingRouteState;
    /** True until a contract gives a real connection: nothing reaches a phone. */
    isFake: boolean;
    /** Apart from `state`: a route staff paused is never opened by itself. Null while it is not held. */
    hold: Nullable<MessagingRouteHold>;
    /** How many of `limitUnit` a second. */
    messagesPerSecond: number;
    limitUnit: MessagingRouteLimitUnit;
    /** What the operator charges Iveri for one part, in tetri, up to four decimals. Null until somebody types it. */
    costPerPart: Nullable<string>;
    /** Over the last 30 days. */
    acceptedCount: number;
    deliveredCount: number;
    partCount: number;
}

/** `GET /platform/routes`. */
export interface MessagingRoutes {
    items: MessagingRoute[];
}

/** `PATCH /platform/routes/:operator`. */
export interface UpdateMessagingRouteRequest {
    state?: MessagingRouteState;
    messagesPerSecond?: number;
    limitUnit?: MessagingRouteLimitUnit;
    costPerPart?: Nullable<string>;
}

/** One company, for Iveri's staff. */
export interface MessagingCompany {
    tenantId: UUID;
    balance: MessagingCreditBalance;
    /** This calendar month in Tbilisi. */
    messagesThisMonth: number;
    partsThisMonth: number;
    byKindThisMonth: Record<MessagingMessageKind, number>;
    byStatusThisMonth: Record<MessagingMessageStatus, number>;
    suspendedAt: Nullable<IsoDateTime>;
    suspensionReason: Nullable<string>;
    lastMessageAt: Nullable<IsoDateTime>;
}

/** `GET /platform/companies`. */
export type MessagingCompaniesPage = Paginated<MessagingCompany>;

/** `POST /platform/companies/:tenantId/suspend`. Codes stop too. */
export interface SuspendMessagingCompanyRequest {
    reason: string;
}

/** `POST /platform/companies/:tenantId/samples`. Every opening is logged with who asked and why. */
export interface InspectMessagingSamplesRequest {
    reason: string;
    kind?: MessagingMessageKind;
}

/** A message with its text and the end of its number, shown only after a reason was given. */
export interface MessagingSample {
    messageId: UUID;
    kind: MessagingMessageKind;
    senderName: Nullable<string>;
    text: Nullable<string>;
    recipientEnd: Nullable<string>;
    createdAt: IsoDateTime;
}

export interface MessagingSamples {
    items: MessagingSample[];
}
