import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { RatingScore } from './conversation-rating.type.js';
import type { ConversationStatus } from './conversation-status.enum.js';

/**
 * The kinds of line `unibox-api` writes into a thread itself, rather than an agent or a contact.
 *
 * An inbox read in Georgian cannot show a sentence the API composed in English, so the API says **what happened** and
 * the client words it. The English `text` is still written beside it, for an export, a log and any client that does not
 * know this list.
 */
export enum UniboxNoteKind {
    /** An agent moved the conversation to another status. Carries `status`. */
    STATUS_CHANGED = 'status-changed',
    /** The conversation was handed to a person. Carries `toUserId`. */
    HANDED_OVER = 'handed-over',
    /** A snooze ran out and the conversation came back to the inbox as open. */
    SNOOZE_ENDED = 'snooze-ended',
    /**
     * The AI agent was asked to answer a customer message and did not, so a person has to. Carries `reason`. Written
     * once per stretch: not again for the same reason until a reply goes out.
     */
    AI_NOT_ANSWERED = 'ai-not-answered',
    /**
     * The AI agent passed the conversation to the company's people: the customer asked for a person, or the question
     * needs one. Carries `reason`. From here on the AI agent does not answer in this conversation, exactly as after a
     * person's hand-over, but nobody in particular has it yet.
     */
    AI_HANDED_OVER = 'ai-handed-over',
    /** The customer answered a question for a rating. Carries `score`. Sits right after the message that gave it. */
    RATED = 'rated',
}

/** Why the AI agent left a customer message for a person. */
export enum UniboxAiNotAnsweredReason {
    /** The company's daily allowance of AI tokens is used up (UTC day); it answers again tomorrow. */
    ALLOWANCE_USED = 'allowance-used',
    /** The model declined, or ran out of its budget for one answer, before writing one. */
    NO_ANSWER = 'no-answer',
    /** The AI agent could not be reached, timed out or failed, or the message waited too long to be answered. */
    UNAVAILABLE = 'unavailable',
}

/** Why the AI agent passed a conversation to the company's people. */
export enum UniboxAiHandOverReason {
    /** The customer asked to speak to a person. */
    CUSTOMER_ASKED = 'customer-asked',
    /** The question needs a person: a complaint, a refund, or something the AI agent has no way to answer. */
    NEEDS_PERSON = 'needs-person',
}

export interface UniboxStatusChangedNote {
    kind: UniboxNoteKind.STATUS_CHANGED;

    /** The status the conversation moved to. */
    status: ConversationStatus;

    /** Until when, for a move to `snoozed`. Absent on notes written before this was kept. */
    snoozedUntil?: IsoDateTime;
}

export interface UniboxHandedOverNote {
    kind: UniboxNoteKind.HANDED_OVER;

    /** The identity user the conversation was handed to. A client names them; it never prints the id. */
    toUserId: UUID;
}

export interface UniboxSnoozeEndedNote {
    kind: UniboxNoteKind.SNOOZE_ENDED;
}

export interface UniboxAiNotAnsweredNote {
    kind: UniboxNoteKind.AI_NOT_ANSWERED;

    reason: UniboxAiNotAnsweredReason;
}

export interface UniboxAiHandedOverNote {
    kind: UniboxNoteKind.AI_HANDED_OVER;

    reason: UniboxAiHandOverReason;
}

export interface UniboxRatedNote {
    kind: UniboxNoteKind.RATED;

    score: RatingScore;
}

/**
 * What a system line in a thread says, as data.
 *
 * **A client that meets a `kind` it does not know shows the message's `text`**, so a new kind can ship in the API
 * before every client has a sentence for it.
 */
export type UniboxSystemNote =
    | UniboxStatusChangedNote
    | UniboxHandedOverNote
    | UniboxSnoozeEndedNote
    | UniboxAiNotAnsweredNote
    | UniboxAiHandedOverNote
    | UniboxRatedNote;
