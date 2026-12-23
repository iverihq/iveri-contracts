/**
 * Why `social-api` refused something a member can do something about.
 *
 * Sent as `error.details.reason`. A site that shows Georgian to a Georgian reader cannot print the
 * API's English sentence at them, so each of these is a key the site translates. The English
 * `message` remains for a log line and for anything that does not know this list.
 */
export enum SocialRefusal {
    PROFILE_MISSING = 'profile-missing',
    PROFILE_EXISTS = 'profile-exists',
    HANDLE_TAKEN = 'handle-taken',
    HANDLE_RESERVED = 'handle-reserved',
    HANDLE_CHANGED_RECENTLY = 'handle-changed-recently',
    TOO_YOUNG = 'too-young',
    TERMS_OUTDATED = 'terms-outdated',
    SUSPENDED = 'suspended',
    BANNED = 'banned',
    DELETING = 'deleting',
    RATE_LIMITED = 'rate-limited',
    IMAGE_UNREADABLE = 'image-unreadable',
    IMAGE_TOO_LARGE = 'image-too-large',
    MEDIA_UNAVAILABLE = 'media-unavailable',
    /** Where photographs and videos are kept cannot be reached just now, so an upload did not go through. */
    STORAGE_UNAVAILABLE = 'storage-unavailable',
    VIDEO_UNREADABLE = 'video-unreadable',
    VIDEO_TOO_LARGE = 'video-too-large',
    VIDEO_TOO_LONG = 'video-too-long',
    /** A post carries photographs or one video, never both and never two videos. */
    POST_MEDIA_MIXED = 'post-media-mixed',
    POST_EMPTY = 'post-empty',
    /** A post with a poll carries words at most, never a photograph or a video. */
    POLL_WITH_MEDIA = 'poll-with-media',
    /** The poll has closed, so it takes no more votes. */
    POLL_CLOSED = 'poll-closed',
    /** A vote is final: this member already chose another answer. */
    POLL_ALREADY_VOTED = 'poll-already-voted',
    /** Nobody votes in their own poll. */
    POLL_OWN = 'poll-own',
    /** A post that shares another carries words only, never a photograph, a video or a poll. */
    SHARE_WITH_MEDIA = 'share-with-media',
    /** Sharing somebody's post needs a few words of one's own. */
    SHARE_NEEDS_WORDS = 'share-needs-words',
    /**
     * This post cannot be shared. Deliberately one reason for a private profile, a member who switched sharing
     * off and somebody under 18, so it says nothing about which.
     */
    SHARE_NOT_ALLOWED = 'share-not-allowed',
    COMMENTS_DISABLED = 'comments-disabled',
    /** The author lets only their followers, or only people they follow, comment, and this member is neither. */
    COMMENTS_LIMITED = 'comments-limited',
    /** The time its writer has to correct a comment is over. */
    COMMENT_EDIT_CLOSED = 'comment-edit-closed',
    /** Being told about somebody's posts needs following them first, accepted if they approve followers. */
    NOT_FOLLOWING = 'not-following',
    /** Only somebody who follows a member, accepted if they approve followers, can be in that member's circle. */
    NOT_A_FOLLOWER = 'not-a-follower',
    /** A member's circle is full; somebody has to leave it first. */
    CIRCLE_LIMIT = 'circle-limit',
    /** Only a post with photographs or a video can be covered. */
    COVER_NEEDS_MEDIA = 'cover-needs-media',
    /** Staff covered this post, so its author cannot take the cover off. */
    COVER_BY_STAFF = 'cover-by-staff',
    /** Only a post with photographs or a video can say who is in them. */
    PEOPLE_NEED_MEDIA = 'people-need-media',
    /**
     * Somebody named in a photograph is not among those who can be: only people who follow the author can, and on a
     * post for the author's circle only people in it.
     */
    PERSON_NOT_NAMEABLE = 'person-not-nameable',
    /** A profile already has as many pinned posts as it may; one has to be unpinned first. */
    PIN_LIMIT = 'pin-limit',
    /** A member already has as many saved collections as they may; one has to go first. */
    COLLECTION_LIMIT = 'collection-limit',
    /** This member already has a collection by that name, ignoring case. */
    COLLECTION_NAME_TAKEN = 'collection-name-taken',
    /** A member already has as many muted words as they may; one has to go first. */
    MUTED_WORD_LIMIT = 'muted-word-limit',
    /** A member already has as many posts waiting to be published as they may. */
    SCHEDULED_POST_LIMIT = 'scheduled-post-limit',
    /** A member already keeps as many unfinished posts as they may; one has to go first. */
    DRAFT_LIMIT = 'draft-limit',
    /** The time to publish at is too soon, already past, or too far away. */
    SCHEDULE_TIME_INVALID = 'schedule-time-invalid',
    CANNOT_FOLLOW_SELF = 'cannot-follow-self',
    CANNOT_MESSAGE = 'cannot-message',
    /** Messages are held by Baasi, which this deployment cannot reach or is not configured for. */
    MESSAGING_UNAVAILABLE = 'messaging-unavailable',
    ALREADY_REPORTED = 'already-reported',
    ALREADY_APPEALED = 'already-appealed',
    APPEAL_NOT_ALLOWED = 'appeal-not-allowed',
    EXPORT_TOO_SOON = 'export-too-soon',
    EMAIL_RESEND_TOO_SOON = 'email-resend-too-soon',
    CONFIRMATION_INVALID = 'confirmation-invalid',
    CASE_CLAIMED = 'case-claimed',
    CASE_RESOLVED = 'case-resolved',
    /** A case can end in a cover only for a post with photographs or a video, and never when it is about child safety. */
    COVER_NOT_POSSIBLE = 'cover-not-possible',
    APPEAL_OWN_DECISION = 'appeal-own-decision',
}
