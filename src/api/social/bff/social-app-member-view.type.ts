import type { CursorPage } from '../../../type/cursor-page.type.js';
import type { Nullable } from '../../../type/nil.type.js';
import type { SocialProfile } from '../social-member.type.js';
import type { SocialPost } from '../social-post.type.js';

import type { SocialAppViewPart } from './social-app-view-part.type.js';

/**
 * A member's profile screen in one answer from `social-app-bff`: the profile, their pinned posts and the first page
 * of the rest.
 *
 * **The profile is the screen**: social-api's 404 (absent, or a block either way) is the whole answer. The posts are
 * asked only when the profile says the viewer may see them (`canViewContent`), and are null otherwise.
 */
export interface SocialAppMemberView {
    profile: SocialProfile;
    pinned: Nullable<SocialAppViewPart<SocialPost[]>>;
    posts: Nullable<SocialAppViewPart<CursorPage<SocialPost>>>;
}
