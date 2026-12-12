import type { CursorPage } from '../../../type/cursor-page.type.js';
import type { SocialPost, SocialTag } from '../social-post.type.js';

import type { SocialAppViewPart } from './social-app-view-part.type.js';

/** A tag's screen in one answer from `social-app-bff`: the tag, which is the screen, and its first posts. */
export interface SocialAppTagView {
    tag: SocialTag;
    posts: SocialAppViewPart<CursorPage<SocialPost>>;
}
