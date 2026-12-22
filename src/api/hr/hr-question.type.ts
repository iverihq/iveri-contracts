import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { HrQuestionStatus } from './hr-question-status.enum.js';
import type { HrQuestionTopic } from './hr-question-topic.enum.js';

/** A private question from one person to HR. Their manager never sees it. */
export interface HrQuestion {
    id: UUID;
    employeeId: UUID;
    employeeName: string;
    departmentName: Nullable<string>;
    topic: HrQuestionTopic;
    subject: string;
    status: HrQuestionStatus;
    createdAt: IsoDateTime;
    lastMessageAt: IsoDateTime;
}

export interface HrQuestionMessage {
    id: UUID;
    text: string;
    /** Written by HR rather than by the person who asked. */
    isFromHr: boolean;
    authorName: string;
    createdAt: IsoDateTime;
}

export interface HrQuestionDetails extends HrQuestion {
    /** Oldest first, the question itself included. */
    messages: HrQuestionMessage[];
}

export interface HrQuestionsPage {
    items: HrQuestion[];
    total: number;
    limit: number;
    offset: number;
}

/** How many questions wait for HR. */
export interface HrQuestionsWaiting {
    waiting: number;
}

export interface HrAskQuestionRequest {
    topic: HrQuestionTopic;
    subject: string;
    text: string;
}

export interface HrWriteQuestionMessageRequest {
    text: string;
}

export interface HrCloseQuestionRequest {
    /** The last message the reader saw, so a question is not closed over one that has just arrived. */
    lastMessageId: UUID;
}
