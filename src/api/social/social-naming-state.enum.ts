/** Where a member stands with a post whose author says they are in its photographs. Only they and the API know it. */
export enum SocialNamingState {
    /** They have not answered, so nobody but the author reads their name there. */
    ASKED = 'asked',
    /** They said yes. */
    SHOWN = 'shown',
    /** They said no, or took their name off later. They may still say yes. The author is not told. */
    HIDDEN = 'hidden',
}
