import type { Nullable } from '../../../type/nil.type.js';
import type { Paginated } from '../../../type/paginated.type.js';
import type { SocialCaseSummary, SocialModerationOverview } from '../social-moderation.type.js';

/**
 * The Ezo staff panel's first screen (social-tenant-admin-web), in one answer from `social-tenant-admin-bff`.
 *
 * `overview` is the screen and fails it whole. `queue` is the first open cases as `social-api` orders them, or null when
 * they could not be read: the figures still show, and the page offers to read the queue again. Every other screen of the
 * panel is one `social-api` answer, so it has no shape of its own.
 */
export interface SocialTenantAdminOverviewView {
    overview: SocialModerationOverview;
    queue: Nullable<Paginated<SocialCaseSummary>>;
}
