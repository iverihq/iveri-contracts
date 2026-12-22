import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { AutomaticPause, DestinationAutoPause } from './destination-auto-pause.type.js';
import type { DestinationTestOutcome } from './destination-test-outcome.enum.js';

/**
 * A URL Conduit delivers to, in gateway mode.
 *
 * Carries `headerNames`, never the header values. Not masked, not truncated — the values have no
 * field to appear in, the same control the endpoint shapes use for signing secrets. An operator
 * can see that `authorization` is configured; nobody can read it back.
 */
export interface Destination {
    id: UUID;
    name: string;
    description: Nullable<string>;
    url: string;

    /** Null means the provider's own method is reused — a gateway is a proxy, and a PUT meant a PUT. */
    method: Nullable<string>;

    /** Sorted, lowercase. **The values are never returned by any endpoint of this API.** */
    headerNames: string[];

    /** Per-attempt timeout. Null falls back to the service default. */
    timeoutMs: Nullable<number>;

    /** Attempts before dead-lettering. Null falls back to the service default. */
    maxAttempts: Nullable<number>;

    /** Stops *new* deliveries being enqueued. Does not cancel ones already queued. See {@link pause} to hold them. */
    isActive: boolean;

    /**
     * Set while deliveries to this destination are held: requests that arrive are still captured and queued, and
     * nothing is sent until it is resumed. Null when deliveries go out.
     */
    pause: Nullable<DestinationPause>;

    /** How it holds its deliveries by itself while its receiver is down. Null when only a person pauses it. */
    autoPause: Nullable<DestinationAutoPause>;

    /**
     * Whether every delivery carries {@link CONDUIT_SIGNATURE_HEADER}. The secret itself is returned once, by
     * `POST /destinations/:id/signing-secret`, and by nothing else.
     */
    isSigned: boolean;

    /**
     * Until when the replaced secret signs beside the current one, so a receiver can change over without refusing a
     * delivery. Null when only one secret signs.
     */
    previousSigningSecretExpiresAt: Nullable<IsoDateTime>;

    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

/** Who is holding a destination's deliveries, since when and why. */
export interface DestinationPause {
    pausedAt: IsoDateTime;

    /** Null when a service paused it, or it paused itself. */
    pausedByUserId: Nullable<UUID>;

    reason: Nullable<string>;

    /** Set when it paused itself, and then it ends by itself too. Null for a person's pause, which only a person ends. */
    automatic: Nullable<AutomaticPause>;
}

/** `GET /api/v1/destinations`. Offset-paginated — a small, slow-moving collection. */
export interface DestinationsPage {
    items: Destination[];
    total: number;
    limit: number;
    offset: number;
}

/** `POST /api/v1/destinations`. */
export interface CreateDestinationBody {
    name: string;
    description?: Nullable<string>;

    /**
     * Absolute http/https URL. Private, loopback and link-local addresses are refused unless the
     * service is configured to allow them, which it is locally and is not anywhere else.
     * Credentials in the URL are rejected outright — send them as a header.
     */
    url: string;

    method?: Nullable<string>;

    /**
     * Static headers merged over the forwarded ones. **Stored encrypted and never returned.**
     * This is where an `Authorization` header for the receiver goes.
     */
    headers?: Nullable<Record<string, string>>;

    timeoutMs?: Nullable<number>;
    maxAttempts?: Nullable<number>;
    autoPause?: Nullable<DestinationAutoPause>;
}

/**
 * `PATCH /api/v1/destinations/:id`.
 *
 * **`headers` has three states, not two.** Omitting it leaves the stored map untouched, `null`
 * clears it, an object replaces it wholesale. A form must never send `{}` where it means
 * "unchanged" — that strips the receiver's auth header, and the symptom is 401s on deliveries
 * that worked yesterday.
 */
export interface UpdateDestinationBody {
    name?: string;
    description?: Nullable<string>;
    url?: string;
    method?: Nullable<string>;
    headers?: Nullable<Record<string, string>>;
    timeoutMs?: Nullable<number>;
    maxAttempts?: Nullable<number>;

