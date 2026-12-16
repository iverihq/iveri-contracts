import type { Nullable } from '../../type/nil.type.js';

/**
 * `POST /api/v1/connections/:connectionId/fetch`: ask a connection's `GET` operation and wait for the answer.
 *
 * The read-only twin of a dispatch, for a product that needs the answer now (an exchange rate, a tracking status)
 * rather than a delivery later. Like a dispatch it names an operation, never a URL, and nothing a caller supplies can
 * move the origin. Nothing is queued, retried or stored: a caller that wants a value kept keeps it itself.
 */
export interface FetchConnectionRequest {
    /** A `GET` operation of the connection's connector. Any other method is refused. */
    operation: string;
    /** Filled into the operation's path after the connection's own variables. */
    pathParams?: Record<string, string>;
    /** Appended to the URL, percent-encoded. */
    query?: Record<string, string>;
}

/** What the provider answered. A refusal or a timeout at the provider is still a `200` here, with its status. */
export interface FetchConnectionResponse {
    /** The provider's HTTP status; null when it could not be reached in time. */
    status: Nullable<number>;
    contentType: Nullable<string>;
    /** The parsed body when the provider sent JSON, else null. */
    json: unknown;
    /** The raw body when it was not JSON, cut to 64 KiB; else null. */
    text: Nullable<string>;
    durationMs: number;
    /** Why no answer arrived, when `status` is null. */
    error: Nullable<string>;
}
