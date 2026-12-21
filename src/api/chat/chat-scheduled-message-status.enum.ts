/** Where a scheduled message is. One that went out is an ordinary message and no longer listed as scheduled. */
export enum ChatScheduledMessageStatus {
    /** Waiting for its time. */
    SCHEDULED = 'scheduled',
    /** Its time came and it could not go out. It stays until its author sends, reschedules or deletes it. */
    FAILED = 'failed',
}
