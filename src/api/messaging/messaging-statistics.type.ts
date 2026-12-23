import type { Nullable } from '../../type/nil.type.js';

import type { MessagingTenantScope } from './messaging-message.type.js';
import type { MessagingOperator } from './messaging-operator.enum.js';

/** What was sent, counted by the day it left in Tbilisi. A message that never left is in none of these. */
export interface MessagingFigures {
    /** Handed to an operator, whatever became of it. */
    sentCount: number;
    /** Of those, the ones that arrived so far. Reports still come for days after. */
    deliveredCount: number;
    /** What they cost. */
    creditsSpent: number;
}

/**
 * `GET /messages/statistics`. Days in Tbilisi, both included, at most `MESSAGING_LIMITS.statisticsDays`. Without test messages. Kept when the numbers
 * and the texts are gone, because it holds neither.
 */
export interface MessagingStatisticsQuery extends MessagingTenantScope {
    /** `2026-12-01`. */
    from: string;
    until: string;
}

export interface MessagingStatistics {
    from: string;
    until: string;
    total: MessagingFigures;
    /** Every day of the period, nought included. */
    days: ({ day: string } & MessagingFigures)[];
    /**
     * By the first word of the caller's own reference: `campaign` for `campaign:<id>`. Null for messages without one, and
     * `otp` for every code. Only what occurs.
     */
    references: ({ prefix: Nullable<string> } & MessagingFigures)[];
    /** Only what occurs. */
    operators: ({ operator: MessagingOperator } & MessagingFigures)[];
}

/** `POST /messages/statistics/references`: the same figures for whole references, whenever they left. */
export interface MessagingReferenceStatisticsRequest extends MessagingTenantScope {
    /** At most `MESSAGING_LIMITS.statisticsReferences`. */
    references: string[];
}

export interface MessagingReferenceStatistics {
    /** In the order asked, nought included. */
    items: ({ reference: string } & MessagingFigures)[];
}
