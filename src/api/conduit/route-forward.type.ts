import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** The most webhooks one forward sends. A longer range is continued with {@link RouteForwardCounts.nextAfter}. */
export const MAX_FORWARD_BATCH = 1_000;

/** The fastest pace a forward may ask for, the same as a bulk redrive's. */
export const MAX_FORWARD_PER_MINUTE = 600;

/**
 * Which stored webhooks a forward looks at.
 *
 * Only webhooks still kept: retention deletes them, and a deleted one cannot be sent again.
 */
export interface RouteForwardRange {
    /** Received at or after this moment. Null or omitted: from the oldest still kept. */
    from?: Nullable<IsoDateTime>;

    /** Received before this moment. Null or omitted: up to now. */
    to?: Nullable<IsoDateTime>;

    /**
     * Also send webhooks a destination has **already answered**. False by default, and a destination then never gets
     * the same webhook twice.
     *
     * Asked for or not, a webhook still on its way to a destination is not queued for it a second time, and one that
     * failed there stays a dead letter, which is redriven rather than forwarded.
     *
     * One sent again arrives with a **new** `Idempotency-Key`, so a receiver that dedupes on the key acts on it again.
     */
    includeAlreadySent?: Nullable<boolean>;

    /** Continues an earlier forward or preview of the same range. Opaque: never parse it. */
    after?: Nullable<string>;
}

/** Query for `GET /api/v1/routes/:routeId/forwards/preview`. */
export type PreviewRouteForwardQuery = RouteForwardRange;

/** `POST /api/v1/routes/:routeId/forwards`. */
export interface StartRouteForwardBody extends RouteForwardRange {
    /** Webhooks due per minute, from 1 to {@link MAX_FORWARD_PER_MINUTE}. Each goes to all its destinations at once. */
    perMinute: number;
}

/**
 * What a forward would do, or did, counted the way the gateway decides.
 *
 * A webhook counts as matching when the gateway would send it through this route **if it arrived now**: the route's
 * current criteria, and no earlier route with `stopOnMatch` taking it first.
 */
export interface RouteForwardCounts {
    /** Webhooks looked at. */
    scanned: number;

    /** Of {@link scanned}, how many this route takes. */
    matched: number;

    /** Of {@link matched}, how many go to at least one destination. */
    webhooks: number;

    /** Deliveries: one per webhook and destination. */
    deliveries: number;

    leftOut: RouteForwardLeftOut;

    /**
     * Where the next forward of the same range goes on, as its `after`. Null when the whole range was looked at.
     * A range is cut at {@link MAX_FORWARD_BATCH} webhooks to send, and sooner when it holds very many others.
     */
    nextAfter: Nullable<string>;
}

/** Why the rest is not sent. The first three count webhooks, the other three count webhook and destination pairs. */
export interface RouteForwardLeftOut {
    /** The signature did not verify, so the request is not known to come from its provider. Never forwarded. */
    unverified: number;

    /** The route matches, and an earlier route with `stopOnMatch` takes the webhook first. */
    stoppedEarlier: number;

    /** Its endpoint's repeat filter held it back as it arrived: the request it repeats is the one to send. */
    repeated: number;

    /** The destination has already answered it. Always zero with `includeAlreadySent`. */
    alreadySent: number;

    /** It is queued for the destination or being sent there right now. */
    onTheirWay: number;

    /** It failed at the destination and waits among the dead letters. Redrive it there. */
    deadLettered: number;
}

/** `GET /api/v1/routes/:routeId/forwards/preview`. Nothing is sent and nothing is written. */
export interface RouteForwardPreview extends RouteForwardCounts {
    /** How many days a webhook is kept before retention deletes it. */
    keptForDays: number;

    /** When the oldest matching webhook looked at arrived. Null when none matches. */
    oldestReceivedAt: Nullable<IsoDateTime>;

    /** When the newest matching webhook looked at arrived. Null when none matches. */
    newestReceivedAt: Nullable<IsoDateTime>;
}

/** One forward of stored webhooks, and how far it has got. */
export interface RouteForward {
    id: UUID;
    routeId: UUID;

    /** Null once the route's row is gone. */
    routeName: Nullable<string>;

    from: Nullable<IsoDateTime>;
    to: IsoDateTime;
    includeAlreadySent: boolean;
    perMinute: number;

    /** How many webhooks it queued. */
    webhooks: number;

    /** How many deliveries it queued. Fixed when it started; {@link progress} says what became of them. */
    deliveries: number;

    /** When the last of them is due. Starts after an earlier forward to the same destinations has finished. */
    lastDueAt: IsoDateTime;

    progress: RouteForwardProgress;

    /** The identity user who started it. Null for a machine credential. */
    startedByUserId: Nullable<UUID>;

    /** Set when somebody stopped it: what had not been sent is cancelled. */
    stoppedAt: Nullable<IsoDateTime>;
    stoppedByUserId: Nullable<UUID>;

    createdAt: IsoDateTime;
}

/** A forward's deliveries by the state they are in now. Old ones leave these counts as retention removes them. */
export interface RouteForwardProgress {
    /** Queued or being sent. Zero when the forward has finished. */
    waiting: number;
    delivered: number;
    deadLettered: number;
    cancelled: number;
}

/** `POST /api/v1/routes/:routeId/forwards`. */
export interface StartRouteForwardResult {
    forward: RouteForward;

    /** Counted again when it started, so it can differ from a preview taken earlier. */
    counts: RouteForwardCounts;
}

/** `GET /api/v1/routes/:routeId/forwards`. The latest first, at most twenty. */
export interface RouteForwardsList {
    items: RouteForward[];
}
