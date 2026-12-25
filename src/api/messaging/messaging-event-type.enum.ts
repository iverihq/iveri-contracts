/** What `GET /events` tells a product about, in the order it happened. */
export enum MessagingEventType {
    MESSAGE_STATUS_CHANGED = 'message.status-changed',
    /** Somebody joined a company's stop list. */
    SUPPRESSION_ADDED = 'suppression.added',
    /** Somebody left it. */
    SUPPRESSION_REMOVED = 'suppression.removed',
    SENDER_NAME_STATE_CHANGED = 'sender-name.state-changed',
    /** A company's messages have stopped arriving at a number. */
    UNREACHED_NUMBER_ADDED = 'unreached-number.added',
    /** One arrived again, or the company wants to try again. */
    UNREACHED_NUMBER_REMOVED = 'unreached-number.removed',
}
