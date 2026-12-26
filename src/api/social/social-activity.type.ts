import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { SocialActivityKind } from './social-activity-kind.enum.js';
import type { SocialMemberCard, SocialRelationship } from './social-member.type.js';
import type { SocialModerationReason } from './social-moderation-reason.enum.js';
import type { SocialPollOutcome } from './social-poll-outcome.enum.js';
import type { SocialReportTarget } from './social-report-target.enum.js';

/**
 * How the author's poll ended, read when the line is, so it agrees with the post. Names no voter and
 * carries no count beyond what the author already sees on their own poll.
 */
export interface SocialActivityPollResult {
    outcome: SocialPollOutcome;
    /** The answer with the most votes; null on a tie or when nobody voted. */
    leadingAnswer: Nullable<string>;
}

/** What a moderation notice is about, when staff hid something the reader wrote or put up. */
export interface SocialActivityHiding {
    targetType: SocialReportTarget;
    /** Null on a line older than this, which says only that staff hid it. */
    reason: Nullable<SocialModerationReason>;
    /** Staff have put it back since. */
    isShownAgain: boolean;
}

/** One line of activity, which can stand for many people doing the same thing. */
export interface SocialActivityItem {
    id: UUID;
    kind: SocialActivityKind;
    /** The most recent few, for drawing faces and names. */
    actors: SocialMemberCard[];
    actorCount: number;
    postId: Nullable<UUID>;
    postThumbnailUrl: Nullable<string>;
    commentId: Nullable<UUID>;
    excerpt: Nullable<string>;
    /** For a moderation notice, the decision it announces. */
    noticeId: Nullable<UUID>;
    /** For a moderation notice about something staff hid; null on every other line, one about an account included. */
    hiding: Nullable<SocialActivityHiding>;
    /** For a closed poll, how it ended; null on every other kind. */
    pollResult: Nullable<SocialActivityPollResult>;
    /**
     * For a line about **one** person who followed the reader or asked to: how the reader stands with them, so that
     * following back needs no visit to their profile. Null on every other line, one about several people included.
     */
    relationship: Nullable<SocialRelationship>;
    latestAt: IsoDateTime;
    isRead: boolean;
}

export interface SocialUnreadCounts {
    activity: number;
    followRequests: number;
}
