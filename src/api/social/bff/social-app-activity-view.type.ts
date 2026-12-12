import type { CursorPage } from '../../../type/cursor-page.type.js';
import type { SocialActivityItem } from '../social-activity.type.js';
import type { SocialMemberListItem } from '../social-member.type.js';

import type { SocialAppViewPart } from './social-app-view-part.type.js';

/**
 * The Activity tab in one answer from `social-app-bff`: the first page of activity, which is the screen, and the
 * follow requests waiting above it. Marking activity read stays the app's own command, sent once it has been shown.
 */
export interface SocialAppActivityView {
    activity: CursorPage<SocialActivityItem>;
    followRequests: SocialAppViewPart<CursorPage<SocialMemberListItem>>;
}
