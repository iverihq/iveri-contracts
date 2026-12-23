import type { SocialNoticeAudience } from './social-notice-audience.enum.js';

/**
 * What a member is told about, sort by sort. It counts from the moment it is chosen: nothing already told goes, and
 * what was not told is not told later.
 *
 * Not here, because it is always told: a request to follow, an accepted one, a decision by staff, the member's own
 * poll closing or post not going up, and the posts of people they asked to be told about.
 */
export interface SocialNoticeChoices {
    /** Somebody liked a post or a comment of theirs. */
    likes: SocialNoticeAudience;
    /** Somebody commented on a post of theirs or answered a comment. */
    comments: SocialNoticeAudience;
    /** Somebody named them, in words or as somebody in a photograph. */
    mentions: SocialNoticeAudience;
    /** Somebody shared a post of theirs. */
    shares: SocialNoticeAudience;
    /** Somebody began to follow them. */
    follows: SocialNoticeAudience;
}
