import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { AnswerTimesDays } from './answer-times.type.js';

/** The scores a customer may give, worst first. */
export const RATING_SCORES = [1, 2, 3, 4, 5] as const;

export type RatingScore = (typeof RATING_SCORES)[number];

/** A score up to this one brings the conversation back to somebody: it reopens and counts as unread. */
export const LOW_RATING_MAX_SCORE = 2;

/** How long after the question a bare score is still read as its answer. */
export const RATING_ANSWER_HOURS = 72;

/** The longest question an agent may send. */
export const RATING_QUESTION_MAX_LENGTH = 1_000;

/**
 * A question "how did we do, 1 to 5?" an agent sent, and what the customer answered.
 *
 * The answer is an ordinary message of the thread holding nothing but a score, written while the question was the
 * company's last message and within {@link RATING_ANSWER_HOURS}.
 */
export interface ConversationRating {
    id: UUID;

    /** The message that asked. */
    questionMessageId: UUID;

    /** Who asked, whom a client names from `GET /agents`. The rating counts as theirs. */
    askedByUserId: UUID;

    askedAt: IsoDateTime;

    /** Null until the customer gives one. A later score replaces it. */
    score: Nullable<RatingScore>;

    ratedAt: Nullable<IsoDateTime>;

    /** The question still waits for an answer, so another cannot be asked (`rating-already-asked`). */
    isAwaitingAnswer: boolean;
}

/**
 * `POST /api/v1/conversations/:id/rating-requests`. Sends the question as the caller's reply and answers the
 * `Conversation`. A closed or snoozed conversation stays as it is; any other becomes pending, as after a reply.
 */
export interface AskForRatingBody {
    /** What the customer reads. It should ask for a number from 1 to 5: nothing else is understood as an answer. */
    text: string;

    /** As `SendMessageBody.idempotencyKey`. */
    idempotencyKey?: Nullable<string>;
}

export interface RatingFigures {
    /** Questions that went out. */
    asked: number;
    answered: number;
    /** To one decimal. Null when nobody answered. */
    average: Nullable<number>;
    /** Every score, worst first, the ones nobody gave included. */
    scores: RatingScoreCount[];
}

export interface RatingScoreCount {
    score: RatingScore;
    count: number;
}

export interface RatingAsker extends RatingFigures {
    userId: UUID;
}

/** `GET /api/v1/ratings`. By the day the customer was asked. Names no customer. */
export interface Ratings {
    /** First and last day, `YYYY-MM-DD`, both included, in `timeZone`. The last is today. */
    from: string;
    to: string;
    /** The company's IANA time zone. */
    timeZone: string;
    totals: RatingFigures;
    /** Whoever asked the most first. */
    askers: RatingAsker[];
}

export interface GetRatingsQuery {
    days: AnswerTimesDays;
}
