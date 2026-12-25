import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

export enum SmsForecastItemKind {
    /** A campaign with a time to begin, or the rest of one that is under way. */
    CAMPAIGN = 'campaign',
    /** An automatic message that is on. What it needs is spread over the days, because whom it reaches is known only then. */
    AUTOMATION = 'automation',
}

/** `GET /credits/forecast`: whether the credits are enough for what is planned. Nothing is held for it and nothing refused. */
export interface SmsCreditForecast {
    /** Today in Tbilisi. */
    from: string;
    /** The last of `SMS_LIMITS.forecastDays` days. */
    until: string;
    availableCredits: number;
    /**
     * What one day usually takes beside campaigns and automatic messages: sent by hand, by the public API, as codes. Null
     * with less than a week to judge by, and then nothing is counted for it.
     */
    usualPerDay: Nullable<number>;
    /** Campaigns by when they begin, then automatic messages. */
    items: SmsForecastItem[];
    /** Every day, `from` first. */
    days: SmsForecastDay[];
    /** The first day the credits do not cover. Null: they are enough. */
    runsOutOn: Nullable<string>;
    /** How many more it would take to come through all the days. 0 when they are enough. */
    missingCredits: number;
}

export interface SmsForecastItem {
    kind: SmsForecastItemKind;
    id: UUID;
    name: string;
    /** When it begins or began. Null for an automatic message. */
    beginsAt: Nullable<IsoDateTime>;
    /** What it needs in these days. Null: it cannot be worked out, and nothing is counted for it. */
    creditCount: Nullable<number>;
    /** How many are not there when it begins, after everything before it. Always 0 for an automatic message. */
    missingCredits: number;
}

export interface SmsForecastDay {
    /** `2026-12-28`. */
    day: string;
    /** What is planned for it, the usual sending included. */
    neededCredits: number;
    /** What is left in the evening. Below nought: so many are missing by then. */
    leftCredits: number;
}
