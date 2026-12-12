import type { Nullable } from '../../../type/nil.type.js';

import type { SocialAppViewGap } from './social-app-view-gap.enum.js';

/**
 * A part of a social-app screen view that the screen can be drawn without. Exactly one of `data` and `gap` is null:
 * the part as its service answered it, or why it is missing.
 *
 * `social-app-bff` answers the rest of the screen when one part fails; only the part the screen cannot be drawn
 * without fails the whole view, and a 401 anywhere fails it too so the app refreshes its token.
 */
export interface SocialAppViewPart<T> {
    data: Nullable<T>;
    gap: Nullable<SocialAppViewGap>;
}
