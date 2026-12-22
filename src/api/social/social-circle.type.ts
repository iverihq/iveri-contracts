import type { CursorPage } from '../../type/cursor-page.type.js';

import type { SocialMemberListItem } from './social-member.type.js';

/**
 * The people in a member's circle, the latest to follow first. Each follows the member, and leaves the circle when
 * that ends. Only the member ever reads this: nobody is told they are in it.
 */
export interface SocialCirclePage extends CursorPage<SocialMemberListItem> {
    /** Everybody in it, at most `SOCIAL_LIMITS.CIRCLE_MAX`. */
    count: number;
}
