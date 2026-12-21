/** How a call or message to a member who has stopped coming went, as the desk records it. */
export enum GymFollowUpOutcome {
    /** Spoke to them. */
    REACHED = 'reached',
    /** Nobody answered. */
    NO_ANSWER = 'no-answer',
    /** A voicemail, a text or a message left for them. */
    LEFT_MESSAGE = 'left-message',
}
