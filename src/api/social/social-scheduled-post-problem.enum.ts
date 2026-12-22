/** Why a waiting post was not published when its time came. Its author may correct it and choose another time. */
export enum SocialScheduledPostProblem {
    /** The author could not post at that moment: suspended, banned or leaving. */
    ACCOUNT_RESTRICTED = 'account-restricted',
    /** A photograph it was to show is no longer there. */
    MEDIA_GONE = 'media-gone',
    /** Something on our side kept failing. */
    FAILED = 'failed',
}
