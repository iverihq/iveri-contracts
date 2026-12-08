/**
 * Who may comment on a member's posts, chosen once for all of them, and on any one post that has its own
 * choice (`SocialPost.postCommentAudience`).
 *
 * Turning comments off on one post (`commentsDisabled`) still applies on top of this, and the author
 * may always comment on their own post.
 */
export enum SocialCommentAudience {
    /** Anybody who can see the post. */
    EVERYONE = 'everyone',
    /** People who follow the author. */
    FOLLOWERS = 'followers',
    /** People the author follows. */
    FOLLOWING = 'following',
}
