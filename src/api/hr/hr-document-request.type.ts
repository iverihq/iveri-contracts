import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { HrDocumentAudience } from './hr-document-audience.enum.js';
import type { HrDocumentRequestStatus } from './hr-document-request-status.enum.js';

/** One file somebody added to a paper HR asked for. */
export interface HrDocumentRequestFile {
    id: UUID;
    originalName: string;
    contentType: string;
    sizeBytes: number;
    addedAt: IsoDateTime;
}

/** A paper HR asked somebody for, as that person sees it. */
export interface HrMyDocumentRequest {
    id: UUID;
    title: string;
    /** What exactly is needed, in HR's words. */
    note: Nullable<string>;
    /** The day HR would like it by. Nothing closes on it. */
    dueOn: Nullable<string>;
    /** That day has gone and the paper is still with the person. */
    isOverdue: boolean;
    status: HrDocumentRequestStatus;
    askedByName: string;
    createdAt: IsoDateTime;
    sentAt: Nullable<IsoDateTime>;
    /** When HR last accepted it, returned it or called it off. */
    answeredAt: Nullable<IsoDateTime>;
    /** What HR wrote then: always there when it was returned. */
    answerNote: Nullable<string>;
    /** Oldest first. Empty once it is settled: an accepted paper is among the person's documents. */
    files: HrDocumentRequestFile[];
    /** How many files one paper can have. */
    maxFiles: number;
}

/** The same paper as HR sees it. Its files are listed only once the person has sent them. */
export interface HrDocumentRequest extends Omit<HrMyDocumentRequest, 'maxFiles'> {
    employeeId: UUID;
    employeeName: string;
    category: string;
    answeredByName: Nullable<string>;
}

export interface HrDocumentRequestsPage {
    items: HrDocumentRequest[];
    total: number;
    limit: number;
    offset: number;
}

/** How many papers have been sent and wait for HR to look at them. */
export interface HrDocumentRequestsWaiting {
    waiting: number;
}

/** Asks each of these people for the same paper. */
export interface HrAskForDocumentRequest {
    employeeIds: UUID[];
    title: string;
    /** The document's category once it is on the record. */
    category: string;
    note?: Nullable<string>;
    dueOn?: Nullable<string>;
}

/** Puts what was sent on the person's record. What is left out stays as HR asked for it. */
export interface HrAcceptDocumentRequest {
    title?: string;
    category?: string;
    /** Whether the person sees it among their documents, which they do unless this says otherwise. */
    audience?: HrDocumentAudience;
    expiresOn?: Nullable<string>;
}

export interface HrReturnDocumentRequest {
    /** What to change, shown to the person. */
    note: string;
}

export interface HrCallOffDocumentRequest {
    note?: Nullable<string>;
}
