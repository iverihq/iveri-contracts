import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** The `typ` claim of a Unibox socket ticket. A token without it is never read as a ticket by `unibox-realtime`. */
export const UNIBOX_SOCKET_TICKET_TYPE = 'unibox-socket';

/**
 * `POST /realtime/ticket` on `unibox-api`: what a browser behind its BFF presents to `unibox-realtime` in place of an
 * access token it does not hold. Single use, and presented within a minute of being signed.
 */
export interface UniboxSocketTicket {
    ticket: string;
    /** The expiry of the access token it was traded for. The socket it opens closes then. */
    expiresAt: IsoDateTime;
}

/**
 * A Unibox socket ticket's claims, signed HS256 with the secret `unibox-api` and `unibox-realtime` share and nobody
 * else. It names one person in one company and says only that they may read conversations; `unibox-api` signs one only
 * for a person holding `unibox:conversation:read`.
 */
export interface UniboxSocketTicketClaims {
    typ: typeof UNIBOX_SOCKET_TICKET_TYPE;
    /** The company. */
    tid: UUID;
    /** The person. */
    sub: UUID;
    /** This ticket's id; `unibox-realtime` admits each one once. */
    jti: UUID;
    iat: number;
    /** Seconds since the epoch: the last moment the ticket may be presented. Never after `exp`. */
    hxp: number;
    /** The access token's own expiry. */
    exp: number;
}
