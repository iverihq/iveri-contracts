import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { MessagingOperator } from '../messaging/messaging-operator.enum.js';
import type { MessagingFigures } from '../messaging/messaging-statistics.type.js';

/** Which part of Tsnoba sent a message. */
export enum SmsMessageSource {
    CAMPAIGN = 'campaign',
    /** The send page. */
    SINGLE = 'single',
    AUTOMATION = 'automation',
    API = 'api',
    /** One-time codes, whoever asked for them. */
    CODE = 'code',
    /** Another product of Iveri. */
    OTHER = 'other',
}

/** Days in Tbilisi, both included: at most `SMS_LIMITS.statisticsDays`. Omitted, the last 30, today included. */
export interface SmsStatisticsQuery {
    /** `2026-12-01`. */
    from?: string;
    until?: string;
}

/** `GET /statistics`. Without test messages. `GET /statistics/export` answers the days as a CSV. */
export interface SmsStatistics {
    from: string;
    until: string;
    total: MessagingFigures;
    /** Every day, nought included. */
    days: ({ day: string } & MessagingFigures)[];
    /** Every source and every operator, nought included. */
    sources: ({ source: SmsMessageSource } & MessagingFigures)[];
    operators: ({ operator: MessagingOperator } & MessagingFigures)[];
    /** As many days, ending the day before `from`. */
    before: { from: string; until: string; total: MessagingFigures };
}

/** `GET /statistics/campaigns`, for the same period: the ten best, by when they started. */
export interface SmsCampaignStatistics {
    from: string;
    until: string;
    /** Those with a counted link first, by the share who opened it; then the others, by the share that arrived. */
    items: SmsCampaignFigures[];
}

export interface SmsCampaignFigures extends MessagingFigures {
    campaignId: UUID;
    name: string;
    startedAt: IsoDateTime;
    /** Null: its text had no counted link. */
    openedCount: Nullable<number>;
}
