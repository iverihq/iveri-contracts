import type { SocialUnreadCounts } from '../social-activity.type.js';

import type { SocialAppUnreadMessages } from './social-app-unread-messages.type.js';
import type { SocialAppViewPart } from './social-app-view-part.type.js';

/**
 * The tab bar's two badges in one answer from `social-app-bff`: Ezo's unread activity and follow requests, and
 * unread messages from Baasi. Each is a part on its own, so Baasi being down never takes the activity badge with it.
 */
export interface SocialAppBadgesView {
    activity: SocialAppViewPart<SocialUnreadCounts>;
    messages: SocialAppViewPart<SocialAppUnreadMessages>;
}
