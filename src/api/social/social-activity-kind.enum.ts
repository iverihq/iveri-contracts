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
}
