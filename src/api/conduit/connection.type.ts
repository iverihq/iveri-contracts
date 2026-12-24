import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ConnectionPause } from './connection-pause.type.js';
import type { ConnectionVerificationVerdict } from './connection-verification-verdict.enum.js';
import type { ConnectorAuthType } from './connector-auth-type.enum.js';

/**
 * One tenant's configured instance of a connector: the credentials and the account details that
 * turn a manifest into something that can actually send.
 *
 * The split is the reason a manifest can ship in the binary. A connector says "WhatsApp Cloud
 * lives at graph.facebook.com and authenticates with a bearer token"; a connection says "and
 * *this* is our token, for *this* phone number". One is ours and identical for everybody; the
 * other is the customer's and is the single most sensitive thing this service holds.
 *
 * **No endpoint of this API returns a credential value**, in any form — not masked, not
 * truncated, not a length. `credentialNames` answers the only question an operator has, which is
 * whether something is configured. Same control as a destination's headers and an endpoint's
 * signing secret, for the same reason: §11 says one leak ends the company.
 */
export interface Connection {
    id: UUID;

    /** Stable identifier a dispatch names instead of an id, so callers can be configured by name. */
    key: string;

    name: string;
    description: Nullable<string>;

    /** The manifest this connection instantiates. Built-in or tenant-defined. */
    connectorKey: string;

    /** Sorted. **The values are never returned by any endpoint of this API.** */
    credentialNames: string[];

    /**
     * Non-secret values filling `{placeholders}` in an operation path — a phone number id, an
     * account id, an API version.
     *
     * Deliberately separate from credentials rather than one map with a secrecy flag: a flag is
     * a thing somebody sets wrong once, and the failure mode is a token in a response body.
     * Variables are returned in full because they are the part an operator needs to check.
     */
    variables: Record<string, string>;

    /**
     * When the cached OAuth access token stops being usable, or null when there is none —
     * either because the connector authenticates statically or because nothing has fetched one
     * yet.
     *
     * The expiry is returned, the token is not. It is what makes "why is this connection
     * failing" answerable without exposing anything.
     */
    accessTokenExpiresAt: Nullable<IsoDateTime>;

    /**
     * Why the last authentication attempt failed, or null when the last one worked.
     *
     * A refresh token that a provider has revoked is the most common real failure on this
     * aggregate, and it is invisible otherwise: dispatches simply dead-letter with a 401 and
     * nothing points at the connection.
     */
    lastAuthError: Nullable<string>;

    /**
     * The person this connection belongs to, or null for a company's connection.
     *
     * A person's connection is made by a consent flow started for them, and it shares its key and
     * connector with the company connection it was started from, whose app credentials it borrows.
     * It holds a token only that person could grant — their own Slack, for their own status — so
     * **only that person, or a service acting on their behalf, can dispatch through it**: a
     * dispatch reaches it by naming the key and `onBehalfOfUserId`, and no other way.
     */
    ownerUserId: Nullable<UUID>;

    /**
     * When a consent flow last finished on this connection, or null when none has.
     *
     * For an `oauth2-authorization-code` connector this is the difference between configured and
     * usable: the client id and secret are typed in, the token is only ever granted.
     */
    connectedAt: Nullable<IsoDateTime>;

    /**
     * Until when the signing secret this connection's last rotation replaced still signs beside the
     * new one, or null when only one secret signs.
     *
     * Only an `hmac-signature` connection ever has one, and only after an update that replaced its
     * `secret` with {@link UpdateConnectionBody.previousSigningSecretValidForSeconds}. Null once that
     * moment has passed, so a reader never has to compare it with the clock.
     */
    previousSigningSecretExpiresAt: Nullable<IsoDateTime>;

    /** Stops *new* dispatches being accepted. Does not cancel ones already queued. See {@link pause} to hold them. */
    isActive: boolean;

