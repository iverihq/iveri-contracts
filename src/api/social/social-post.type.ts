import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { SocialCommentAudience } from './social-comment-audience.enum.js';
import type { SocialImage } from './social-image.type.js';
import type { SocialMemberCard } from './social-member.type.js';
import type { CreateSocialPollRequest, SocialPoll } from './social-poll.type.js';
import type { SocialVideo } from './social-video.type.js';

export interface SocialPost {
    id: UUID;
    author: SocialMemberCard;
    caption: Nullable<string>;
    images: SocialImage[];
    /** A post carries photographs or one video, never both. */
    video: Nullable<SocialVideo>;
    /** A post with a poll carries no photograph or video. */
    poll: Nullable<SocialPoll>;
    commentsDisabled: boolean;
    /** Who may comment here: the post's own choice, or else the author's for all their posts. */
    commentAudience: SocialCommentAudience;
    /** The post's own choice of who may comment, or null when it follows the author's setting. */
    postCommentAudience: Nullable<SocialCommentAudience>;
    /**
     * Whether this reader may comment here now: comments are on, and the reader is the author or in
     * the author's audience. Always false for a visitor with no account.
     */
    viewerCanComment: boolean;
    /**
     * When the author pinned it to the top of their profile, if they did. A profile shows at most
     * `SOCIAL_LIMITS.PINNED_POSTS_MAX`, the most recently pinned first.
     */
    pinnedAt: Nullable<IsoDateTime>;
    /**
     * When its author archived it. An archived post is its author's alone: gone from their profile,
     * the Yard and every list, kept with its likes and comments, and put back where it was on
     * unarchiving. Others never receive one, so for them this is always null.
     */
    archivedAt: Nullable<IsoDateTime>;
    likeCount: number;
    commentCount: number;
    viewerLiked: boolean;
    viewerSaved: boolean;
    /** The reader's own collection this post is saved in; null when it is not saved or in none. */
    viewerSavedCollectionId: Nullable<UUID>;
    isOwn: boolean;
    createdAt: IsoDateTime;
    editedAt: Nullable<IsoDateTime>;
}

/** A photograph or a video upload. A post names up to ten photographs or exactly one video. */
export interface CreateSocialPostMedia {
    id: UUID;
    altText?: Nullable<string>;
}

export interface CreateSocialPostRequest {
    caption?: Nullable<string>;
    media?: CreateSocialPostMedia[];
    /** Words may go with a poll; photographs and a video may not. */
    poll?: Nullable<CreateSocialPollRequest>;
    commentsDisabled?: boolean;
    /** Who may comment on this post; leave it out to follow your setting for all your posts. */
    commentAudience?: SocialCommentAudience;
}

/** A new description for one photograph or the video already on the post; null clears it. */
export interface UpdateSocialPostMedia {
    id: UUID;
    altText: Nullable<string>;
}

/**
 * A poll is fixed once posted, so an edit cannot reach it, and photographs and a video stay as they
 * are: only what they are described as may change.
 */
export interface UpdateSocialPostRequest {
    caption?: Nullable<string>;
    commentsDisabled?: boolean;
    /** Who may comment on this post; null puts it back to your setting for all your posts. */
    commentAudience?: Nullable<SocialCommentAudience>;
    /** Only the media named changes; each id must already be on this post. */
    media?: UpdateSocialPostMedia[];
}

export interface SocialComment {
    id: UUID;
    postId: UUID;
    parentId: Nullable<UUID>;
    author: SocialMemberCard;
    body: string;
    likeCount: number;
    replyCount: number;
    viewerLiked: boolean;
    isOwn: boolean;
    /** The commenter and the post's author may both delete it. */
    canDelete: boolean;
    /**
     * Its writer may still correct it: `SOCIAL_LIMITS.COMMENT_EDIT_MINUTES` have not passed since it was sent.
     * True for nobody else, the post's author included.
     */
    canEdit: boolean;
    /** The one comment its post's author pinned to the top of the thread. */
    isPinned: boolean;
    /**
     * Held back because it contains one of the post author's hidden words. Only that author is ever told:
     * everybody else either does not see the comment or, for its own writer, sees it as usual.
     */
    isHidden: boolean;
    createdAt: IsoDateTime;
    /** When its writer last changed its words, if they did. */
    editedAt: Nullable<IsoDateTime>;
}

export interface CreateSocialCommentRequest {
    body: string;
    parentId?: Nullable<UUID>;
}

export interface UpdateSocialCommentRequest {
    body: string;
}

export interface SocialTag {
    name: string;
    postCount: number;
}

export interface SocialSearchResults {
    members: SocialMemberCard[];
    tags: SocialTag[];
}
