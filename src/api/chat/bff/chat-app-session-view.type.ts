import type { Nullable } from '../../../type/nil.type.js';
import type { Principal } from '../../identity/auth.type.js';
import type { ChatProfile } from '../chat-person.type.js';

/**
 * Who the Baasi phone app is signed in as, and their Baasi profile, in one answer from `chat-app-bff`.
 *
 * The app reads this when it opens with a stored session: identity says who the token belongs to, `chat-api` whether
 * they have chosen a handle yet. **The principal is the part the app cannot open without**; the profile is not. When
 * `chat-api` cannot be reached, `profile` is null and `isProfileUnavailable` is true, and the app asks `chat-api` for
 * the profile again on its own rather than treating the person as signed out.
 */
export interface ChatAppSessionView {
    principal: Principal;
    /** Null only when `isProfileUnavailable`: a person with no handle yet still has a profile (`hasProfile: false`). */
    profile: Nullable<ChatProfile>;
    isProfileUnavailable: boolean;
}
