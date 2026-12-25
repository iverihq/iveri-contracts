import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/**
 * One of a company's own programs: an API key of identity's that may send through Conduit, and at most read what was sent.
 *
 * `conduit-tenant-admin-bff` serves these from identity's keys. A key with any other set of permissions belongs to
 * something else and is never one of them.
 */
export interface Program {
    id: UUID;
    name: string;

    /** The beginning of the key, to tell one from another. It cannot be used as one. */
    displayKey: string;

    /** Whether it may read what the company sent. */
    canReadSends: boolean;

    /** Null when a program made it with a key of its own. */
    createdByUserId: Nullable<UUID>;
    createdAt: IsoDateTime;
    lastUsedAt: Nullable<IsoDateTime>;
    expiresAt: Nullable<IsoDateTime>;

    /** Set once its key was stopped, which cannot be undone. */
    stoppedAt: Nullable<IsoDateTime>;
}

/** `GET /api/v1/programs`: all of them, the newest first, stopped ones included. */
export interface ProgramsList {
    items: Program[];
}

/** `POST /api/v1/programs`. The permissions follow from {@link canReadSends}; a body that names any is refused. */
export interface CreateProgramBody {
    name: string;
    canReadSends: boolean;
}

/** The answer to it, and the only one that ever holds the key. */
export interface CreatedProgram {
    program: Program;
    key: string;
}

/** `DELETE /api/v1/programs/:programId`. Sent again for one already stopped, it stops nothing and only writes what is missing. */
export interface StoppedProgram {
    program: Program;

    /** False when the key is stopped and the log of changes could not be told, several times over. */
    isLogged: boolean;
}
