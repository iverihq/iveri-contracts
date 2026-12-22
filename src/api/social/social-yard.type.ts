import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';

import type { SocialMemberCard } from './social-member.type.js';
import type { SocialPost } from './social-post.type.js';

/** A page of the Yard: what the people a member follows posted, newest first. */
export interface SocialYardPage extends CursorPage<SocialPost> {
    /**
     * Where the member left off: the time of the newest post they had been shown before this visit, on whichever
     * device. Posts at or before it are not new. It stays the same for the whole visit, so reading the Yard again
     * a minute later does not move it. Null on the first visit, and on every page after the first.
     */
    seenUntil: Nullable<IsoDateTime>;
}

/** What has arrived in the Yard since a post the reader has on screen. Asking changes nothing. */
export interface SocialYardNewPosts {
    /** At most `SOCIAL_LIMITS.YARD_NEW_POSTS_MAX`. The reader's own posts are not counted. */
    count: number;
    hasMore: boolean;
    /** Up to three of the people who posted, the latest first. */
    authors: SocialMemberCard[];
}
