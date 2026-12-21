import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** A label as a conversation carries it: enough to draw it without a second read. */
export interface ConversationLabelRef {
    id: UUID;
    name: string;
}

/**
 * A word the company sorts its conversations by: "Refund", "Wholesale", "Complaint".
 *
 * The company's own words, never translated, and one list for the whole inbox. A conversation carries any number of them
 * up to a limit, beside its status and team, which each say one thing.
 */
export interface ConversationLabel extends ConversationLabelRef {
    /** Conversations carrying it now, so whoever deletes it knows what it touches. */
    conversationCount: number;

    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

/** `GET /api/v1/labels`, by name. Not paged: a company has a bounded number (`label-limit-reached`). */
export interface ConversationLabels {
    items: ConversationLabel[];
}

/** `POST /api/v1/labels`. A name is unique in the company whatever its case, in every script. */
export interface CreateConversationLabelBody {
    name: string;
}

/** `PATCH /api/v1/labels/:labelId`. Every conversation carrying the label shows the new name. */
export interface UpdateConversationLabelBody {
    name: string;
}

/*
 * `DELETE /api/v1/labels/:labelId` takes the label off every conversation and answers 204; nothing else about them changes.
 *
 * `PUT` and `DELETE /api/v1/conversations/:conversationId/labels/:labelId` put one label on and take it off, and answer
 * the `Conversation`. One label at a time rather than the whole set, so two agents labelling at once both keep their
 * change; both are safe to repeat.
 */
