/** How far the gym is with something reported broken. */
export enum GymFaultStatus {
    /** Reported; nobody has taken it up yet. */
    NEW = 'new',
    /** The gym is seeing to it. */
    IN_PROGRESS = 'in-progress',
    /** It works again. */
    FIXED = 'fixed',
    /** Looked at, and there was nothing to repair. */
    DISMISSED = 'dismissed',
}
