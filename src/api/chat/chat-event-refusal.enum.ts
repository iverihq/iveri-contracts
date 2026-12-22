/**
 * Why an event in a group cannot be made, answered or changed, sent as `details.reason`. Kept apart from `ChatRefusal`,
 * whose members every app that draws a conversation has to word: only Baasi's own groups hold events.
 */
export enum ChatEventRefusal {
    /** The start is not ahead of now, or further ahead than `CHAT_EVENT_MAX_DAYS`. */
    TIME = 'event-time',
    /** The group already has `CHAT_EVENTS_PER_GROUP` events still to come. */
    LIMIT = 'event-limit',
    /** It has started, so it takes no more answers or changes. */
    STARTED = 'event-started',
    /** It was called off. */
    CANCELLED = 'event-cancelled',
}
