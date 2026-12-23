import type { IsoDateTime } from '../../type/iso-date-time.type.js';

/** How long a quiet time may be chosen for. */
export type SocialQuietTimeDays = 1 | 3 | 7;

/**
 * A time in which only people a member knows can comment on their posts, share them or write to them first, and what
 * anybody else does is not told. Known is somebody they follow, or whose follow was accepted before `startedAt`.
 */
export interface SocialQuietTime {
    startedAt: IsoDateTime;
    endsAt: IsoDateTime;
}

/** Starting one, or moving the end of the one that runs: `days` from now either way. */
export interface StartSocialQuietTimeRequest {
    days: SocialQuietTimeDays;
}
