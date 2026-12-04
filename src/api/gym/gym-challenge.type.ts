import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { GymChallengeMetric } from './gym-challenge-metric.enum.js';
import type { GymChallengePhase } from './gym-challenge-phase.enum.js';
import type { GymResourceStatus } from './gym-resource-status.enum.js';

/**
 * A gym-wide challenge as its staff see it: count something between two dates and reach a target.
 *
 * Every member takes part; nobody joins. Progress is read from the door, the workout log and class attendance, so a
 * member cannot claim it and the desk never types it in. Members see only their own progress, never anybody else's.
 */
export interface GymChallenge {
    id: UUID;
    title: LocalizedText;
    description: Nullable<LocalizedText>;
    /** What the desk hands to somebody who finished, in the gym's words. Null when there is nothing to hand out. */
    reward: Nullable<LocalizedText>;
    metric: GymChallengeMetric;
    target: number;
    /** First counted day, in the gym's own calendar. */
    startsOn: string;
    /** Last counted day, inclusive. */
    endsOn: string;
    /** An inactive challenge is hidden from members and no longer counted in their screens. */
    status: GymResourceStatus;
    /** Members who have reached the target so far. */
    completedCount: number;
    /** Of those, how many have been given the reward at the desk. */
    rewardsGivenCount: number;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

/**
 * Adding a challenge. `target` is 1 to 500; for `active-days` it may not exceed the number of days the challenge runs.
 * A challenge runs at most 366 days.
 */
export interface CreateGymChallengeRequest {
    title: LocalizedText;
    description?: Nullable<LocalizedText>;
    reward?: Nullable<LocalizedText>;
    metric: GymChallengeMetric;
    target: number;
    startsOn: string;
    endsOn: string;
}

/**
 * Changing a challenge. The wording and the status may always change; the metric, target and dates only before the
 * first counted day, so nobody's finish is moved under them (`challenge-started`).
 */
export interface UpdateGymChallengeRequest {
    title?: LocalizedText;
    description?: Nullable<LocalizedText>;
    reward?: Nullable<LocalizedText>;
    metric?: GymChallengeMetric;
    target?: number;
    startsOn?: string;
    endsOn?: string;
    status?: GymResourceStatus;
}

/** One member's progress in a challenge, as the staff see it. Only members who have counted anything are listed. */
export interface GymChallengeStanding {
    memberId: UUID;
    /** The short number on the member's card. */
    memberCode: string;
    displayName: string;
    progress: number;
    /** The day the member reached the target, or null while they have not. */
    completedOn: Nullable<string>;
    /** When the desk recorded handing over the reward, or null. */
    rewardGivenAt: Nullable<IsoDateTime>;
}

/** Everybody who has counted anything, finished first (earliest finish first), then by progress. */
export interface GymChallengeStandings {
    challenge: GymChallenge;
    standings: GymChallengeStanding[];
}

/** A challenge as the member reads it: only their own progress. */
export interface GymMyChallenge {
    id: UUID;
    title: LocalizedText;
    description: Nullable<LocalizedText>;
    reward: Nullable<LocalizedText>;
    metric: GymChallengeMetric;
    target: number;
    startsOn: string;
    endsOn: string;
    phase: GymChallengePhase;
    /** Never above the target: what is left to do is what matters to the member. */
    progress: number;
    completedOn: Nullable<string>;
    rewardGivenAt: Nullable<IsoDateTime>;
}
