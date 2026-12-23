import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

export interface QueueFigures {
    joinedCount: number;
    servedCount: number;
    /** Left by themselves, or were still waiting at the day's end. */
    leftCount: number;
    noShowCount: number;
    /** The middle wait from joining to the first call, or null when nobody was called. */
    usualWaitMinutes: Nullable<number>;
    /** The middle length of a service, or null when none ended. */
    usualServiceMinutes: Nullable<number>;
}

export interface QueueDayFigures extends QueueFigures {
    /** `YYYY-MM-DD` on the place's own clock. */
    day: string;
}

export interface QueueServiceFigures extends QueueFigures {
    serviceId: UUID;
}

export interface QueueHourFigures {
    /** 0 to 23 on the place's own clock. */
    hour: number;
    joinedCount: number;
}

/** `GET /places/:placeId/statistics?from=&to=`, both days included. Counts people, never names one. */
export interface QueueStatistics {
    from: string;
    to: string;
    total: QueueFigures;
    /** Every day asked for, the quiet ones too. */
    days: QueueDayFigures[];
    services: QueueServiceFigures[];
    /** Only hours somebody joined in. */
    hours: QueueHourFigures[];
}
