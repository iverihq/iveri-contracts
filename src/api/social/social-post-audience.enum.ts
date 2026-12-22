/** Who a post is for. Chosen when it is written, and never changed afterwards. */
export enum SocialPostAudience {
    /** Everybody who may see what its author posts: anybody, or the followers of a private account. */
    EVERYONE = 'everyone',
    /** Its author, and whoever is in their circle at the moment they look. To anybody else it does not exist. */
    CIRCLE = 'circle',
}