    /**
     * Set while dispatches through this connection are held: they are still accepted and queued, and nothing is sent until
     * it is resumed. Null when they go out, and always null on a person's own connection, which is held together with the
     * company's.
     */
    pause: Nullable<ConnectionPause>;

    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

/**
 * Query for `GET /api/v1/connections`.
 *
 * `ownerUserId` lists one person's own connections — how a product learns whether somebody has
 * connected. Absent lists every connection, a company's and every person's.
 */
export interface GetConnectionsQuery {
    limit?: number;
    offset?: number;
    search?: Nullable<string>;
    ownerUserId?: Nullable<UUID>;
}

/** `GET /api/v1/connections`. Offset-paginated — a small, slow-moving collection. */
export interface ConnectionsPage {
    items: Connection[];
    total: number;
    limit: number;
    offset: number;
}

/** `POST /api/v1/connections`. */
export interface CreateConnectionBody {
    key: string;
    name: string;
    description?: Nullable<string>;
    connectorKey: string;

    /**
     * Secrets this connection authenticates with. **Stored encrypted and never returned.**
     *
     * Which names are expected depends on the connector's auth type: an `API_KEY_HEADER`
     * manifest names its own, an OAuth one wants `clientId`/`clientSecret` and, for the refresh
     * grant, `refreshToken`. An authorization-code connection is given `clientId`/`clientSecret`
     * here and receives its tokens through the consent flow. A JWT bearer one wants `clientEmail`,
     * `privateKey` and optionally `privateKeyId`, the fields of a service account's key file.
     */
    credentials: Record<string, string>;

    variables?: Nullable<Record<string, string>>;
}

/**
 * `PATCH /api/v1/connections/:id`.
 *
 * **`credentials` has three states, not two.** Omitting it leaves the stored map untouched,
 * `null` clears it, an object replaces it wholesale. A form that sends `{}` meaning "unchanged"
 * deletes the customer's token, and the symptom is every dispatch dead-lettering on a 401.
 *
 * Replacing credentials also discards the cached access token: a token minted from the old
 * client secret is not evidence that the new one works, and keeping it would hide a typo until
 * the token happened to expire.
 */
export interface UpdateConnectionBody {
    name?: string;
    description?: Nullable<string>;
    credentials?: Nullable<Record<string, string>>;
    variables?: Nullable<Record<string, string>>;
    isActive?: boolean;

    /**
     * Keeps the `secret` this update replaces signing beside the new one for this many seconds,
     * 1 to `MAX_SIGNING_SECRET_OVERLAP_SECONDS`. **`hmac-signature` connections only**, and
     * only with a `credentials` object that changes the `secret`; anything else is refused.
     *
     * Omitted, the replaced secret stops signing at once, as it always has. A receiver still
     * checking the old secret then refuses every request until it is updated, and those requests
     * dead-letter on the 4xx. With an overlap, every request carries a `v1` for each secret, so a
     * receiver holding either accepts it.
     *
     * **At most two secrets sign at once.** Rotating again during an overlap keeps the secret this
     * update replaces and drops the older one. Ending an overlap early is
     * `DELETE /api/v1/connections/:id/previous-signing-secret`.
     */
    previousSigningSecretValidForSeconds?: number;
}

/**
 * `POST /api/v1/connections/:id/verify`.
 *
 * Takes no body. Everything the check needs is already on the connection and its connector's
 * manifest, and a field a caller could send would be a field that changes what is verified —
 * which is the opposite of the point.
 */
export interface ConnectionVerification {
    verdict: ConnectionVerificationVerdict;

    /**
     * The auth type the verdict was reached under, so a client can explain it without fetching
     * the connector.
     *
     * A reader needs this to say *why* a verdict is as weak as it is — "nothing to check" and
     * "cannot be checked without sending something real" are different sentences, and which one
     * applies is a property of the connector rather than of the connection.
     */
    authType: ConnectorAuthType;

    /**
     * What the provider or the configuration said, when there is something to pass on.
     *
     * **Never a credential, in whole or in part.** It carries a token endpoint's error code, a
     * missing credential's name, or a timeout — the same things `lastAuthError` holds, and the
     * same rule applies: no endpoint returns a credential value in any form, not masked, not
     * truncated, not a length.
     */
    detail: Nullable<string>;

    /** When the check ran. A client showing a stale verdict should say how stale. */
    checkedAt: IsoDateTime;
}
