import type { UUID } from '../../type/uuid.type.js';

import type { GymBusyLevel } from './gym-busy-level.enum.js';

/** One open hour of a branch's week and how busy it usually is. */
export interface PublicGymUsualHour {
    /** 0 to 23, on the branch's clock. */
    hour: number;
    level: GymBusyLevel;
}

export interface PublicGymUsualDay {
    /** 1 is Monday and 7 is Sunday. */
    dayOfWeek: number;
    /** Only the hours the branch is open, earliest first. */
    hours: PublicGymUsualHour[];
}

/** When a branch is usually quiet, from the visits of the last `GYM_USUAL_HOURS_WEEKS` weeks. Never a head count. */
export interface PublicGymUsualHours {
    branchId: UUID;
    /** Only the days there is enough to say something about; empty when it is too early to tell. */
    days: PublicGymUsualDay[];
}

export interface GymUsualHour extends PublicGymUsualHour {
    /** People in the branch in that hour, on average, to one decimal place. An estimate: people rarely check out. */
    people: number;
}

export interface GymUsualDay {
    dayOfWeek: number;
    /** In how many of the weeks the day had visits. */
    weeks: number;
    hours: GymUsualHour[];
}

/** The same for the owner, with the numbers behind it. */
export interface GymUsualHoursReport {
    branchId: UUID;
    /** `YYYY-MM-DD`, the first and the last day the visits were read from. */
    from: string;
    to: string;
    capacity: number;
    days: GymUsualDay[];
}
