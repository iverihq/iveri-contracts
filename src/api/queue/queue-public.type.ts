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
    /** What to bring or do, read before a number is taken. */
    instructions: Nullable<QueueText>;
    waitingCount: number;
    /** Null while too few people were served today to say. */
    estimate: Nullable<QueueWaitEstimate>;
    /**
     * It takes nobody new right now, because the wait no longer fits before closing. A shorter line opens it again, so a page never says
     * that the day is over. False while the place is closed or paused.
     */
    isFullNow: boolean;
}

/** `GET /public/places/:code`: what the printed code opens. No account, and nothing about anybody who waits. */
export interface QueuePublicPlace {
    name: QueueText;
    address: Nullable<string>;
    /** An IANA zone: `opensAt` is said on the place's own clock, wherever the phone thinks it is. */
    timeZone: string;
    state: QueuePlaceState;
    /** When it opens next, within a week. Said while it is closed, and while a service is full now. */
    opensAt: Nullable<IsoDateTime>;
    asksName: boolean;
    /** Whether joining needs the code on the television. A browser that already holds a ticket here is never asked. */
    asksScreenCode: boolean;
    services: QueuePublicService[];
}

/** `POST /public/places/:code/tickets`. Answers `QueueVisitorTicket`. */
export interface JoinQueueRequest {
    serviceId: UUID;
    visitorName?: string;
    /** The six digits on the television, `QUEUE_SCREEN_CODE_PATTERN`. Ignored in a place that does not ask for them. */
    screenCode?: string;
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
    /** What `serviceName` asks people to bring or do. Null when it asks for nothing. */
    serviceInstructions: Nullable<QueueText>;
    number: string;
    state: QueueTicketState;
    /** People before this one, while waiting. It may grow: staff can put somebody back, send them on or let them go first. */
    aheadCount: Nullable<number>;
    estimate: Nullable<QueueWaitEstimate>;
    /** Where to go, once called. */
    deskName: Nullable<string>;
    /** Never goes back, so a page that made its sound for one call makes it for the next, also after being sent on. */
    callCount: number;
    joinedAt: IsoDateTime;
    /**
     * When staff sent the person on to `serviceName`, or null for the service they came for. The number and the link stay,
     * and `state` is `waiting` again.
     */
    sentOnAt: Nullable<IsoDateTime>;
    /** How many times this person let others go before them. */
    letPassCount: number;
    /**
     * How many they may let pass now: the people behind them, at most `QUEUE_LET_PASS_MAX`. 0 when it is not possible: nobody is behind
     * them, staff put them back, or they are at the desk or over.
     */
    letPassUpTo: number;
    asOf: IsoDateTime;
}

/**
 * `POST /public/tickets/:token/let-pass`. Answers `QueueVisitorTicket`. The person goes behind `count` people, or behind the last one when
 * fewer wait, with the same number and link. Somebody who was called waits again, and the desk is free.
 */
export interface LetQueuePassRequest {
    /** 1 to `QUEUE_LET_PASS_MAX`. */
    count: number;
    /** `letPassCount` as the page shows it. A request that was sent twice is then answered the ticket as it is. */
    letPassCount: number;
}

export interface QueueScreenCall {
    number: string;
    deskName: string;
    calledAt: IsoDateTime;
    /** Grows with every repeated call, so the screen makes its sound again. */
    callCount: number;
}

/** The code a television shows now. Never printed, stored or put into a log. */
export interface QueueScreenCode {
    code: string;
    /**
     * What the television's QR opens: the place's page with the digits after a `#`, `/p/<code>#482913`. A browser sends that
     * part to nobody; the page reads it, sends it as `screenCode` and takes it out of the address.
     */
    joinUrl: string;
    /**
     * When the next code replaces this one. An old one is still taken for two minutes, so that nobody is refused while
     * writing a name.
     */
    changesAt: IsoDateTime;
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
    /** Null in a place that does not ask for a code, and while the place takes nobody new. */
    screenCode: Nullable<QueueScreenCode>;
    asOf: IsoDateTime;
}
