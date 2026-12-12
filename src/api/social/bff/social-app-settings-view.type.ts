import type { SocialPreferences } from '../social-member.type.js';
import type { SocialNotice } from '../social-moderation.type.js';

import type { SocialAppViewPart } from './social-app-view-part.type.js';

/**
 * The settings screen's reads in one answer from `social-app-bff`: the member's preferences, which the privacy and
 * comment controls are drawn from, and the moderation notices listed under them.
 */
export interface SocialAppSettingsView {
    preferences: SocialPreferences;
    notices: SocialAppViewPart<SocialNotice[]>;
}
