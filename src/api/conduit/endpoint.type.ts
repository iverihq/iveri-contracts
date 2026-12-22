import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { RepeatFilter } from './repeat-filter.type.js';

/**
 * One endpoint on the wire.
 *
 * Carries `hasSigningSecret`, never the secret. Not a masked value, not a last-four hint — the
 * field simply does not exist, so no future change can accidentally start populating it.
 */
export interface Endpoint {
    id: UUID;
    name: string;
    description: Nullable<string>;

    /** The path segment providers post to. */
    ingressToken: string;

    /**
     * Path to register with the provider. Relative on purpose — the public origin is a tunnel or
     * a load balancer this service cannot see, so the caller prepends its own.
     */
    ingressPath: string;

    providerKey: Nullable<string>;

    /** Whether a signing secret is configured. The secret itself is never returned. */
    hasSigningSecret: boolean;

    /** Whether a handshake verify token is configured. */
    hasVerifyToken: boolean;

    /** How a webhook sent again is recognised and passed on once. Null when every one is passed on. */
    repeatFilter: Nullable<RepeatFilter>;

    /** Inactive endpoints answer 410 Gone. */
    isActive: boolean;

    /** When the last webhook was accepted, to the minute. Handshakes and refused signatures are not counted. */
    lastReceivedAt: Nullable<IsoDateTime>;

    /** After how many hours without a webhook it counts as silent. Null when nobody asked to be told. */
    quietAfterHours: Nullable<number>;

    /**
     * Since when nothing has arrived, set only once that is longer than {@link quietAfterHours}. The last webhook, or
     * when the alarm was set or the endpoint turned on again if that is later. Always null while inactive.
     */
    quietSince: Nullable<IsoDateTime>;

    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

/**
 * `GET /api/v1/endpoint`. Offset-paginated, unlike captures: endpoints are a small, slow-moving
 * collection a customer renders as numbered pages.
 */
export type EndpointsPage = Paginated<Endpoint>;

/** `POST /api/v1/endpoint`. */
export interface CreateEndpointBody {
    name: string;
    description?: Nullable<string>;
    providerKey?: Nullable<string>;
    signingSecret?: Nullable<string>;
    verifyToken?: Nullable<string>;
    repeatFilter?: Nullable<RepeatFilter>;

    /** From 1 to `MAX_QUIET_AFTER_HOURS`. */
    quietAfterHours?: Nullable<number>;
}

/**
 * `PATCH /api/v1/endpoint/:id`.
 *
 * **Secret fields have three states, not two.** Omitting one leaves the stored secret untouched;
 * sending `null` deletes it. A form must therefore never send `''` or `null` where the user
 * meant "I did not change this" — that silently wipes a working signing secret, and the next
 * webhook verifies as `MISSING_SECRET` with nothing to say why.
 */
export interface UpdateEndpointBody {
    name?: string;
    description?: Nullable<string>;
    providerKey?: Nullable<string>;
    signingSecret?: Nullable<string>;
    verifyToken?: Nullable<string>;

    /** Omitted, it stays as it is; `null` turns it off; an object replaces it whole. */
    repeatFilter?: Nullable<RepeatFilter>;

    /** Omitted, it stays as it is; `null` turns the alarm off. */
    quietAfterHours?: Nullable<number>;
    isActive?: boolean;
}

/** Query for `GET /api/v1/endpoint`. */
export interface GetEndpointsQuery {
    limit?: number;
    offset?: number;
    /**
     * Case-insensitive partial match on the endpoint name.
     *
     * The panel renders endpoints as a filter dropdown, which takes one page — so past that page a
     * workspace cannot select the rest at all, and a `<select>` holding the first hundred names
     * looks exactly like one holding every name. `%` and `_` are matched literally rather than as
     * wildcards, so a search matches what the operator typed.
     */
    search?: string;

    /** Only endpoints that have gone silent. */
    isQuiet?: boolean;
}
