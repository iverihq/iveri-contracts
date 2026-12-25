import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/**
 * One of a group's invitation links, as its owners and admins see it. All of them see every link, whoever made it, and
 * members see none. A closed link is gone from the list, and nobody comes in by it from that moment.
 */
export interface ChatInviteLink {
    id: UUID;
    /** What goes at the end of the link's address. Whoever holds it can come in, so it belongs in no log. */
    code: string;
    /** What its makers call it, to tell it from the others. Only they see it. */
    name: Nullable<string>;
    createdAt: IsoDateTime;
    /** From this moment it lets nobody in. Null while it has no end. */
    expiresAt: Nullable<IsoDateTime>;
    /** How many people it lets in. Null while it has no limit. */
    maxUses: Nullable<number>;
    /** How many times somebody came in by it since `createdAt`: a number, never who. */
    joinedCount: number;
    /** How many wait to be let in after opening it. Each holds one of `maxUses` until they are answered. */
    waitingCount: number;
    /** False once its end has passed or its places are taken. It stays listed until somebody closes it. */
    isUsable: boolean;
}

/** `POST /conversations/:conversationId/invite-links`. With nothing named it works until it is closed. */
export interface CreateChatInviteLinkRequest {
    /** Trimmed, at most `CHAT_INVITE_LINK_NAME_MAX_LENGTH` characters. Null or empty is no name. */
    name?: Nullable<string>;
    /** Whole hours from now, 1 to `CHAT_INVITE_LINK_MAX_HOURS`: a length, so a wrong clock on a phone changes nothing. */
    expiresInHours?: Nullable<number>;
    /** 1 to `CHAT_INVITE_LINK_MAX_USES`. */
    maxUses?: Nullable<number>;
}
