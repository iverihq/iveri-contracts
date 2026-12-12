import type { CursorPage } from '../../../type/cursor-page.type.js';
import type { SocialComment, SocialPost } from '../social-post.type.js';

import type { SocialAppViewPart } from './social-app-view-part.type.js';

/** One post's screen in one answer from `social-app-bff`: the post, which is the screen, and its first comments. */
export interface SocialAppPostView {
    post: SocialPost;
    comments: SocialAppViewPart<CursorPage<SocialComment>>;
}
