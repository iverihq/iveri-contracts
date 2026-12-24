import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { CaptureOutcome } from './capture-outcome.enum.js';
import type { SignatureVerdict } from './signature-verdict.enum.js';

/** A capture without its body — one row of the list. */
export interface CaptureSummary {
    id: UUID;
    endpointId: UUID;

    method: string;

    /** Path after the ingress token. */
    path: string;

    /** Raw query string, without the `?`. */
    queryString: string;

    contentType: Nullable<string>;

    /** Body size in bytes, as received. */
    bodySize: number;

    /** Hex SHA-256 of the body. Compare this against what the provider says it sent. */
    bodySha256: string;

    /** From `x-forwarded-for`. Advisory — a client controls it. */
    sourceIp: Nullable<string>;

    /**
     * Verdict recorded **when the request arrived**. A snapshot: fixing the endpoint's secret
     * does not rewrite it. Re-run the signature route to check against current configuration.
     */
    signatureVerdict: Nullable<SignatureVerdict>;

    /** A provider's URL-verification challenge rather than a real event. */
    isHandshake: boolean;

    /**
     * The earlier request this one repeats, by its endpoint's repeat filter. It was stored and **not passed on**. Null
     * for every other request. The earlier one may since have been deleted.
     */
    repeatOfCaptureId: Nullable<UUID>;

    /**
     * What became of it, as of now. Null for a provider's handshake, which is answered and never passed on, and for a
     * request so old that its deliveries are no longer kept.
     */
    outcome: Nullable<CaptureOutcome>;

    receivedAt: IsoDateTime;
}

/** A capture with its headers and body. `GET /api/v1/capture/:id`. */
export interface CaptureDetail extends CaptureSummary {
    /** Every request header, lowercase keys — including the signature headers. */
    headers: Record<string, string | string[]>;

    /**
     * The body as UTF-8 when it decodes cleanly, otherwise `null`.
     *
     * A convenience only. `toString('utf8')` never fails — it substitutes U+FFFD for every
     * invalid sequence — so a gzip or protobuf body would come back as convincing-looking
     * mojibake that no longer hashes to `bodySha256`. Conduit round-trips the decode and sends
     * `null` when it does not survive, which is the honest answer.
     */
    body: Nullable<string>;

    /**
     * The body as base64. **This is the authoritative field.** A webhook body is arbitrary
     * bytes; base64 is the only representation that survives JSON without alteration, and the
     * signed payload is those exact bytes.
     */
    bodyBase64: string;

    /** The body was too large to inline and was read back from a spill file. */
    isSpilled: boolean;
}

/** The shortest and the longest text {@link GetCapturesQuery.contains} looks for. */
export const CAPTURE_SEARCH_MIN_LENGTH = 3;
export const CAPTURE_SEARCH_MAX_LENGTH = 200;

/** `GET /api/v1/capture`. */
export interface CapturesPage extends CursorPage<CaptureSummary> {
    /**
     * How far back this page looked, when it was asked for an `outcome` or for what a request `contains`. Such a page
     * looks through a limited number of requests, so it may hold few or none and still have a `nextCursor`: the search
     * goes on from there. Null when everything was looked through, and on every other page.
     */
    searchedBackTo: Nullable<IsoDateTime>;
}

/**
 * Query for `GET /api/v1/capture`.
 *
 * Cursor-paginated, unlike endpoints and providers: captures are appended to while they are
 * being read — every inbound webhook lands at the top of the list, including while an operator
 * pages through it — and offset paging drops or repeats rows under that.
 */
export interface GetCapturesQuery {
    limit?: number;

    /** Opaque cursor from the previous page's `nextCursor`. Never parse it. */
    after?: Nullable<string>;

    endpointId?: Nullable<UUID>;
    method?: Nullable<string>;
    signatureVerdict?: Nullable<SignatureVerdict>;

    /** True: only repeats an endpoint's filter held back. False: everything else. */
    isRepeat?: Nullable<boolean>;

    /** Only requests with this outcome. */
    outcome?: Nullable<CaptureOutcome>;

    /**
     * Only requests holding exactly this text, capitals included, in the body, the headers, the path or the query. A
     * body too large to be kept beside its request (`isSpilled`) is not looked through.
     */
    contains?: Nullable<string>;

    /**
     * Only requests received before this moment, so the list begins there instead of at the newest request. The moment
     * itself is left out. It narrows together with every other filter, and stays the same while `after` pages on.
     */
    receivedBefore?: Nullable<IsoDateTime>;
}

/**
 * `GET /api/v1/capture/stats`.
 *
 * A few numbers for a landing page, not a reporting surface. Each is deliberately cheap: see the
 * note on {@link CaptureStats.signatureRejected} for the one that needed an index to stay that
 * way.
 */
export interface CaptureStats {
    /** How far back the counts reach. Fixed by the service, not chosen by the caller. */
    windowHours: number;

    /** Every capture received in the window, whatever its signature verdict. */
    received: number;

    /**
     * Captures whose signature was checked and found wrong — `invalid` or
     * `timestamp-out-of-tolerance`, the only two verdicts that mean something is actually wrong.
     *
     * **Not a breakdown by verdict**, deliberately. The other six are "verification could not
     * run", each for a separately fixable configuration reason, and a client has to map all
     * eight to a tone anyway — so a pre-grouped "unverified" count here would be a second place
     * that decides which verdicts are failures, which is how one of the two comes to disagree
     * with the badge beside it. The eight-way breakdown is what the capture list's own verdict
     * filter is for.
     *
     * In gateway mode a rejected signature is a webhook that was captured and **not forwarded**,
     * so this is data a customer's receiver never got, for a reason nobody has been told about.
     */
    signatureRejected: number;

    /** Repeats an endpoint's filter held back: stored, and passed on to nobody. */
    repeated: number;
}
