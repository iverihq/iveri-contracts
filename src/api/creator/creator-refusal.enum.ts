/** Why `creator-api` refused something a person can act on, sent as `details.reason` for the client to word. */
export enum CreatorRefusal {
    SLUG_TAKEN = 'slug-taken',
    /** The channel has something missing before it can be sent for a check. `details.missing` lists `CreatorChannelMissing`. */
    CHANNEL_INCOMPLETE = 'channel-incomplete',
    /** The channel's state does not allow this: it is already being checked, or Iveri stopped it. */
    CHANNEL_STATE = 'channel-state',
    /** The channel takes no money now: it is a draft, being checked, paused or stopped. */
    CHANNEL_NOT_TAKING = 'channel-not-taking',
    AMOUNT_OUT_OF_RANGE = 'amount-out-of-range',
    /** The payment service did not answer. Nothing was taken. */
    PAYMENT_UNAVAILABLE = 'payment-unavailable',
    /** The message was already shown or hidden, by this person or a colleague. */
    MESSAGE_STATE = 'message-state',
    TOO_MANY_GOALS = 'too-many-goals',
    TOO_MANY_LEVELS = 'too-many-levels',
    GOAL_STATE = 'goal-state',
    /** The level is switched off, so nobody new can choose it. */
    LEVEL_CLOSED = 'level-closed',
    /** This email already supports the channel every month. */
    ALREADY_A_MEMBER = 'already-a-member',
    MEMBERSHIP_STATE = 'membership-state',
    /** More than `CREATOR_REFUND_HOURS` passed. */
    REFUND_TOO_LATE = 'refund-too-late',
    REFUND_ALREADY_ASKED = 'refund-already-asked',
    /** Somebody else decided this in the meantime. */
    ALREADY_DECIDED = 'already-decided',
}
