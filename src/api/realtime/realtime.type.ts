import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { RealtimeEventType } from './realtime-event-type.enum.js';
import type { RealtimeResourceType } from './realtime-resource-type.enum.js';

export const REALTIME_CLIENT_EVENT = {
    SUBSCRIBE: 'realtime.subscribe',
    UNSUBSCRIBE: 'realtime.unsubscribe',
} as const;

export const REALTIME_SERVER_EVENT = {
    READY: 'realtime.ready',
    SUBSCRIBED: 'realtime.subscribed',
    RESOURCE_UPDATED: 'realtime.resource-updated',
    ERROR: 'realtime.error',
} as const;

export const REALTIME_PROTOCOL_VERSION = 1;
export const MAX_REALTIME_SUBSCRIPTIONS_PER_SOCKET = 100;
export const MAX_REALTIME_EVENT_BYTES = 4 * 1024;
export const DEFAULT_REALTIME_GRANT_TTL_SECONDS = 120;
export const MAX_REALTIME_GRANT_TTL_SECONDS = 300;
export const REALTIME_GRANT_AUDIENCE = 'iveri-realtime-subscription';
export const REALTIME_GRANT_ISSUER = 'iveri-realtime';
/**
 * How long after it is signed a grant that opens a socket (a socket ticket) may be presented at the handshake. It is
 * admitted once, on any replica.
 */
export const REALTIME_TICKET_HANDSHAKE_SECONDS = 60;
/**
 * The longest a socket opened with a ticket stays open, whatever `socketExpiresAt` asked for. It closes then, and the
 * page asks its backend-for-frontend for a fresh ticket, which is what refreshes the person's session.
 */
export const MAX_REALTIME_TICKET_SOCKET_SECONDS = 60 * 60;

/**
 * Requested by an owning API only after it has authorized a person to read the resource.
 *
 * The tenant normally comes from the API's service token. The grant is bound to `subjectId`, so
 * copying one to another authenticated socket does not authorize that socket.
 */
export interface IssueRealtimeSubscriptionGrantBody {
    /**
     * The company the grant admits a person into, when it is not the token's own. Accepted only from a token holding
     * `realtime:subscription-grant:issue-any` issued in Iveri's operator workspace; anything else naming one is a 403.
     */
    tenantId?: UUID;
    subjectId: UUID;
    resourceType: RealtimeResourceType;
    resourceId: UUID;
    ttlSeconds?: number;
    /**
     * Set when the person's client holds no access token, as a browser behind a cookie backend-for-frontend does: the
     * grant then also opens the socket (it is a **socket ticket**). The owning API sets it to the expiry of the
     * person's own access token, and the socket closes then (at most {@link MAX_REALTIME_TICKET_SOCKET_SECONDS} away).
     * A ticket is presented within {@link REALTIME_TICKET_HANDSHAKE_SECONDS} and admitted once. Without it, a grant
     * only subscribes a socket the person opened with their own access token, as before.
     */
    socketExpiresAt?: IsoDateTime;
}

export interface RealtimeSubscriptionGrantResponse {
    grant: string;
    expiresAt: IsoDateTime;
}

/** Claims inside a subscription grant signed and verified only by `iveri-realtime`. */
export interface RealtimeSubscriptionGrantClaims {
    jti: UUID;
    sub: UUID;
    tid: UUID;
    azp: UUID;
    resourceType: RealtimeResourceType;
    resourceId: UUID;
    purpose: 'subscription';
    iat: number;
    exp: number;
    iss: typeof REALTIME_GRANT_ISSUER;
    aud: typeof REALTIME_GRANT_AUDIENCE;
    /** A socket ticket's handshake deadline, in seconds since the epoch. Absent on a grant that opens no socket. */
    hxp?: number;
    /** When a socket opened with this ticket closes, in seconds since the epoch. Present exactly when `hxp` is. */
    sxp?: number;
}

/**
 * A product service's best-effort change notification.
 *
 * The tenant normally comes from the authenticated service principal. `idempotencyKey` makes an
 * HTTP retry harmless; no domain data or location coordinates travel over this channel.
 */
export interface PublishRealtimeEventBody {
    /**
     * The company whose rooms hear the change, when it is not the token's own. Accepted only from a token holding
     * `realtime:event:publish-any` issued in Iveri's operator workspace; anything else naming one is a 403.
     */
    tenantId?: UUID;
    idempotencyKey: UUID;
    resourceType: RealtimeResourceType;
    resourceId: UUID;
    event: RealtimeEventType;
    version: number;
    occurredAt: IsoDateTime;
}

export interface PublishRealtimeEventResponse {
    accepted: boolean;
    duplicate: boolean;
}

/** A socket subscribes with grants, never with client-chosen room names or bare resource ids. */
export interface RealtimeSubscribeRequest {
    grants: string[];
}

export interface RealtimeUnsubscribeRequest {
    subscriptions: RealtimeSubscription[];
}

export interface RealtimeSubscription {
    resourceType: RealtimeResourceType;
    resourceId: UUID;
}

export interface RealtimeReadyMessage {
    protocolVersion: typeof REALTIME_PROTOCOL_VERSION;
}

export interface RealtimeSubscribedMessage {
    subscriptions: RealtimeSubscription[];
}

export interface RealtimeResourceUpdatedMessage {
    resourceType: RealtimeResourceType;
    resourceId: UUID;
    event: RealtimeEventType;
    version: number;
    occurredAt: IsoDateTime;
}

export interface RealtimeErrorMessage {
    code: 'UNAUTHENTICATED' | 'FORBIDDEN' | 'INVALID_GRANT' | 'INVALID_SUBSCRIPTION' | 'SUBSCRIPTION_LIMIT_REACHED';
    message: string;
}

export type RealtimeSubscriptionAck =
    { ok: true; message: RealtimeSubscribedMessage } | { ok: false; message: RealtimeErrorMessage };
