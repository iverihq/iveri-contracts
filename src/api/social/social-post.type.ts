import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { SocialCommentAudience } from './social-comment-audience.enum.js';
import type { SocialCoverSource } from './social-cover-source.enum.js';
import type { SocialImage } from './social-image.type.js';
import type { SocialMemberCard } from './social-member.type.js';
import type { SocialNamingState } from './social-naming-state.enum.js';
import type { CreateSocialPollRequest, SocialPoll } from './social-poll.type.js';
import type { SocialPostAudience } from './social-post-audience.enum.js';
import type { SocialPostPerson } from './social-post-person.type.js';
import type { SocialStaffHiding } from './social-staff-hiding.type.js';
import type { SocialVideo } from './social-video.type.js';

export interface SocialPost {
    id: UUID;
    author: SocialMemberCard;
    /** Who it is for. A reader who receives one for a circle is in it, or wrote it. */
    audience: SocialPostAudience;
    caption: Nullable<string>;
    images: SocialImage[];
    /**
     * Its photographs or video are to be shown blurred until the reader asks to see them, and who decided so; null
     * when they are not. Staff's cover is the one named when both put one on.
     */
    cover: Nullable<SocialCoverSource>;
    /** A post carries photographs or one video, never both. */
    video: Nullable<SocialVideo>;
    /**
     * Who is in its photographs or video, in the order they were named, and only those whose name this reader may
     * read there. A private account's name is among them once its owner agreed.
     */
    people: SocialPostPerson[];
    /** Whether the author says this reader is in it, and what they answered; null when the author does not. */
    viewerNaming: Nullable<SocialNamingState>;
    /** A post with a poll carries no photograph or video. */
    poll: Nullable<SocialPoll>;
    /** The author wrote these words about somebody's post (or an older one of their own), which it carries. */
    isShare: boolean;
    /**
     * The post it carries, as this reader may see it now. Null on a share when it is gone, is not theirs to see
     * or is no longer allowed to be shared, without saying which.
     */
    sharedPost: Nullable<SocialSharedPost>;
    /** Whether this reader may share it. On a share, what they would share is the post it carries. */
    viewerCanShare: boolean;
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
    /** Staff hid it. Only its author ever receives one like this; for everybody else it does not exist. */
    hiddenByStaff: Nullable<SocialStaffHiding>;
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

/** A post inside the post that shares it: enough to read, with the rest one press away. */
export interface SocialSharedPost {
    id: UUID;
    author: SocialMemberCard;
    caption: Nullable<string>;
    images: SocialImage[];
    video: Nullable<SocialVideo>;
    /** As on the post itself. */
    cover: Nullable<SocialCoverSource>;
    /** Its poll's question. Answering is done on the post itself. */
    pollQuestion: Nullable<string>;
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
    /**
     * The post to share. It needs words of one's own and takes no photograph, video or poll. Naming a post that is
     * itself a share shares the post that one carries. Never changes once posted.
     */
    sharedPostId?: Nullable<UUID>;
    commentsDisabled?: boolean;
    /** Who may comment on this post; leave it out to follow your setting for all your posts. */
    commentAudience?: SocialCommentAudience;
    /** Everyone when left out. */
    audience?: SocialPostAudience;
    /** Covers its photographs or video. Refused on a post with neither. */
    isCovered?: boolean;
    /**
     * Who is in its photographs or video, at most `SOCIAL_LIMITS.POST_PEOPLE_MAX`. Each follows the author, and is
     * asked: nobody else reads a name before its owner agrees. Refused on a post with neither.
     */
    peopleIds?: UUID[];
}

/** A new description for one photograph or the video already on the post; null clears it. */
export interface UpdateSocialPostMedia {
    id: UUID;
    altText: Nullable<string>;
}

/**
 * A poll is fixed once posted, so an edit cannot reach it, and photographs and a video stay as they
 * are: only what they are described as may change. Who the post is for never changes either.
 */
export interface UpdateSocialPostRequest {
    caption?: Nullable<string>;
    commentsDisabled?: boolean;
    /** Who may comment on this post; null puts it back to your setting for all your posts. */
    commentAudience?: Nullable<SocialCommentAudience>;
    /** Only the media named changes; each id must already be on this post. */
    media?: UpdateSocialPostMedia[];
    /** Puts the author's cover on or takes it off. One that staff put on cannot be taken off. */
    isCovered?: boolean;
    /**
     * Everybody the author says is in it, replacing who was. Whoever stays keeps their answer, and somebody who said
     * no is not asked again. Does not mark the post edited.
     */
    peopleIds?: UUID[];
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
     * Held back: it contains one of the post author's hidden words, the author holds what its writer comments, or
     * the author hid it by hand. Only that author is ever told:
     * everybody else either does not see the comment or, for its own writer, sees it as usual.
     */
    isHidden: boolean;
    /** Staff hid it. Only its writer ever receives one like this, the post's author not included. */
    hiddenByStaff: Nullable<SocialStaffHiding>;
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
