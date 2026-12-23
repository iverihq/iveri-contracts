/** Limits a form and the API have to agree on. */
export const SOCIAL_LIMITS = {
    HANDLE_MIN: 3,
    HANDLE_MAX: 30,
    DISPLAY_NAME_MAX: 60,
    BIO_MAX: 300,
    WEBSITE_MAX: 300,
    CAPTION_MAX: 2200,
    COMMENT_MAX: 1000,
    /** How long its writer may correct a comment after sending it. */
    COMMENT_EDIT_MINUTES: 15,
    STORY_CAPTION_MAX: 200,
    ALT_TEXT_MAX: 500,
    POST_IMAGES_MAX: 10,
    /** People a post may say are in its photographs or video. */
    POST_PEOPLE_MAX: 10,
    REPORT_DETAIL_MAX: 1000,
    APPEAL_STATEMENT_MAX: 2000,
    MODERATION_NOTE_MAX: 2000,
    IMAGE_BYTES_MAX: 15 * 1024 * 1024,
    VIDEO_BYTES_MAX: 100 * 1024 * 1024,
    /** A longer video is refused, never cut short. */
    VIDEO_SECONDS_MAX: 60,
    POLL_QUESTION_MAX: 140,
    POLL_OPTION_MAX: 80,
    POLL_OPTIONS_MIN: 2,
    POLL_OPTIONS_MAX: 4,
    POLL_HOURS_MIN: 1,
    /** Seven days. */
    POLL_HOURS_MAX: 168,
    POLL_HOURS_DEFAULT: 24,
    /** Posts pinned to the top of one profile. */
    PINNED_POSTS_MAX: 3,
    /** Words or phrases one member may hide from comments on their posts. */
    HIDDEN_WORDS_MAX: 50,
    HIDDEN_WORD_MAX: 40,
    /** Words or phrases one member may keep out of their Yard and Around. */
    MUTED_WORDS_MAX: 50,
    MUTED_WORD_MAX: 40,
    MUTED_WORD_DAYS_MAX: 365,
    /** People one member may keep in their circle. */
    CIRCLE_MAX: 150,
    /** Collections one member may sort their saved posts into. */
    SAVED_COLLECTIONS_MAX: 50,
    SAVED_COLLECTION_NAME_MAX: 40,
    /** The fewest characters a search of the words in posts looks for. */
    POST_SEARCH_MIN: 3,
    POST_SEARCH_MAX: 60,
    /** People, or tags, suggested at once while somebody writes `@` or `#`. */
    COMPOSE_SUGGESTIONS_MAX: 6,
    /** How many posts that arrived since the Yard was read are counted; past it a client says "20+". */
    YARD_NEW_POSTS_MAX: 20,
    /** The Yard left alone this long means the next reading of it is a new visit. */
    YARD_VISIT_GAP_MINUTES: 30,
    /** Posts one member may have waiting to be published, those that could not be included. */
    SCHEDULED_POSTS_MAX: 20,
    /** The soonest and the latest a post may be set to be published, from now. */
    SCHEDULE_MINUTES_MIN: 5,
    SCHEDULE_DAYS_MAX: 30,
    /** How long a post that could not be published is kept for its author to correct. */
    SCHEDULED_POST_KEPT_DAYS: 7,
    /** Unfinished posts one member may keep. */
    POST_DRAFTS_MAX: 20,
    /** How many days a quiet time may last. */
    QUIET_TIME_DAYS: [1, 3, 7],
    MINIMUM_AGE: 16,
} as const;

/** For how many days a word can be muted, as the clients offer it beside "until I remove it". */
export const SOCIAL_MUTED_WORD_DAYS = [1, 7, 30] as const;

/** The characters a handle may use, in the form they are stored. */
export const SOCIAL_HANDLE_PATTERN = /^[a-z0-9](?:[a-z0-9._]*[a-z0-9])?$/;

/** The version of the terms a new member accepts. A placeholder until the real terms exist. */
export const SOCIAL_TERMS_VERSION = '2026-11-draft';

/**
 * What a file picker offers for a video. Only a hint for the picker: the API decides by decoding,
 * never by the type a browser or phone reports.
 */
export const SOCIAL_VIDEO_MIME_TYPES = ['video/mp4', 'video/quicktime', 'video/webm', 'video/x-matroska'] as const;
