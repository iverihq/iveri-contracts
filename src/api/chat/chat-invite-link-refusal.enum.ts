/**
 * Why another invitation link cannot be made, sent as `details.reason`. Kept apart from `ChatRefusal`, whose members
 * every app that draws a conversation has to word: only an app whose groups have invitation links meets it.
 */
export enum ChatInviteLinkRefusal {
    /** The group already has `CHAT_INVITE_LINKS_PER_GROUP` links. Closing one makes room. */
    LIMIT = 'invite-link-limit',
}
