import type { CursorPage } from '../../../type/cursor-page.type.js';
import type { Nullable } from '../../../type/nil.type.js';
import type { SocialMemberListItem } from '../social-member.type.js';
import type { SocialPost } from '../social-post.type.js';
import type { SocialStoryReel } from '../social-story.type.js';

import type { SocialAppBadgesView } from './social-app-badges-view.type.js';
import type { SocialAppViewPart } from './social-app-view-part.type.js';

/**
 * The Yard tab as it opens, in one answer from `social-app-bff`: the first page of the feed, today's doorways across
 * the top, the tab bar's badges, and suggestions of people to follow when the feed is empty.
 *
 * **The feed is the screen**: its refusal (a suspended member's 403) or outage is the whole answer. Everything else
 * is drawn or asked for again on its own, so Baasi or the activity count being down never blanks the feed. Later
 * pages are social-api's `GET /yard`, through the BFF's relay.
 */
export interface SocialAppYardView {
    feed: CursorPage<SocialPost>;
    today: SocialAppViewPart<SocialStoryReel[]>;
    badges: SocialAppBadgesView;
    /** Asked only when the feed's first page is empty, as the app shows them only then; null otherwise. */
    suggestions: Nullable<SocialAppViewPart<SocialMemberListItem[]>>;
}
