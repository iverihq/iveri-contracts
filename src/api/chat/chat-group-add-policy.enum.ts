/**
 * Who may put me straight into a group. Anybody else's group still reaches me, as a request I accept or leave, so
 * nothing is refused and the person who added me is not told.
 */
export enum ChatGroupAddPolicy {
    /** Anybody in Baasi. */
    EVERYONE = 'everyone',
    /** Only the people in my contacts; a group from anybody else arrives under Requests. */
    CONTACTS = 'contacts',
}
