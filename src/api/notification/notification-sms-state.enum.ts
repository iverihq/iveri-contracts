/** What became of a notification's SMS, for the product that asked for it. */
export enum NotificationSmsState {
    /** On its way: it has not left yet. */
    WAITING = 'waiting',
    /** The person's operator took it, and has not said more. */
    SENT = 'sent',
    /** It is on the person's phone. */
    ARRIVED = 'arrived',
    /** It did not reach the person. */
    NOT_ARRIVED = 'not-arrived',
    /** It may have reached the person, and nobody can say. Never sent again. */
    UNKNOWN = 'unknown',
    /** It never went, for the reason in `problem`. */
    REFUSED = 'refused',
}
