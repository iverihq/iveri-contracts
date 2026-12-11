import type { Nullable } from '../../../type/nil.type.js';
import type { GymMyChallenge } from '../gym-challenge.type.js';
import type { GymMyProfile } from '../gym-me.type.js';
import type { GymRoutine, GymTrainingSummary, GymWorkout } from '../gym-training.type.js';

/**
 * What the gym app's Train tab needs, in one answer from `gym-app-bff`.
 *
 * `recentWorkouts` are the newest finished workouts set by set (at most `GYM_APP_RECENT_WORKOUTS`), from which the app
 * works out what each exercise was last time. `gym-api` serves a list of summaries and each workout on its own, so
 * this is one request where the app made thirteen. `profile` is null, `training` null and the lists empty until the
 * person joins.
 */
export interface GymAppTrainView {
    profile: Nullable<GymMyProfile>;
    training: Nullable<GymTrainingSummary>;
    routines: GymRoutine[];
    challenges: GymMyChallenge[];
    recentWorkouts: GymWorkout[];
}
