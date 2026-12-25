import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DispatchStatus } from './dispatch-status.enum.js';

/**
 * One outbound request Conduit has accepted responsibility for.
 *
 * The inbound pipeline reversed: a vertical POSTs here, Conduit persists and answers `202`, and
 * the provider is called afterwards with retries and a dead-letter queue. The caller is released
 * from the third party's availability entirely — which is the point, because a CRM that awaits
 * the Graph API inline is a CRM that is down whenever Meta is.
 *
 * **The payload is stored as sent.** Conduit does not reshape it into a provider's format; §14
 * rules out transforms beyond header templating, and a gateway that rewrites bodies is a gateway
 * that has opinions about domains it must not know exist.
 */
export interface Dispatch {
    id: UUID;

    /** The connection this went out through. A loose reference — it may since have been deleted. */
    connectionId: UUID;

    /** Snapshotted, so the record still reads correctly after the connection is renamed. */
    connectionKey: string;
    connectorKey: string;

    /** The operation named at submit time. */
    operation: string;

    /**
     * The person whose own connection this went through, or null for a company's connection.
     *
     * Recorded so the outbound log can say whose token spoke — a status set on somebody's Slack is
     * something they will ask about.
     */
    ownerUserId: Nullable<UUID>;

    /**
     * Who a service account acted as, for a JWT bearer connector; null otherwise or when it acted
     * as itself. Resolved at submit time, like the target URL.
     */
    authSubject: Nullable<string>;

    /** Optional FIFO lane. Dispatches in the same tenant and lane are claimed in creation order. */
    orderingKey: Nullable<string>;

    /**
     * Resolved when the dispatch was accepted, not read from the manifest now.
     *
     * Same rule as a delivery's target: editing an operation's path must not retroactively
     * change where Conduit says it sent something.
     */
    targetUrl: string;

    method: string;

    /**
     * The caller's own key, echoed back.
     *
     * Submitting twice with the same key returns the **first** dispatch rather than creating a
     * second — which is what makes a vertical's own retry safe. Null when the caller supplied
     * none, in which case a resubmit is a second send and that is the caller's choice.
     */
    idempotencyKey: Nullable<string>;

    status: DispatchStatus;

    /** Waiting only because its connection is paused. Its status is still `pending`, and it uses up no attempts. */
    isHeld: boolean;

    attemptCount: number;

    /** Snapshotted from the connector's retry policy when accepted. */
    maxAttempts: number;

    nextAttemptAt: IsoDateTime;
    lastAttemptAt: Nullable<IsoDateTime>;

    /** Null when no response arrived. See `lastError`. */
    lastResponseStatus: Nullable<number>;

    lastResponseBodyPreview: Nullable<string>;
    lastError: Nullable<string>;

    /** Set when an operator redrove this. */
    redrivenByUserId: Nullable<UUID>;

    /**
     * The person who cancelled this, when one did; null when it was not cancelled, or a service cancelled it (its
     * `cancelReason` then names the product and why).
     */
    cancelledByUserId: Nullable<UUID>;

    /** Why it was cancelled, as the canceller wrote it; null when it was not cancelled or no reason was given. */
    cancelReason: Nullable<string>;

    completedAt: Nullable<IsoDateTime>;
    createdAt: IsoDateTime;
}

/**
 * `POST /api/v1/dispatches/:id/cancel`. Cancels a dispatch that is `pending` or `dead-lettered`; one `in-flight` or
 * already finished is refused, because a request on the wire cannot be unsent. Cancelling a dead letter closes it: it
 * is never redriven, and the log shows it cancelled, by whom and why.
 *
 * A service in Iveri's operator workspace holding `conduit:dispatch:operate-any` beside `conduit:dispatch:operate` may
 * name the company in `?tenantId=`, so the product that sent a company's message can close its dead letter.
 */
export interface CancelDispatchBody {
    /** Why, in the canceller's words; at most 500 characters. */
    reason?: Nullable<string>;
}

/**
 * One attempt at one dispatch.
 *
 * `wasRateLimited` is the field that stops an operator misreading the history. A dispatch held
 * back by the connector's own limit did not fail, cost no attempt, and needs nothing done about
 * it — but without a record it looks like a gap in the timeline, and the obvious conclusion is
 * that the queue stalled.
 */
export interface DispatchAttempt {
    id: UUID;

    /** 1-based. Equal for two rows only when one of them was a rate-limit deferral. */
    attemptNumber: number;

    /** Null when no response arrived at all. */
    responseStatus: Nullable<number>;

    responseBodyPreview: Nullable<string>;
    errorMessage: Nullable<string>;
    durationMs: number;
    isSuccess: boolean;

    /** Recorded but not charged against the attempt budget. */
    wasRateLimited: boolean;

    /** Whether the access token was refreshed and the request re-sent within this attempt. */
    didRefreshCredentials: boolean;

    createdAt: IsoDateTime;
}

/** `GET /api/v1/dispatches/:id/attempts`. Oldest first — an attempt history reads as a story. */
export interface DispatchAttemptsList {
    items: DispatchAttempt[];
}

