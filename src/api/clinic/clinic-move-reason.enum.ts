/**
 * Why a clinic asks a client to move a visit. A fixed list and never free text, so nothing about anybody's health, the
 * client's or a colleague's, can be written into it.
 */
export enum ClinicMoveReason {
    /** The specialist is away that day. Nothing says why. */
    SPECIALIST_AWAY = 'specialist-away',
    /** The machine or the room the treatment needs cannot be used. */
    EQUIPMENT_UNAVAILABLE = 'equipment-unavailable',
    /** The branch is closed that day. */
    BRANCH_CLOSED = 'branch-closed',
    /** The client asked to come sooner and a time came free. Every time offered with it is before the visit. */
    EARLIER_TIME = 'earlier-time',
    /** Anything else, said as a change in the clinic's schedule. */
    OTHER = 'other',
}
