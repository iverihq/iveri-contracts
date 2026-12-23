/** Whose acts of one sort a member is told about in Activity and by email. Nobody is told what somebody chose. */
export enum SocialNoticeAudience {
    EVERYONE = 'everyone',
    /** Only people the member follows. */
    FOLLOWING = 'following',
    NOBODY = 'nobody',
}
