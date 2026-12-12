import type { CursorPage } from '../../../type/cursor-page.type.js';
import type { SocialUnreadCounts } from '../social-activity.type.js';
import type { SocialMemberListItem } from '../social-member.type.js';
import type { SocialPost } from '../social-post.type.js';
import type { SocialStoryReel } from '../social-story.type.js';

import type { SocialWebViewPart } from './social-web-view-part.type.js';

/**
 * The Yard's first screen on the Ezo website, in one answer (`GET /screens/yard` on `social-web-bff`).
 *
 * `posts` is the first page of the Yard and the one part the screen cannot be drawn without; later pages come from
 * `GET /yard?after=`. The unread counts, today's photographs and the suggestions are parts: one of them being down
 * leaves the Yard as it is.
 */
export interface SocialWebYardView {
    posts: CursorPage<SocialPost>;
    unread: SocialWebViewPart<SocialUnreadCounts>;
    stories: SocialWebViewPart<SocialStoryReel[]>;
    suggestions: SocialWebViewPart<SocialMemberListItem[]>;
}
