import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { RestaurantChannel } from './restaurant-channel.enum.js';
import type { RestaurantOrderProblemKind } from './restaurant-order-problem-kind.enum.js';
import type { RestaurantOrderProblemStatus } from './restaurant-order-problem-status.enum.js';

/**
 * Saying what was wrong with an online order (`POST /public/:slug/orders/:trackingToken/problem`), once and within
 * `RESTAURANT_PROBLEM_REPORT_HOURS` of it being completed. It moves no money and nobody but the restaurant reads it.
 */
export interface ReportRestaurantOrderProblemRequest {
    kind: RestaurantOrderProblemKind;
    /** The order's lines it is about. Needed for a missing or a wrong dish. */
    lineIds?: UUID[];
    /** Needed for `other`. */
    comment?: string | null;
}

/** The problem as the person who reported it reads it back on their order. */
export interface RestaurantDinerOrderProblem {
    kind: RestaurantOrderProblemKind;
    lineIds: UUID[];
    comment: string | null;
    status: RestaurantOrderProblemStatus;
    answer: string | null;
    answeredAt: IsoDateTime | null;
    reportedAt: IsoDateTime;
}

export interface RestaurantOrderProblemLine {
    id: UUID;
    name: LocalizedText;
    quantity: number;
}

/** The same problem as staff see it, with what they need to put it right. */
export interface RestaurantOrderProblem {
    id: UUID;
    orderId: UUID;
    /** The order's number that day, as every other screen calls it. */
    orderNumber: number;
    /** The branch's business day the order belongs to (`YYYY-MM-DD`). */
    businessDate: string;
    /** Where a refund is made, if the restaurant decides on one. */
    billId: UUID;
    branchId: UUID;
    channel: RestaurantChannel;
    customerName: string | null;
    customerPhone: string | null;
    kind: RestaurantOrderProblemKind;
    lines: RestaurantOrderProblemLine[];
    comment: string | null;
    status: RestaurantOrderProblemStatus;
    answer: string | null;
    answeredAt: IsoDateTime | null;
    /**
     * Whether a first answer is emailed to them as well as shown on their order. When not, they read it only if they
     * look again, so staff may want to call.
     */
    canBeEmailed: boolean;
    totalMinor: number;
    currency: string;
    completedAt: IsoDateTime | null;
    reportedAt: IsoDateTime;
}

/** Open problems first, the longest waiting at the top; then the answered ones, newest first. */
export interface RestaurantOrderProblemPage {
    items: RestaurantOrderProblem[];
    total: number;
    /** Still waiting for an answer at the branch asked about, or at every branch, whatever `status` was asked for. */
    openCount: number;
}

/** Answering, or correcting an answer. Only the first one is emailed. */
export interface AnswerRestaurantOrderProblemRequest {
    answer: string;
}
