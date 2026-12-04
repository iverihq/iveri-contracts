/** How a closed poll ended, for the line telling its author. */
export enum SocialPollOutcome {
    /** One answer has more votes than any other. */
    LEADER = 'leader',
    /** Two or more answers share the most votes. */
    TIE = 'tie',
    /** Nobody voted. */
    NO_VOTES = 'no-votes',
}
