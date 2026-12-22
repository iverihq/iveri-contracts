/** What somebody is doing in a conversation. */
export enum PresenceState {
    /** The thread is open and on their screen. */
    VIEWING = 'viewing',
    /** They are writing a reply, not a note. */
    WRITING = 'writing',
    /** They closed it, put something in front of it, or went offline. */
    LEFT = 'left',
}
