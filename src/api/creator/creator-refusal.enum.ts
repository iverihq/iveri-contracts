/** Why `creator-api` refused something a person can act on, sent as `details.reason` for the client to word. */
export enum CreatorRefusal {
    SLUG_TAKEN = 'slug-taken',
    /** The channel has something missing before it can be sent for a check. `details.missing` lists `CreatorChannelMissing`. */
    CHANNEL_INCOMPLETE = 'channel-incomplete',
    /** The channel's state does not allow this: it is already being checked, or Iveri stopped it. */
    CHANNEL_STATE = 'channel-state',
    /** The channel takes no money now: it is a draft, being checked, paused or stopped. */
    CHANNEL_NOT_TAKING = 'channel-not-taking',
    /** Not a Georgian account number, or its two check digits do not fit the rest: something in it is mistyped. */
    ACCOUNT_NUMBER_WRONG = 'account-number-wrong',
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
    /**
     * No longer sent, and kept for a service that still runs an older version. Whoever types an address learns nothing about
     * it: a second monthly support begins like a first one, and only the email to that address says that there are two.
     */
    ALREADY_A_MEMBER = 'already-a-member',
    MEMBERSHIP_STATE = 'membership-state',
    /** More than `CREATOR_REFUND_HOURS` passed. */
    REFUND_TOO_LATE = 'refund-too-late',
    REFUND_ALREADY_ASKED = 'refund-already-asked',
    /** Somebody else decided this in the meantime. */
    ALREADY_DECIDED = 'already-decided',
    /** A new creator needs an invitation now: for signing up without one, and for a company that came another way and begins a channel. */
    INVITATION_NEEDED = 'invitation-needed',
    /** The link is unknown, used, withdrawn or over. It is not said which. */
    INVITATION_INVALID = 'invitation-invalid',
    /** The same sign-up is being made at this moment. Nothing went wrong; the same form can be sent again in a few seconds. */
    SIGN_UP_RUNNING = 'sign-up-running',
    /** The address has an invitation that is not used or withdrawn. `details.invitationId` is the one to send again. */
    ALREADY_INVITED = 'already-invited',
    /** The invitation's state does not allow this. `details.state` is the `CreatorInvitationState` it has now. */
    INVITATION_STATE = 'invitation-state',
}
