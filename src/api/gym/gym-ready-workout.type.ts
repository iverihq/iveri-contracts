import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { GymClassLevel } from './gym-class-level.enum.js';
import type { GymRoutineItem } from './gym-training.type.js';
import type { GymWorkoutGoal } from './gym-workout-goal.enum.js';

/** What members read about a routine of the gym's library that was published for everybody to take. */
export interface GymRoutinePublication {
    title: LocalizedText;
    description: Nullable<LocalizedText>;
    level: GymClassLevel;
    goal: GymWorkoutGoal;
    aboutMinutes: number;
    publishedAt: IsoDateTime;
    /** How many members hold a copy now. Who they are is not said. */
    takenCount: number;
}

/** Publishes a library routine, or replaces the words of one already published. */
export interface PublishGymRoutineRequest {
    /** At most `GYM_READY_WORKOUT_TITLE_MAX_LENGTH` characters in each language. */
    title: LocalizedText;
    /** At most `GYM_READY_WORKOUT_DESCRIPTION_MAX_LENGTH` characters in each language. */
    description?: Nullable<LocalizedText>;
    level: GymClassLevel;
    goal: GymWorkoutGoal;
    /** `GYM_READY_WORKOUT_MINUTES_MIN` to `GYM_READY_WORKOUT_MINUTES_MAX`. */
    aboutMinutes: number;
}

/** An exercise as every member reads it. A target weight is one person's, so there is none here and none is copied. */
export type GymReadyWorkoutItem = Omit<GymRoutineItem, 'targetWeightGrams'>;

/** A workout the gym's trainers published, as a member finds it. */
export interface GymReadyWorkout {
    /** The gym's own routine, which a member takes a copy of. */
    id: UUID;
    title: LocalizedText;
    description: Nullable<LocalizedText>;
    level: GymClassLevel;
    goal: GymWorkoutGoal;
    aboutMinutes: number;
    items: GymReadyWorkoutItem[];
    /** The member's own copy while they hold one; it does not follow later changes to this workout. */
    takenRoutineId: Nullable<UUID>;
}
