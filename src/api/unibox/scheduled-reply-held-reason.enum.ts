export enum ScheduledReplyHeldReason {
    /** The customer wrote first, so the words may no longer fit. */
    CUSTOMER_WROTE = 'customer-wrote',
    /** The channel was off at the time. */
    CHANNEL_INACTIVE = 'channel-inactive',
}
