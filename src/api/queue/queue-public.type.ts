import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { QueueText } from './queue-text.type.js';
import type { QueueTicketState } from './queue-ticket.type.js';

/** A wait as a range, because a single number is read as a promise. */
export interface QueueWaitEstimate {
    fromMinutes: number;
    toMinutes: number;
}

export enum QueuePlaceState {
    OPEN = 'open',
    CLOSED = 'closed',
    PAUSED = 'paused',
}

export interface QueuePublicService {
    id: UUID;
    name: QueueText;
    waitingCount: number;
    /** Null while too few people were served today to say. */
    estimate: Nullable<QueueWaitEstimate>;
}

/** `GET /public/places/:code`: what the printed code opens. No account, and nothing about anybody who waits. */
export interface QueuePublicPlace {
    name: QueueText;
    address: Nullable<string>;
    /** An IANA zone: `opensAt` is said on the place's own clock, wherever the phone thinks it is. */
    timeZone: string;
    state: QueuePlaceState;
    /** When it takes people again, while closed. */
    opensAt: Nullable<IsoDateTime>;
    asksName: boolean;
    services: QueuePublicService[];
}

/** `POST /public/places/:code/tickets`. Answers `QueueVisitorTicket`. */
export interface JoinQueueRequest {
    serviceId: UUID;
    visitorName?: string;
    /** Made up by the browser and kept there. One browser holds one live ticket in a place: asking again answers that one. */
    visitorKey: UUID;
}

/**
 * `GET /public/tickets/:token`, and `POST /public/tickets/:token/leave`. The token is the whole authorization and stops
 * answering the next morning. Never the person's name: a link is forwarded.
 */
export interface QueueVisitorTicket {
    token: string;
    placeName: QueueText;
    serviceName: QueueText;
    number: string;
    state: QueueTicketState;
    /** People before this one, while waiting. */
    aheadCount: Nullable<number>;
    estimate: Nullable<QueueWaitEstimate>;
    /** Where to go, once called. */
    deskName: Nullable<string>;
    callCount: number;
    joinedAt: IsoDateTime;
    asOf: IsoDateTime;
}

export interface QueueScreenCall {
    number: string;
    deskName: string;
    calledAt: IsoDateTime;
    /** Grows with every repeated call, so the screen makes its sound again. */
    callCount: number;
}

/** `GET /public/screens/:token`: a television in the room. Numbers only, never a name. */
export interface QueueScreen {
    placeName: QueueText;
    state: QueuePlaceState;
    /** Called or being served now, the latest call first. */
    calls: QueueScreenCall[];
    /** The next few numbers. */
    next: string[];
    waitingCount: number;
    asOf: IsoDateTime;
}
