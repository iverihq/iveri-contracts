/** Why I cannot be reminded about a message, sent as `details.reason`. Apart from `ChatRefusal`: only Baasi's own people have reminders. */
export enum ChatReminderRefusal {
    /** The moment is not ahead of now, or further ahead than `CHAT_REMINDER_MAX_DAYS`. */
    TIME = 'reminder-time',
    /** I already have `CHAT_REMINDER_LIMIT` reminders. */
    LIMIT = 'reminder-limit',
}
