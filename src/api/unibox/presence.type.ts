import type { UUID } from '../../type/uuid.type.js';

import type { PresenceState } from './presence-state.enum.js';
import type { RealtimeErrorMessage } from './realtime.type.js';

/** How often a client repeats what it announced, while it is still true. */
export const PRESENCE_REPEAT_SECONDS = 20;

/** After how long without a repeat a listener stops showing somebody. */
export const PRESENCE_EXPIRES_SECONDS = 45;

/** How long after the last key somebody still counts as writing. */
export const PRESENCE_WRITING_SECONDS = 5;

/**
 * What a client sends as `REALTIME_CLIENT_EVENT.PRESENCE`.
 *
 * Only for a conversation the socket watches (`INVALID_SUBSCRIPTION` otherwise) and only from a signed-in person
 * (`FORBIDDEN` otherwise). A socket is in one conversation at a time: announcing another leaves the first.
 */
export interface RealtimePresenceRequest {
    conversationId: UUID;
    state: PresenceState;
}

/**
 * What the others in the conversation receive as `REALTIME_SERVER_EVENT.PRESENCE`. Stored nowhere.
 *
 * One person may be there twice, in two tabs: a listener keeps them apart by `presenceId` and names the person once.
 */
export interface ConversationPresenceMessage {
    conversationId: UUID;

    /** This visit, for as long as the socket lives. Says nothing about the person. */
    presenceId: string;

    /** Whom a client names from `GET /agents`. */
    userId: UUID;

    state: PresenceState;
}

/** The answer to a client's presence. */
export type RealtimePresenceAck =
    | {
          ok: true;
          /** Everybody else there now, so somebody who has just arrived need not wait for a repeat. Empty on `left`. */
          others: ConversationPresenceMessage[];
      }
    | { ok: false; message: RealtimeErrorMessage };
