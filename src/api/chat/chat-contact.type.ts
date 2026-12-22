import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ChatConversationKind } from './chat-conversation-kind.enum.js';
import type { ChatPersonCard } from './chat-person.type.js';

export interface ChatContact {
    person: ChatPersonCard;
    addedAt: IsoDateTime;
}

export interface AddChatContactRequest {
    userId: UUID;
}

/**
 * My own name for a contact (`PUT /contacts/:userId/name`), seen by nobody else. Null gives them back their own.
 * It goes with the contact when I remove them.
 */
export interface SetChatContactNameRequest {
    name: Nullable<string>;
}

export interface ChatBlock {
    person: ChatPersonCard;
    blockedAt: IsoDateTime;
}

/** What an invitation code leads to, shown before accepting it. */
export interface ChatInvitationPreview {
    code: string;
    kind: ChatConversationKind;
    /** A person's invitation names them. */
    person: Nullable<ChatPersonCard>;
    /** A group's invitation names it. */
    groupTitle: Nullable<string>;
    memberCount: Nullable<number>;
    /** A group's owners and admins let people in one by one: accepting asks them. Absent reads as false. */
    needsApproval?: boolean;
    /** I asked to join this group and nobody has answered yet. Absent reads as false. */
    isWaiting?: boolean;
}

export interface AcceptChatInvitationResponse {
    /** Null when the group's owners and admins have to let me in first: I have asked, and I am waiting. */
    conversationId: Nullable<UUID>;
}

export interface ChatMessageSearchHit {
    conversationId: UUID;
    conversationTitle: string;
    /** Found in my notes to myself, whose title is empty: a client uses its own words. Absent reads as false. */
    isSelf?: boolean;
    messageId: UUID;
    seq: number;
    senderName: Nullable<string>;
    excerpt: string;
    sentAt: IsoDateTime;
}
