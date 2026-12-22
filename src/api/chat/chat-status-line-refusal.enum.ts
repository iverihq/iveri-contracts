/** Why a status line cannot be set, sent as `details.reason`. Apart from `ChatRefusal` for the reason `ChatEventRefusal` is. */
export enum ChatStatusLineRefusal {
    /** The end is not ahead of now, or further ahead than `CHAT_STATUS_LINE_MAX_DAYS`. */
    TIME = 'status-line-time',
}
