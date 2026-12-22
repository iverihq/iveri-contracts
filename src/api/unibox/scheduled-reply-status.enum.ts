export enum ScheduledReplyStatus {
    /** Goes out by itself at `sendAt`. */
    WAITING = 'waiting',
    /** Stays until a person sends it, gives it a new time or removes it. */
    HELD = 'held',
}
