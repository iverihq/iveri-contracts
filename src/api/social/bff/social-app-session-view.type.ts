import type { Principal } from '../../identity/auth.type.js';
import type { SocialMe } from '../social-member.type.js';

import type { SocialAppViewPart } from './social-app-view-part.type.js';

/**
 * Who social-app is signed in as, and their Ezo member, in one answer from `social-app-bff`.
 *
 * **The principal is the part the app cannot open without**: identity's refusal (a 401 the app refreshes on) or
 * outage is the whole answer. The member is a part: `profile-missing` sends the person to finish joining, and
 * social-api being down leaves the app asking for the member itself. A suspended, banned or leaving member is still
 * answered (social-api reads `/me` for them), so the app can say why.
 */
export interface SocialAppSessionView {
    principal: Principal;
    member: SocialAppViewPart<SocialMe>;
}
