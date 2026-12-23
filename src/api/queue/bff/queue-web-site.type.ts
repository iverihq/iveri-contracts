import type { JoinQueueRequest, LetQueuePassRequest } from '../queue-public.type.js';

/**
 * What `queue-web-bff` takes for the visitor's pages. The code or the token is in the body, because servers, proxies and
 * error reports write addresses down. Each answers what `queue-api` answers, and only `join`, `ticket/leave` and `ticket/let-pass` change anything.
 */

/** `POST /api/v1/site/place`. Answers `QueuePublicPlace`. */
export interface QueueWebPlaceRequest {
    code: string;
}

/** `POST /api/v1/site/join`. Answers `QueueVisitorTicket`. */
export interface QueueWebJoinRequest extends JoinQueueRequest {
    code: string;
}

/** `POST /api/v1/site/ticket` and `POST /api/v1/site/ticket/leave`. Both answer `QueueVisitorTicket`. */
export interface QueueWebTicketRequest {
    token: string;
}

/** `POST /api/v1/site/ticket/let-pass`. Answers `QueueVisitorTicket`. */
export interface QueueWebLetPassRequest extends LetQueuePassRequest {
    token: string;
}

/** `POST /api/v1/site/screen`. Answers `QueueScreen`. */
export interface QueueWebScreenRequest {
    token: string;
}
