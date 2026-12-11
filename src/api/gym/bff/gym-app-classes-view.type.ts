import type { Nullable } from '../../../type/nil.type.js';
import type { GymMyBooking, GymMyProfile } from '../gym-me.type.js';

/**
 * What the gym app's class screens need about the signed-in person: who they are (a no-show pause decides what is
 * offered) and what they have booked. `profile` is null and `bookings` empty until they join.
 */
export interface GymAppClassesView {
    profile: Nullable<GymMyProfile>;
    bookings: GymMyBooking[];
}
