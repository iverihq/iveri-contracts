import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ChatImage } from './chat-attachment.type.js';
import type { ChatGroupAddPolicy } from './chat-group-add-policy.enum.js';
import type { ChatPersonStatus } from './chat-person-status.enum.js';
import type { ChatStatusLine } from './chat-status-line.type.js';

/** Somebody as another person sees them. Nothing here is an email address or a phone number. */
export interface ChatPersonCard {
    userId: UUID;
    /** The id an outside app knows this person by. Null for everybody signed in through Iveri. */
    externalId: Nullable<string>;
    /** What the reader sees them by: the reader's own name for them when they gave one, otherwise their own. */
    displayName: string;
    /**
     * What they call themselves, only when `displayName` is the name the reader gave them. Nobody but the reader ever
     * sees that name, so text others will read, a mention above all, has to use this one.
     */
    profileName?: string;
    /** Only in the Baasi network. A person inside a product has none. */
    handle: Nullable<string>;
    avatar: Nullable<ChatImage>;
    /** Null when they hide it, or when the reader shares no conversation with them. */
    lastActiveAt: Nullable<IsoDateTime>;
    /**
     * What they say they are doing now, only to somebody they share a conversation with that both have accepted, and
     * never across a block. Null or absent reads as none.
     */
    statusLine?: Nullable<ChatStatusLine>;
    /** What they wrote about themselves. Only `GET /people/:userId` says it; absent anywhere else, or null for nothing. */
    bio?: Nullable<string>;
    /**
     * They deleted their Baasi account: their name and photograph are gone, so `displayName` is empty and a client says
     * "Deleted account" in its own words. Never true of an outside app's user, whose app may bring the same id back.
     */
    isErased: boolean;
}

export interface ChatSettings {
    /** Whether people who share a conversation with me can see when I was last active. */
    showLastActive: boolean;
    /** Whether my read state is shown in one-to-one conversations. */
    sendReadReceipts: boolean;
    /** Who may put me straight into a group; anybody else's group reaches me as a request. */
    groupAdds: ChatGroupAddPolicy;
}

/** The signed-in person's own profile. */
export interface ChatProfile {
    userId: UUID;
    /** The id an outside app knows me by. Null for everybody signed in through Iveri. */
    externalId: Nullable<string>;
    /** True in the Baasi tenant. Elsewhere a person only uses conversations their product opened. */
    isNetwork: boolean;
    /** False until a Baasi person has chosen a handle and a name. */
    hasProfile: boolean;
    handle: Nullable<string>;
    displayName: Nullable<string>;
    bio: Nullable<string>;
    avatar: Nullable<ChatImage>;
    status: ChatPersonStatus;
    /** Set while suspended or banned, translated by the client. */
    sanctionReasonKey: Nullable<string>;
    suspendedUntil: Nullable<IsoDateTime>;
    settings: ChatSettings;
    /** Mine as it stands now: one whose time has passed is null. Absent from a chat-api older than status lines. */
    statusLine?: Nullable<ChatStatusLine>;
    /** The personal invitation code, which anybody can use to start a conversation with me. */
    inviteCode: Nullable<string>;
}

export interface CreateChatProfileRequest {
    handle: string;
    displayName: string;
}

export interface UpdateChatProfileRequest {
    handle?: string;
    displayName?: string;
    bio?: Nullable<string>;
    /** An uploaded photo attachment. `null` removes the photograph. */
    avatarAttachmentId?: Nullable<UUID>;
    settings?: Partial<ChatSettings>;
}
