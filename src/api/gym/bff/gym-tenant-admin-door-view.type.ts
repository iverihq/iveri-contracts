import type { GymBranchOccupancy } from '../gym-branch.type.js';
import type { GymCheckIn } from '../gym-door.type.js';

/**
 * The door screen's two lists for one branch, in one answer: how full every branch is and the latest check-ins at this
 * one. Both are the screen (it needs `gym:door:read` to be open at all), so either failing fails the view. A branch hint
 * on the socket refetches this one answer where it used to refetch two.
 */
export interface GymTenantAdminDoorView {
    /** How full each branch is now. */
    occupancy: GymBranchOccupancy[];
    /** The latest check-ins at this branch, newest first, as `GET /door/check-ins` lists them. */
    recentCheckIns: GymCheckIn[];
}
