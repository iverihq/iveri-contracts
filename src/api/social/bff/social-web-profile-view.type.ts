import type { CursorPage } from '../../../type/cursor-page.type.js';
import type { Nullable } from '../../../type/nil.type.js';
import type { SocialProfile } from '../social-member.type.js';
import type { SocialPost } from '../social-post.type.js';

import type { SocialWebViewPart } from './social-web-view-part.type.js';

/**
 * A member's profile on the Ezo website, in one answer (`GET /screens/members/:handle` on `social-web-bff`), for a
 * signed-in reader and a visitor alike (a visitor's is read from `social-api`'s public routes).
 *
 * `profile` is the part the page cannot be drawn without. The pinned posts and the first page of the rest are parts,
 * and both are `null` when the profile says its posts are out of the reader's reach (`canViewContent: false`), since
 * nothing was asked.
 */
export interface SocialWebProfileView {
    profile: SocialProfile;
    pinned: Nullable<SocialWebViewPart<SocialPost[]>>;
    posts: Nullable<SocialWebViewPart<CursorPage<SocialPost>>>;
}
