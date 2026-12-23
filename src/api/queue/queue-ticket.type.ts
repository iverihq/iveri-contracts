import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

export enum QueueTicketState {
    WAITING = 'waiting',
    /** A desk called the number; the person is on the way. */
    CALLED = 'called',
    SERVING = 'serving',
    DONE = 'done',
    /** The person left the queue, or the day ended. */
    LEFT = 'left',
    NO_SHOW = 'no_show',
}

export enum QueueTicketSource {
    /** The person scanned the code. */
    VISITOR = 'visitor',
    /** Staff added somebody without a phone. */
    STAFF = 'staff',
}

/** A ticket as the place's staff see it. */
export interface QueueTicket {
    id: UUID;
    serviceId: UUID;
    /** `A12`. Starts again every day. */
    number: string;
    state: QueueTicketState;
    source: QueueTicketSource;
    /** Erased the next morning. */
    visitorName: Nullable<string>;
    deskId: Nullable<UUID>;
    joinedAt: IsoDateTime;
    calledAt: Nullable<IsoDateTime>;
    /** Every call of the number so far, also before the person was put back or sent on. */
    callCount: number;
    /** Calls since the person last waited: what "called 3 times" means at the desk they are called to now. 0 while waiting. */
    callsSinceWaiting: number;
    servingAt: Nullable<IsoDateTime>;
    endedAt: Nullable<IsoDateTime>;
    wasPutBack: boolean;
    /** Staff let this person through before the others. Why is neither asked nor kept, and no public page says it. */
    goesFirst: boolean;
    /** When staff sent the person on to `serviceId`, or null for the service they came for. Their wait there counts from it. */
    sentOnAt: Nullable<IsoDateTime>;
    /** How many times the person let others go before them, from their own page. */
    letPassCount: number;
}

/** `POST /places/:placeId/tickets`: staff add somebody without a phone. */
export interface AddQueueTicketRequest {
    serviceId: UUID;
    visitorName: Nullable<string>;
    /** Left out, the person waits in turn. */
    goesFirst?: boolean;
}

/** Answers `POST /places/:placeId/tickets`: staff tell the person this number. */
export interface AddedQueueTicket {
    ticket: QueueTicket;
    board: QueueBoard;
}

export interface QueueBoardService {
    serviceId: UUID;
    waitingCount: number;
    /** How long the first person has waited in this line, or null when nobody waits. */
    longestWaitMinutes: Nullable<number>;
    /**
     * No visitor may join it now, because the wait no longer fits before closing. Staff still add people by hand. False in a place that
     * does not stop before closing, is closed or is paused, so there is never a second reason.
     */
    isFullToday: boolean;
}

export interface QueueBoardDesk {
    deskId: UUID;
    isOpen: boolean;
    /** Who opened it, when that person still works here. */
    openedByUserId: Nullable<UUID>;
    /** The person called to it or served at it. */
    ticket: Nullable<QueueTicket>;
}

/**
 * `GET /places/:placeId/board`: today, for the desk's screen. `POST /desks/:deskId/open`, `POST /desks/:deskId/close` and every
 * action on a ticket answer it again.
 */
export interface QueueBoard {
    placeId: UUID;
    /** `YYYY-MM-DD` on the place's own clock. */
    day: string;
    isPaused: boolean;
    services: QueueBoardService[];
    desks: QueueBoardDesk[];
    /** In the order they will be called. */
    waiting: QueueTicket[];
    /** Today's people who did not come and can still be put back, the latest first. */
    missed: QueueTicket[];
    servedCount: number;
    /** The moment this was true, so a screen that lost its connection can say how old it is. */
    asOf: IsoDateTime;
}

/** `POST /desks/:deskId/next`: ends the service of whoever is at the desk and calls the next person. */
export interface CallNextQueueTicketRequest {
    /** The ticket the desk's screen shows now, or null for none. A press made twice then calls nobody by mistake. */
    currentTicketId: Nullable<UUID>;
}

/** Answers `next`. `ticket` is null when nobody waits for what this desk does. */
export interface CalledQueueTicket {
    ticket: Nullable<QueueTicket>;
    board: QueueBoard;
}

/**
 * `POST /tickets/:ticketId/:action`. Each answers `QueueBoard`.
 * `call-again` repeats the call, `serve` says the person came, `done` ends the service, `no-show` says nobody came,
 * `put-back` makes somebody who did not come next in line, once, and `remove` takes a waiting person out.
 * `go-first` lets a waiting person through before the others and `go-in-turn` takes that back; either may be repeated.
 */
export enum QueueTicketAction {
    CALL_AGAIN = 'call-again',
    SERVE = 'serve',
    DONE = 'done',
    NO_SHOW = 'no-show',
    PUT_BACK = 'put-back',
    REMOVE = 'remove',
    GO_FIRST = 'go-first',
    GO_IN_TURN = 'go-in-turn',
}

/**
 * `POST /tickets/:ticketId/send-on`. Answers `QueueBoard`. Sends a person who is called, served or waiting to another service of the
 * place, with the same number and the same link. They wait there by when they came to the place, and the desk is free.
 *
 * Asking again is answered the same while the person still waits there. A service that is switched off is `service-closed`;
 * a person who is over, or no longer in `fromServiceId`, is `ticket-state`.
 */
export interface SendQueueTicketOnRequest {
    /** The service the screen shows the person in, so that a screen that is behind never takes them from another desk. */
    fromServiceId: UUID;
    /** Where they go. */
    serviceId: UUID;
}
