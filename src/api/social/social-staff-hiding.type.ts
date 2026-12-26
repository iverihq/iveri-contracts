import type { Nullable } from '../../type/nil.type.js';

import type { SocialModerationReason } from './social-moderation-reason.enum.js';

/**
 * Staff took this down, and only its author still reads it, with this beside it. It never says who decided, what they
 * noted, or that anybody reported anything.
 */
export interface SocialStaffHiding {
    /** Null when it was hidden before reasons were kept with the thing: then a client says only that staff hid it. */
    reason: Nullable<SocialModerationReason>;
    /** It had photographs or a video, and they are not handed out again, to its author either. */
    isMediaWithheld: boolean;
}
