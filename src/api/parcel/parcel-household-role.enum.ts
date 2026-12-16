/** What a member may do in a household. A viewer reads; an editor changes; an owner also manages members. */
export enum ParcelHouseholdRole {
    OWNER = 'owner',
    EDITOR = 'editor',
    VIEWER = 'viewer',
}
