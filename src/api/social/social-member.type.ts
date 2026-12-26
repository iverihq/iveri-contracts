import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { SocialCommentAudience } from './social-comment-audience.enum.js';
import type { SocialFollowState } from './social-follow-state.enum.js';
import type { SocialMemberStatus } from './social-member-status.enum.js';
import type { SocialNoticeChoices } from './social-notice-choices.type.js';

/** The smallest face of a person: what appears beside a post, a comment or a message. */
export interface SocialMemberCard {
    id: UUID;
    handle: string;
    displayName: string;
    avatarUrl: Nullable<string>;
    isPrivate: boolean;
}

export interface SocialRelationship {
    /** Whether the viewer follows this member. */
    following: SocialFollowState;
    /** Whether this member follows the viewer. */
    followedBy: SocialFollowState;
    isMuted: boolean;
    /**
     * What this member writes under the viewer's posts waits for the viewer. Nobody else is ever told, this member
     * included.
     */
    holdsComments: boolean;
    /** The viewer asked to be told in Activity when this member posts. Only ever true while following. */
    notifiesOnPosts: boolean;
    isBlocked: boolean;
    /** The viewer has this member in their circle. Only ever true while this member follows the viewer. */
    isInCircle: boolean;
}

export interface SocialProfile extends SocialMemberCard {
    bio: Nullable<string>;
    websiteUrl: Nullable<string>;
    followerCount: number;
    followingCount: number;
    postCount: number;
    joinedAt: IsoDateTime;
    isSelf: boolean;
    /** Absent for your own profile and for a visitor with no account. */
    relationship: Nullable<SocialRelationship>;
    /** False for a private account the viewer does not follow, whose posts stay out of reach. */
    canViewContent: boolean;
    hasStory: boolean;
}

/** A member reading about themselves. */
export interface SocialMe extends SocialProfile {
    status: SocialMemberStatus;
    suspendedUntil: Nullable<IsoDateTime>;
    /** The day this member turns 18. Absent for an adult. */
    minorUntil: Nullable<string>;
    isEmailConfirmed: boolean;
    deletionScheduledFor: Nullable<IsoDateTime>;
    acceptedTermsVersion: string;
    unreadActivityCount: number;
    /** Until when only people they know can reach them; null when they asked for no quiet time. */
    quietUntil: Nullable<IsoDateTime>;
}

export interface CreateSocialProfileRequest {
    handle: string;
    displayName: string;
    /** `YYYY-MM-DD`. Checked and not stored. */
    birthDate: string;
    acceptedTermsVersion: string;
}

export interface UpdateSocialProfileRequest {
    handle?: string;
    displayName?: string;
    bio?: Nullable<string>;
    websiteUrl?: Nullable<string>;
    isPrivate?: boolean;
}

export interface SocialHandleAvailability {
    handle: string;
    isAvailable: boolean;
}

/** One line of a followers list, a following list or a follow-request list. */
export interface SocialMemberListItem {
    member: SocialMemberCard;
    relationship: Nullable<SocialRelationship>;
    since: IsoDateTime;
}

export interface SocialPreferences {
    emailOnFollow: boolean;
    emailOnMention: boolean;
    emailOnComment: boolean;
    /** Whether somebody you do not follow can start a conversation at all. */
    allowMessageRequests: boolean;
    /** Who may comment on this member's posts. */
    commentAudience: SocialCommentAudience;
    /**
     * Whether others may share this member's posts in posts of their own. Turning it off also takes the posts out
     * of the shares already made. A private profile's posts are never shared, whatever this says.
     */
    allowShares: boolean;
    /**
     * Words or phrases that hold back somebody else's comment on this member's posts, matched without
     * regard to case anywhere in the comment, so a stem also catches its endings.
     */
    hiddenWords: string[];
    /** Whose acts they are told about, by sort. */
    notices: SocialNoticeChoices;
    /**
     * Whether this member's own photographs of the day are kept for them alone once the day is over. Off until they
     * turn it on, and it reaches only photographs put up from then on.
     */
    keepsDayPhotos: boolean;
}

/** Only what is given changes, one sort of notice at a time as well. */
export interface UpdateSocialPreferencesRequest extends Partial<Omit<SocialPreferences, 'notices'>> {
    notices?: Partial<SocialNoticeChoices>;
}
