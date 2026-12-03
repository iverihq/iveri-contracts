import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/**
 * One answer a poll offers.
 *
 * `voteCount` and `percent` are null while the viewer may not see results yet: before they have voted,
 * while the poll is open, unless it is their own. `percent` is a whole number and the options of one poll
 * add up to 100 (or all read 0 when nobody voted), so every client shows the same figures.
 */
export interface SocialPollOption {
    id: UUID;
    text: string;
    voteCount: Nullable<number>;
    percent: Nullable<number>;
}

/**
 * A question with two to four answers, attached to a post.
 *
 * A vote is anonymous to everybody, the author included, and final once cast. Nobody is ever told who
 * voted for what; the author sees only the totals.
 */
export interface SocialPoll {
    id: UUID;
    question: string;
    options: SocialPollOption[];
    closesAt: IsoDateTime;
    isClosed: boolean;
    /** Null while results are hidden from this viewer, as on the options. */
    totalVotes: Nullable<number>;
    /** The option this viewer chose, or null. Only ever their own. */
    viewerOptionId: Nullable<UUID>;
    /** The poll is open, not the viewer's own, and they have not voted yet. */
    canVote: boolean;
    resultsVisible: boolean;
}

/** A poll as it is posted. It cannot be changed afterwards. */
export interface CreateSocialPollRequest {
    question: string;
    /** Two to four answers, each different from the others. */
    options: string[];
    /** How long it stays open, in whole hours. A day when left out. */
    durationHours?: number;
}

export interface VoteSocialPollRequest {
    optionId: UUID;
}
