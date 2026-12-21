/**
 * Why a message cannot be scheduled, sent as `details.reason`. Kept apart from `ChatRefusal`, whose members every app
 * that draws a conversation has to word: these two are only met by an app that offers scheduling.
 */
export enum ChatScheduleRefusal {
    /** The time is in the past, or further ahead than `CHAT_SCHEDULED_MESSAGE_MAX_DAYS`. */
    TIME = 'schedule-time',
    /** This person already has `CHAT_SCHEDULED_MESSAGES_PER_CONVERSATION` waiting in this conversation. */
    LIMIT = 'schedule-limit',
}
