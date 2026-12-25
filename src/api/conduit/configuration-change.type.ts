import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ConfigurationAction } from './configuration-action.enum.js';
import type { ConfigurationSubject } from './configuration-subject.enum.js';

/** One change somebody made to what Conduit does with a company's webhooks and sends. */
export interface ConfigurationChange {
    id: UUID;
    subject: ConfigurationSubject;

    /** It may have been deleted since. */
    subjectId: UUID;

    /** Its name after the change. */
    subjectName: string;

    action: ConfigurationAction;

    /** What differs after an `updated`. Empty for every other action. */
    fields: ConfigurationFieldChange[];

    /** Null when a program made the change with a key of its own. */
    changedByUserId: Nullable<UUID>;
    changedAt: IsoDateTime;
}

/**
 * One field that is not what it was, by the name it has in the subject's own response, or `signingSecret`, `verifyToken`,
 * `headers` or `credentials` for what no response holds.
 */
export interface ConfigurationFieldChange {
    field: string;

    /**
     * Whether {@link from} and {@link to} hold the values. False for everything that can carry a secret, addresses
     * included, and for whatever is not one short value.
     */
    isValueKept: boolean;
    from: Nullable<ConfigurationFieldValue>;
    to: Nullable<ConfigurationFieldValue>;
}

export type ConfigurationFieldValue = string | number | boolean;

/**
 * `GET /api/v1/configuration-changes`: the latest first.
 *
 * Needs the `read` permission of endpoints, providers, destinations, routes, connectors and connections, because the list
 * names every one of them.
 */
export interface ConfigurationChangesQuery {
    subject?: ConfigurationSubject;

    /** Of one endpoint, destination or other subject. */
    subjectId?: UUID;
    limit?: number;

    /** `nextCursor` of the page before. */
    after?: string;
}

export type ConfigurationChangesPage = CursorPage<ConfigurationChange>;

/**
 * `POST /api/v1/configuration-changes/programs/:programId/created` and `/stopped`, answered with a 204.
 *
 * Identity keeps a program's key, so whoever makes or stops one there tells Conduit, with the person's own token. Told
 * twice, it is recorded once.
 */
export interface RecordProgramChangeBody {
    name: string;
}
