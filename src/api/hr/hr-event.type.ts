import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { HrEventAudience } from './hr-event-audience.enum.js';
import type { HrEventReply } from './hr-event-reply.enum.js';
import type { HrEventStatus } from './hr-event-status.enum.js';

/** What an event is, where and when, the same for everybody who reads it. */
export interface HrEventSummary {
    id: UUID;
    title: string;
    description: Nullable<string>;
    place: string;
    /** An https address to join or read more at. */
    linkUrl: Nullable<string>;
    /** On the company's clock, as the minutes are. */
    date: string;
    /** Minutes after midnight, 0 to 1439. */
    startMinute: number;
    /** Up to three days, so it may end on a later date. */
    durationMinutes: number;
    /** How many places there are, or null for no limit. */
    capacity: Nullable<number>;
    /** The last day somebody new can say they are coming, or null for until it begins. */
    replyBy: Nullable<string>;
    status: HrEventStatus;
    /** Why it was called off. */
    calledOffNote: Nullable<string>;
    /** Whether it has begun, on the company's clock. */
    hasBegun: boolean;
    goingCount: number;
}

/** An event the reader is invited to. */
export interface HrMyEvent extends HrEventSummary {
    /** Null until they answer. */
    myReply: Nullable<HrEventReply>;
    /** Their turn in the line, from one, while they wait. */
    waitingPosition: Nullable<number>;
    /** Whether they can still say they are coming. */
    canSayYes: boolean;
}

export interface HrEventPerson {
    employeeId: UUID;
    employeeName: string;
    departmentName: Nullable<string>;
}

export interface HrMyEventDetails extends HrMyEvent {
    going: HrEventPerson[];
}

/** An event as HR sees it. */
export interface HrEvent extends HrEventSummary {
    audience: HrEventAudience;
    audienceId: Nullable<UUID>;
    /** The department, team or office it is for; null for everybody. */
    audienceName: Nullable<string>;
    waitingCount: number;
    notGoingCount: number;
    /** Everybody it is for today. */
    invitedCount: number;
    createdAt: IsoDateTime;
    publishedAt: Nullable<IsoDateTime>;
}

export interface HrEventsPage {
    items: HrEvent[];
    total: number;
    limit: number;
    offset: number;
}

export interface HrEventDetails extends HrEvent {
    going: HrEventPerson[];
    /** First in line first. */
    waiting: HrEventPerson[];
    notGoing: HrEventPerson[];
    /** Invited and silent. */
    unanswered: HrEventPerson[];
}

export interface HrEventFields {
    title: string;
    description?: Nullable<string>;
    place: string;
    linkUrl?: Nullable<string>;
    date: string;
    startMinute: number;
    durationMinutes: number;
    /** Fixed once the event is published. */
    audience: HrEventAudience;
    /** Required unless the event is for everybody, and refused then. */
    audienceId?: Nullable<UUID>;
    capacity?: Nullable<number>;
    /** No later than the event's own date. */
    replyBy?: Nullable<string>;
}

export interface HrReplyToEventRequest {
    /** Coming or not. Whether a yes gets a place or waits for one is the answer's to say. */
    answer: HrEventReply.GOING | HrEventReply.NOT_GOING;
}

export interface HrCallOffEventRequest {
    /** Why, shown to whoever was coming. */
    note: string;
}
