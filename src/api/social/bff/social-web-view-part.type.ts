import type { Nullable } from '../../../type/nil.type.js';

import type { SocialWebViewGap } from './social-web-view-gap.enum.js';

/**
 * A part of an Ezo website screen view the screen can be drawn without. Exactly one of `data` and `gap` is null: the
 * part as `social-api` answered it, or why it is missing.
 *
 * `social-web-bff` answers the rest of the screen when one part fails; only the part the screen cannot be drawn without
 * (the Yard's posts, the profile itself) fails the whole view.
 */
export interface SocialWebViewPart<T> {
    data: Nullable<T>;
    gap: Nullable<SocialWebViewGap>;
}
