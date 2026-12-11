import type { Nullable } from '../../../type/nil.type.js';
import type { GymMyMembership, GymMyProfile } from '../gym-me.type.js';

/** What the gym app's Me tab needs about the signed-in person. `profile` is null and `memberships` empty until they join. */
export interface GymAppAccountView {
    profile: Nullable<GymMyProfile>;
    memberships: GymMyMembership[];
}
