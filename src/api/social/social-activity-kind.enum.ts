/** What happened, for one line of a member's activity. */
export enum SocialActivityKind {
    POST_LIKED = 'post-liked',
    COMMENT_LIKED = 'comment-liked',
    POST_COMMENTED = 'post-commented',
    COMMENT_REPLIED = 'comment-replied',
    MENTIONED = 'mentioned',
    FOLLOWED = 'followed',
    FOLLOW_REQUESTED = 'follow-requested',
    FOLLOW_ACCEPTED = 'follow-accepted',
    /** Staff decided something about this member or what they posted. */
    MODERATION_NOTICE = 'moderation-notice',
    /** The member's own poll has closed. Only its author is told, once. */
    POLL_CLOSED = 'poll-closed',
    /** Somebody whose posts the member asked to be told about has posted. One line per post. */
    MEMBER_POSTED = 'member-posted',
    /** Somebody shared the member's post in a post of their own, which the line opens. One line per share. */
    POST_SHARED = 'post-shared',
    /**
     * A post the member wrote to be published later could not be. Only its author is told; the line opens no post
     * but the list of what is waiting, which says why. One line per post.
     */
    POST_NOT_PUBLISHED = 'post-not-published',
    /**
     * Somebody the member follows says they are in the photographs of a post, which the line opens and where they
     * answer. Nobody else reads their name there before they do. One line per post.
     */
    NAMED_IN_PHOTO = 'named-in-photo',
}
