import type { UUID } from '../../type/uuid.type.js';

/** The kinds of file that are handed on. Nothing a browser would run: no SVG, no HTML. */
export const FILE_FETCH_CONTENT_TYPES: readonly string[] = Object.freeze([
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
]);

/** The largest file that is handed on, counted while it is sent: 16 MiB. */
export const FILE_FETCH_MAX_BYTES = 16_777_216;

/**
 * `POST /api/v1/connections/file`: a file a provider keeps, such as a photograph a customer sent.
 *
 * The caller names an operation and never an address. Conduit asks the provider, reads the file's address from the answer
 * and takes the file only from an origin the connector's manifest allows (`ConnectorOperation.file`).
 *
 * **The answer is the bytes themselves**, with the provider's `content-type`, and `content-length` when the provider gave
 * one. A file that proves too large, or that stops, on the way ends as a broken transfer and never as a shorter file, so
 * a caller keeps nothing before the transfer has ended properly. Refusals are the ordinary error body with a
 * `FileFetchFailure` as `details.reason`.
 */
export interface FetchFileRequest {
    /** The company whose connection is used. Needs `conduit:file:fetch-any` from Iveri's operator workspace. */
    tenantId: UUID;
    /** The connection's key, as a dispatch names it. */
    connectionKey: string;
    /** An operation of the connector that gives a file. */
    operation: string;
    /** Filled into the operation's path after the connection's own variables. */
    pathParams?: Record<string, string>;
}
