import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { SocialCommentAudience } from './social-comment-audience.enum.js';
import type { SocialImage } from './social-image.type.js';
import type { SocialMemberCard } from './social-member.type.js';
import type { CreateSocialPollRequest } from './social-poll.type.js';
import type { SocialPostAudience } from './social-post-audience.enum.js';
import type { CreateSocialPostMedia } from './social-post.type.js';
import type { SocialScheduledPostProblem } from './social-scheduled-post-problem.enum.js';
import type { SocialScheduledPostStatus } from './social-scheduled-post-status.enum.js';

/** The poll a waiting post will carry. It opens when the post is published. */
export interface SocialScheduledPoll {
    question: string;
    options: string[];
    durationHours: number;
}

/**
 * A post written now to be published later. Its author's alone: no route shows one to anybody else, staff
 * included, and nobody it names is told before it is published.
 */
export interface SocialScheduledPost {
    id: UUID;
    caption: Nullable<string>;
    /** The photographs still there, in order. */
    images: SocialImage[];
    poll: Nullable<SocialScheduledPoll>;
    commentsDisabled: boolean;
    /** The post's own choice of who may comment, or null when it will follow the author's setting. */
    commentAudience: Nullable<SocialCommentAudience>;
    audience: SocialPostAudience;
    /** Its photographs will be covered. */
    isCovered: boolean;
    /** Who will be named in its photographs. Nobody is asked before it is a post, and one who no longer can be is left out. */
    people: SocialMemberCard[];
    publishAt: IsoDateTime;
    status: SocialScheduledPostStatus;
    /** Null while it waits. */
    problem: Nullable<SocialScheduledPostProblem>;
    /** When one that was not published is removed with its photographs unless it is given a new time; null while it waits. */
    removedAt: Nullable<IsoDateTime>;
    createdAt: IsoDateTime;
}

/**
 * Writing a post to be published later, and, with the same body, replacing one that has not been published.
 *
 * `publishAt` is between `SOCIAL_LIMITS.SCHEDULE_MINUTES_MIN` and `SCHEDULE_DAYS_MAX` from now. It carries words,
 * photographs or a poll as a post does; a video and somebody else's post are only ever posted at once.
 */
export interface ScheduleSocialPostRequest {
    publishAt: IsoDateTime;
    caption?: Nullable<string>;
    /** Every photograph it will show, in order. When replacing, one left out is removed from it. */
    media?: CreateSocialPostMedia[];
    poll?: Nullable<CreateSocialPollRequest>;
    commentsDisabled?: boolean;
    commentAudience?: Nullable<SocialCommentAudience>;
    /** Everyone when left out, also when replacing. */
    audience?: SocialPostAudience;
    /** Covers its photographs. Not covered when left out, also when replacing. */
    isCovered?: boolean;
    /** Who is in its photographs. Nobody when left out, also when replacing. */
    peopleIds?: UUID[];
}
