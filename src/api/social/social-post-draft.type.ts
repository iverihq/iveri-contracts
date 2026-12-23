import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { SocialCommentAudience } from './social-comment-audience.enum.js';
import type { SocialImage } from './social-image.type.js';
import type { SocialMemberCard } from './social-member.type.js';
import type { SocialPostAudience } from './social-post-audience.enum.js';
import type { CreateSocialPostMedia } from './social-post.type.js';

/** A poll as far as it was written: the question or an answer may be empty, and there may be fewer than two answers. */
export interface SocialDraftPoll {
    question: string;
    options: string[];
    durationHours: number;
}

/** A post its author has not finished. Theirs alone: no route shows one to anybody else, staff included. */
export interface SocialPostDraft {
    id: UUID;
    caption: Nullable<string>;
    /** The photographs still there, in order. */
    images: SocialImage[];
    poll: Nullable<SocialDraftPoll>;
    commentsDisabled: boolean;
    /** The post's own choice of who may comment, or null when it will follow the author's setting. */
    commentAudience: Nullable<SocialCommentAudience>;
    audience: SocialPostAudience;
    isCovered: boolean;
    /** Who will be named in its photographs. Nobody is asked before it is a post, and one who no longer can be is left out. */
    people: SocialMemberCard[];
    createdAt: IsoDateTime;
    /** When it was last kept. */
    updatedAt: IsoDateTime;
}

/**
 * Keeping an unfinished post and, with the same body, putting it in the place of one already kept.
 *
 * It needs some words, a photograph or something written in a poll. A video and somebody else's post are not kept.
 */
export interface SaveSocialPostDraftRequest {
    caption?: Nullable<string>;
    /** Every photograph it has, in order. When replacing, one left out is removed from it. */
    media?: CreateSocialPostMedia[];
    poll?: Nullable<SocialDraftPoll>;
    commentsDisabled?: boolean;
    commentAudience?: Nullable<SocialCommentAudience>;
    /** Everyone when left out, also when replacing. */
    audience?: SocialPostAudience;
    /** Remembered with or without photographs, since they may still be added. */
    isCovered?: boolean;
    /** Nobody when left out, also when replacing. */
    peopleIds?: UUID[];
}

/** Gives a finished one a time, after which it waits with the scheduled posts and is no longer a draft. */
export interface ScheduleSocialPostDraftRequest {
    publishAt: IsoDateTime;
}
