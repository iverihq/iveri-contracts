import type { Nullable } from '../../../type/nil.type.js';
import type { GymMyBooking, GymMyMembership, GymMyProfile } from '../gym-me.type.js';
import type { GymTrainingSummary } from '../gym-training.type.js';

/**
 * What the gym app's home tab (the pass) needs about the signed-in person, in one answer from `gym-app-bff`.
 *
 * `profile` is null until the person has joined this gym, which is a normal state; the lists are then empty and
 * `training` null, because `gym-api` has nothing of theirs to give.
 */
export interface GymAppHomeView {
    profile: Nullable<GymMyProfile>;
    memberships: GymMyMembership[];
    bookings: GymMyBooking[];
    training: Nullable<GymTrainingSummary>;
}