    /** Omitted, it stays as it is; `null` turns it off, and a hold already begun still ends by itself. */
    autoPause?: Nullable<DestinationAutoPause>;
    isActive?: boolean;
}

/**
 * The header a signed destination's deliveries carry: `t=<unix seconds>,v1=<lowercase hex>`, with a second `v1=` while
 * a replaced secret is still signing.
 *
 * Each `v1` is HMAC-SHA256, keyed with the whole secret as text, over `<t>.` followed by the raw body bytes. A receiver
 * accepts the request when any `v1` matches and `t` is recent. It is Stripe's own layout, so a Stripe verifier works.
 */
export const CONDUIT_SIGNATURE_HEADER = 'x-conduit-signature';

/** The longest a replaced destination secret may keep signing: seven days. */
export const MAX_PREVIOUS_SIGNING_SECRET_SECONDS = 604_800;

/** `POST /api/v1/destinations/:id/signing-secret`. Turns signing on, or replaces the secret of a signed destination. */
export interface CreateDestinationSigningSecretBody {
    /**
     * How long the secret being replaced keeps signing beside the new one, up to
     * {@link MAX_PREVIOUS_SIGNING_SECRET_SECONDS}. Omitted, it stops at once. Refused when there is no secret to
     * replace.
     */
    previousSecretValidForSeconds?: number;
}

/** The only answer that holds the secret. It cannot be read again; losing it means making another. */
export interface DestinationSigningSecret {
    signingSecret: string;
    destination: Destination;
}

/** The longest reason a pause may carry. */
export const MAX_PAUSE_REASON_LENGTH = 300;

/**
 * `POST /api/v1/destinations/:id/pause`. Answers the {@link Destination}.
 *
 * Holds its deliveries: none is sent, none uses up an attempt and none is lost. Pausing a destination somebody paused
 * changes nothing, its reason included; one that paused itself becomes the caller's pause and no longer ends by itself.
 */
export interface PauseDestinationBody {
    reason?: Nullable<string>;
}

/** The fastest pace a resume may ask for. */
export const MAX_RESUME_PER_MINUTE = 600;

/**
 * `POST /api/v1/destinations/:id/resume`.
 *
 * What was held goes out oldest first at the pace given, because a receiver that has just come back up is taken down
 * again by its whole backlog arriving together. New requests are delivered as they arrive, beside it.
 */
export interface ResumeDestinationBody {
    /** Held deliveries due per minute, from 1 to {@link MAX_RESUME_PER_MINUTE}. */
    perMinute: number;
}

export interface ResumeDestinationResult {
    destination: Destination;

    /** Deliveries that were waiting and are now due, one after another. Zero when it was not paused. */
    released: number;

    /** When the last of them is due. Null when none was waiting. */
    lastDueAt: Nullable<IsoDateTime>;
}

/** Sent as `true` on a test request and on nothing else, so a receiver can answer it without acting on it. */
export const CONDUIT_TEST_HEADER = 'x-conduit-test';

/** The most text a test request's body may hold, in UTF-8 bytes. */
export const MAX_DESTINATION_TEST_BODY_BYTES = 65_536;

/** `POST /api/v1/destinations/:id/test`. */
export interface TestDestinationBody {
    /** Defaults to a small JSON object saying it is a test. An empty string sends no body. */
    body?: string;

    /** Defaults to `application/json`. */
    contentType?: string;
}

/**
 * One request sent to a destination now, the way a delivery is: its method, its configured headers, its signature and
 * its timeout. Nothing is stored, retried or counted. **A receiver that refuses or does not answer is still a 200
 * here**: that is the answer asked for.
 */
export interface DestinationTestResult {
    outcome: DestinationTestOutcome;
    method: string;
    url: string;

    /** The body exactly as sent, so a signature can be recomputed over it. */
    sentBody: string;

    /** Names of every header sent, sorted. The values of configured ones are never returned. */
    sentHeaderNames: string[];

    /** The {@link CONDUIT_SIGNATURE_HEADER} value sent. Null when the destination is not signed. */
    signature: Nullable<string>;

    /** Null when no response arrived. See `errorMessage`. */
    responseStatus: Nullable<number>;

    /** The start of the response body. */
    responseBodyPreview: Nullable<string>;

    errorMessage: Nullable<string>;
    durationMs: number;
}