/** `GET /api/v1/dispatches`. Cursor-paginated: the collection is appended to while it is read. */
export type DispatchesPage = CursorPage<Dispatch>;

/** Query for `GET /api/v1/dispatches`. */
export interface GetDispatchesQuery {
    limit?: number;

    /** Opaque cursor from the previous page's `nextCursor`. Never parse it. */
    after?: Nullable<string>;

    /** `dead-lettered` is the DLQ view. The DLQ is a filter, not a separate resource. */
    status?: Nullable<DispatchStatus>;

    connectionId?: Nullable<UUID>;

    operation?: Nullable<string>;

    /**
     * Only dispatches created before this moment, so the list begins there instead of at the newest one. The moment itself is
     * left out. It narrows together with every other filter, and stays the same while `after` pages on.
     */
    createdBefore?: Nullable<IsoDateTime>;
}

/**
 * `POST /api/v1/dispatches` — the request a vertical makes to send something.
 *
 * Note what is **not** here: no URL, no host, no arbitrary headers. The caller picks a connection
 * and an operation, both of which someone configured deliberately, and Conduit derives the
 * target. Accepting a URL would make this an authenticated open proxy sitting inside our network.
 */
export interface SubmitDispatchBody {
    /**
     * The company to send for, when it is not the token's own. Accepted only from a token holding
     * `conduit:dispatch:send-any` issued in Iveri's operator workspace; anything else naming one is a 403. The connection
     * is looked up in the company named, so a dispatch can only ever leave through that company's own connections.
     */
    tenantId?: UUID;

    /** Which connection to send through, by its tenant-scoped key. */
    connectionKey: string;

    /** Which of the connector's operations to invoke, by key. */
    operation: string;

    /** Optional FIFO lane. Dispatches in the same tenant and lane wait for their predecessor. */
    orderingKey?: Nullable<string>;

    /** The request body, sent to the provider as-is. */
    payload: Record<string, unknown>;

    /**
     * Values for `{placeholders}` in the operation's path that the connection does not supply, and
     * for the variable a JWT bearer manifest's `subjectVariable` names.
     *
     * Percent-encoded into the path, so a value cannot introduce a path segment or a query
     * string and steer the request at a different endpoint of the same host.
     */
    pathParams?: Nullable<Record<string, string>>;

    /**
     * Send through this person's own connection under `connectionKey`, rather than the company's.
     *
     * The only way to reach a person's connection, and refused unless the caller is that person or
     * a service: a person's token speaks as them, so nobody else's request may carry it. Refused
     * as well when the person has not connected — a status update for somebody who never linked
     * their Slack is not something to queue and dead-letter, it is something the caller skips.
     */
    onBehalfOfUserId?: Nullable<UUID>;

    /** Appended to the resolved URL. Values are encoded. */
    query?: Nullable<Record<string, string>>;

    /**
     * The caller's idempotency key, scoped to the tenant.
     *
     * **Strongly recommended.** Without one, a vertical that times out submitting and retries
     * sends the customer two messages. With one, the second submit returns the first dispatch.
     */
    idempotencyKey?: Nullable<string>;
}

/**
 * `202 Accepted` from `POST /api/v1/dispatches`.
 *
 * Deliberately not the full {@link Dispatch}: at this moment the only true facts are that it was
 * accepted and where to look next. Returning a status the caller might treat as an outcome
 * invites exactly the synchronous coupling this endpoint exists to remove.
 */
export interface SubmitDispatchResponse {
    id: UUID;
    status: DispatchStatus;

    /** True when this submit matched an existing idempotency key and created nothing. */
    isDuplicate: boolean;

    createdAt: IsoDateTime;
}

/**
 * `GET /api/v1/dispatches/stats`.
 *
 * The same two halves as {@link DeliveryStats}, and separate from it for the same reason the two
 * queues are separate tables: inbound a dead letter means a customer's receiver never got their
 * data, outbound it means a message a vertical believes it sent never arrived. One number
 * covering both would need an operator to guess which.
 */
export interface DispatchStats {
    /** Dispatches still waiting on something, over all time. */
    backlog: DispatchBacklog;

    /** How far back {@link DispatchStats.recent} reaches. Fixed by the service. */
    windowHours: number;

    recent: DispatchThroughput;
}

export interface DispatchBacklog {
    /**
     * Queued, including rows pushed out by a connector's rate limit — a deferral costs no
     * attempt, so a busy connection legitimately shows a backlog here while nothing is wrong. Rows held by a paused
     * connection are in it too.
     */
    pending: number;

    /** How many of {@link pending} are held because their connection is paused. */
    held: number;

    inFlight: number;

    /** Out of attempts, and terminal until an operator redrives one. */
    deadLettered: number;
}

/** Dispatches created in the window, by the state they are in now. {@link DeliveryThroughput} has the reasoning. */
export interface DispatchThroughput {
    delivered: number;
    deadLettered: number;
}
