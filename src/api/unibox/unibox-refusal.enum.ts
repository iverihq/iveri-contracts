/**
 * Why `unibox-api` refused something an agent can do something about.
 *
 * Sent as `error.details.reason`. An inbox shown in Georgian cannot print the API's English sentence at the agent, so
 * each of these is a key `unibox-web` translates. The English `message` remains for a log line and for anything that
 * does not know this list.
 */
export enum UniboxRefusal {
    /** The conversation's channel has been switched off, so a reply has nowhere to go. */
    CHANNEL_INACTIVE = 'channel-inactive',
    /** The conversation cannot move to that status from where it is now. Carries `currentStatus` and `requestedStatus`. */
    STATUS_NOT_ALLOWED = 'status-not-allowed',
    /** A conversation is snoozed until a moment that has to be in the future. */
    SNOOZE_IN_PAST = 'snooze-in-past',
    /** Another canned reply already uses that shortcut. */
    SHORTCUT_TAKEN = 'shortcut-taken',
    /** Another team already has that name. */
    TEAM_NAME_TAKEN = 'team-name-taken',
    /** Another channel already has that key. */
    CHANNEL_KEY_TAKEN = 'channel-key-taken',
    /** Too many replies in one conversation at once. Carries `retryAfterSeconds`. */
    SEND_RATE_LIMITED = 'send-rate-limited',
    /** Too many requests at once. Carries `retryAfterSeconds`. */
    RATE_LIMITED = 'rate-limited',
    /** Conduit would not take the reply, which is the channel's connection or operation, not the reply itself. */
    DISPATCH_REFUSED = 'dispatch-refused',
    /** Conduit could not be reached, so the reply was not handed over. Trying again may work. */
    DISPATCH_UNAVAILABLE = 'dispatch-unavailable',
    /**
     * Send again was asked of a message that is not a failed reply: it was sent after all, is still on its way, or is
     * not a reply. Carries `currentStatus`.
     */
    REPLY_NOT_FAILED = 'reply-not-failed',
    /**
     * Send again was asked of the AI agent's reply in a conversation a person has taken over since, where the AI agent
     * no longer speaks.
     */
    HANDED_OVER = 'handed-over',
    /**
     * Send again was asked of a failed reply whose own dispatch Conduit is sending right now (an operator redrove it):
     * sending it again as well could reach the customer twice. Wait for that attempt to end.
     */
    ORIGINAL_STILL_SENDING = 'original-still-sending',
    /** The AI agent could not be reached or would not run, so a preview has no answer. Trying again may work. */
    AI_UNAVAILABLE = 'ai-unavailable',
    /** Another label already has that name, whatever its case. */
    LABEL_NAME_TAKEN = 'label-name-taken',
    /** The company has as many labels as it may keep. Carries `limit`. */
    LABEL_LIMIT_REACHED = 'label-limit-reached',
    /** The conversation carries as many labels as it may. Carries `limit`. */
    CONVERSATION_LABEL_LIMIT_REACHED = 'conversation-label-limit-reached',
    /** A note mentions somebody who cannot open this company's inbox: they left, or lost the permission. */
    MENTION_NOT_AGENT = 'mention-not-agent',
    /** The customer was asked for a rating and may still answer; a second question would confuse the first. */
    RATING_ALREADY_ASKED = 'rating-already-asked',
    /** Joining these contacts would make one customer of too many. Carries `limit`. */
    SAME_CUSTOMER_LIMIT_REACHED = 'same-customer-limit-reached',
    /** A reply is scheduled for a moment that has to be in the future. */
    SEND_TIME_IN_PAST = 'send-time-in-past',
    /** A reply is scheduled too far ahead. Carries `limitDays`. */
    SEND_TIME_TOO_FAR = 'send-time-too-far',
    /** The conversation holds as many scheduled replies as it may. Carries `limit`. */
    SCHEDULED_REPLY_LIMIT_REACHED = 'scheduled-reply-limit-reached',
    /** The scheduled reply is going out right now, so it cannot be changed, removed or sent by hand. */
    SCHEDULED_REPLY_SENDING = 'scheduled-reply-sending',
    /** A held scheduled reply was changed without a new time, so nothing says when it goes out. */
    SCHEDULED_REPLY_HELD = 'scheduled-reply-held',
    /** The provider no longer has the file a customer sent. Final. */
    FILE_GONE = 'file-gone',
    /** The file is larger than Unibox keeps. Final. */
    FILE_TOO_LARGE = 'file-too-large',
    /** The channel's connection gives no files. Final. */
    FILE_NOT_SUPPORTED = 'file-not-supported',
    /** The file was kept for as long as files are, and deleted since. Final. */
    FILE_REMOVED = 'file-removed',
    /** The file is being fetched from the provider right now. Carries `retryAfterSeconds`. */
    FILE_LOADING = 'file-loading',
    /** The file could not be fetched just now, and is not asked for again before `retryAfterSeconds`. */
    FILE_UNAVAILABLE = 'file-unavailable',
    /**
     * Somebody else answered the customer after the writer of this reply began. Carries `AnsweredMeanwhileDetails`; the
     * reply was not sent, and goes out when it is sent again naming that answer as the last message seen.
     */
    ANSWERED_MEANWHILE = 'answered-meanwhile',
}
