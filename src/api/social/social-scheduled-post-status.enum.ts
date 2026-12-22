/** Where a post written to be published later stands. One that was published is an ordinary post and no longer here. */
export enum SocialScheduledPostStatus {
    WAITING = 'waiting',
    /** Its time came and it could not be published; {@link SocialScheduledPostProblem} says why. */
    NOT_PUBLISHED = 'not-published',
}
