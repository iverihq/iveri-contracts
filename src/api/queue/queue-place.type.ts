import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { QueueText } from './queue-text.type.js';

/** One day of the week a place takes people. A day that is absent is closed; hours never cross midnight. */
export interface QueueOpeningDay {
    /** 1 for Monday to 7 for Sunday. */
    weekday: number;
    /** `HH:MM` on the place's own clock. */
    opensAt: string;
    /** `HH:MM`, after `opensAt`. New people are taken until then; whoever waits is still served. */
    closesAt: string;
}

export interface QueueService {
    id: UUID;
    placeId: UUID;
    name: QueueText;
    /** What to bring or do before joining ("bring your ID", "come fasting"), or null. Visitors read it before they take a number. */
    instructions: Nullable<QueueText>;
    /** The letter of its numbers, `A` in `A12`. One per service of a place. */
    letter: string;
    isActive: boolean;
    position: number;
}

export interface QueueDesk {
    id: UUID;
    placeId: UUID;
    /** What the visitor is sent to: `2`, `Room 3`. */
    name: string;
    serviceIds: UUID[];
    isOpen: boolean;
}

/** `GET /places`. */
export interface QueuePlaceRow {
    id: UUID;
    name: QueueText;
    address: Nullable<string>;
    isPaused: boolean;
    waitingCount: number;
    openDeskCount: number;
}

export interface QueuePlaces {
    places: QueuePlaceRow[];
}

/** `GET /places/:placeId`. `DELETE` takes the place away, unless people wait or are served in it. */
export interface QueuePlace {
    id: UUID;
    name: QueueText;
    address: Nullable<string>;
    /** An IANA zone: the day, the hours and the numbers follow it. */
    timeZone: string;
    openingDays: QueueOpeningDay[];
    /** Whether a visitor is asked for a name. Off, no name is ever taken, by staff either. */
    asksName: boolean;
    /** Whether a visitor needs the code the television shows now, so that a photograph lets nobody join from home. Off at first. */
    asksScreenCode: boolean;
    /** Whether a service takes no new visitor once the wait reaches past closing. Off at first. */
    stopsBeforeClosing: boolean;
    isPaused: boolean;
    /** Oldest letter first. */
    services: QueueService[];
    desks: QueueDesk[];
    createdAt: IsoDateTime;
}

/** `POST /places`. Answers `QueuePlace`. It starts with one service and one desk, so the first person can be taken at once. */
export interface CreateQueuePlaceRequest {
    name: QueueText;
    address: Nullable<string>;
    timeZone: string;
    openingDays: QueueOpeningDay[];
    asksName: boolean;
    firstServiceName: QueueText;
    firstDeskName: string;
}

/** `PUT /places/:placeId`. Answers `QueuePlace`. */
export type UpdateQueuePlaceRequest = Pick<QueuePlace, 'name' | 'address' | 'timeZone' | 'openingDays' | 'asksName'>;

/** `PUT /places/:placeId/pause`. Answers `QueuePlace`. */
export interface PauseQueuePlaceRequest {
    isPaused: boolean;
}

/** `PUT /places/:placeId/screen-code`. Answers `QueuePlace`. Needs `queue:place:manage`. */
export interface AskQueueScreenCodeRequest {
    asksScreenCode: boolean;
}

/**
 * `PUT /places/:placeId/last-number`. Answers `QueuePlace`. Needs `queue:place:manage`. While on, a service takes no new visitor when
 * the upper end of its estimate is after today's closing time, and takes them again when the line is shorter. Without an estimate
 * it stops nobody.
 */
export interface StopQueueBeforeClosingRequest {
    stopsBeforeClosing: boolean;
}

/** `POST /places/:placeId/services`, `PUT /services/:serviceId`. Both answer `QueueService`. `DELETE /services/:serviceId`. */
export interface SaveQueueServiceRequest {
    name: QueueText;
    /** Each language up to `QUEUE_SERVICE_INSTRUCTIONS_MAX_LENGTH`. Null takes them away; left out, a change keeps what is there. */
    instructions?: Nullable<QueueText>;
    letter: string;
    isActive: boolean;
    position: number;
}

/** `POST /places/:placeId/desks`, `PUT /desks/:deskId`. Both answer `QueueDesk`. `DELETE /desks/:deskId`. */
export interface SaveQueueDeskRequest {
    name: string;
    serviceIds: UUID[];
}

/**
 * `GET /places/:placeId/links`. `POST /places/:placeId/links/join` and `POST /places/:placeId/links/screen` replace one of
 * them and answer both; the old one stops answering, so a printed code then has to be printed again. Reading needs
 * `queue:place:read`, replacing `queue:place:manage`.
 */
export interface QueuePlaceLinks {
    /** What the printed code opens. */
    joinUrl: string;
    /** What a television opens. */
    screenUrl: string;
}
