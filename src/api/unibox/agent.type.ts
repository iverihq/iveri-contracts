import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/**
 * Somebody in the company who can work the inbox, named for a picker: assign a conversation, add a team member.
 *
 * **Unibox stores no names.** `unibox-api` asks identity, under its operator-workspace key naming the company, for the
 * active members whose roles grant `unibox:conversation:read`, and passes on the public half only: a name and a photo,
 * never an email or a role. An agent assigning a conversation therefore needs no `user:read`, which is the company's
 * staff directory with everybody's email in it.
 */
export interface UniboxAgent {
    /** The identity user id a team's `memberUserIds` and a conversation's `assigneeUserId` hold. */
    userId: UUID;

    /** Composed by identity: `firstName lastName`, or the email's local part when no name is set. */
    displayName: string;

    avatarUrl: Nullable<string>;
}

/**
 * `GET /api/v1/agents`, ordered by name, behind `unibox:conversation:read`.
 *
 * An id a team or a conversation holds that is not in `items` belongs to somebody who has left the company or can no
 * longer work the inbox, and a client says so ("former agent") rather than printing the id — **but only when
 * `isComplete`**. A company with more agents than one answer carries is cut short, and then an unknown id is simply
 * not named.
 */
export interface UniboxAgents {
    items: UniboxAgent[];

    /** False when the company has more agents than `unibox-api` reads in one answer. */
    isComplete: boolean;
}
