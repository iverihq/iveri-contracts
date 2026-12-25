import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ChatImage } from './chat-attachment.type.js';
import type { ChatConversationKind } from './chat-conversation-kind.enum.js';
import type { ChatMessageKind } from './chat-message-kind.enum.js';
import type { ChatPinnedMessage } from './chat-message.type.js';
import type { ChatParticipantRole } from './chat-participant-role.enum.js';
import type { ChatParticipantStatus } from './chat-participant-status.enum.js';
import type { ChatPersonCard } from './chat-person.type.js';
import type { ChatRefusal } from './chat-refusal.enum.js';
import type { ChatScheduledSummary } from './chat-scheduled-message.type.js';
import type { ChatStatusLine } from './chat-status-line.type.js';

/** What an embedded conversation is about, in the product that opened it. */
export interface ChatContext {
    /** The product's own name for itself: `taxi`, `social`, `commerce`. */
    product: string;
    /** What in that product: `ride`, `direct`, `order`. */
    type: string;
    /** The product's own id for it. */
    id: string;
    /** Where the product shows it, relative to the product's own site or app. */
    link: Nullable<{ web: Nullable<string>; app: Nullable<string> }>;
}

export interface ChatLastMessagePreview {
    seq: number;
    kind: ChatMessageKind;
    /** Null when deleted, and for a system notice, whose key is given instead. */
    excerpt: Nullable<string>;
    systemKey: Nullable<string>;
    /**
     * A system notice's variables, as on the message itself (`{ actor, name, title, role }`), so an inbox row
     * can say "Nino created the group" rather than a sentence with holes. Null for anything but a notice.
     */
    systemVariables: Nullable<Record<string, string>>;
    senderName: Nullable<string>;
    /** The sender deleted their Baasi account, so `senderName` is empty; see {@link ChatPersonCard.isErased}. */
    senderIsErased: boolean;
    isOwn: boolean;
    isDeleted: boolean;
    sentAt: IsoDateTime;
}

/** What I started writing in a conversation and have not sent, kept for me on every device I use. */
export interface ChatDraft {
    text: string;
    updatedAt: IsoDateTime;
}

/** One row of an inbox. */
export interface ChatConversationSummary {
    id: UUID;
    kind: ChatConversationKind;
    /** A group's title, the other person's name in a one-to-one, the product's title in a context. */
    title: string;
    /** A line under the title, set by a product for a context conversation. */
    subtitle: Nullable<string>;
    avatar: Nullable<ChatImage>;
    /**
     * The other person in a one-to-one conversation, and in a product's conversation that holds two people and
     * is not a group.
     */
    other: Nullable<ChatPersonCard>;
    /**
     * A conversation of many: a Baasi group, or a product's conversation opened with `isGroup`. It is drawn under
     * its own title and never under one member's name, however many people are in it.
     */
    isGroup: boolean;
    /**
     * My notes to myself: a one-to-one conversation with nobody else in it, so `other` is null and a client draws it
     * under its own words for it. Absent from a chat-api older than notes, which has none.
     */
    isSelf?: boolean;
    /**
     * How many people are waiting for a group's owner or admin to let them in, told only to its owners and admins.
     * Zero for everybody else; absent from a chat-api older than join requests.
     */
    joinRequestCount?: number;
    context: Nullable<ChatContext>;
    memberCount: number;
    lastMessage: Nullable<ChatLastMessagePreview>;
    lastSeq: number;
    unreadCount: number;
    /** Unread messages that name me with `@`, stopping at 99 like the unread count. */
    unreadMentionCount: number;
    /** Waiting for me to accept it. */
    isRequest: boolean;
    mutedUntil: Nullable<IsoDateTime>;
    isPinned: boolean;
    isArchived: boolean;
    /**
     * I marked it unread to come back to it: drawn as unread however many messages I have read, until I open it
     * (reading it clears the mark). Absent from a chat-api older than the mark, which reads as not marked.
     */
    isMarkedUnread?: boolean;
    /**
     * What I started writing here and have not sent, seen only by me. Sending a message clears it. Absent from a
     * chat-api older than drafts, which reads as none.
     */
    draft?: Nullable<ChatDraft>;
    /**
     * What I have scheduled here, seen only by me. Null with nothing scheduled; absent from a chat-api older than
     * scheduled messages, which reads as none.
     */
    scheduled?: Nullable<ChatScheduledSummary>;
    /**
     * The folders I put this conversation in, seen only by me. Absent from a chat-api older than folders, and
     * wherever there are none: a product's own conversations.
     */
    folderIds?: UUID[];
    /** A group where only its owners and admins write. Everybody else reads, reacts and joins its calls. */
    onlyAdminsCanSend: boolean;
    /** Whether I can send here now. When false, `refusal` says why. */
    canSend: boolean;
    refusal: Nullable<ChatRefusal>;
    /**
     * Whether I can call here now: the same people who may send, in a conversation that takes calls. A group takes
     * none yet, and a product's conversation only while the product allows it.
     */
    canCall: boolean;
    updatedAt: IsoDateTime;
}

export interface ChatParticipant {
    userId: UUID;
    /** The name this conversation shows, which a product may set, or the reader's own name for a contact. */
    displayName: string;
    /** See {@link ChatPersonCard.profileName}: a mention is written with this name when it is present. */
    profileName?: string;
    /** A product's label: "Driver", "Shop". */
    label: Nullable<string>;
    handle: Nullable<string>;
    avatar: Nullable<ChatImage>;
    role: ChatParticipantRole;
    status: ChatParticipantStatus;
    /** Up to where they have read. Null while a request is unanswered or when they hide read state. */
    lastReadSeq: Nullable<number>;
    lastActiveAt: Nullable<IsoDateTime>;
    /** See {@link ChatPersonCard.statusLine}. */
    statusLine?: Nullable<ChatStatusLine>;
    isMe: boolean;
    /**
     * They deleted their Baasi account: their name and photograph are gone, so `displayName` is empty and a client says
     * "Deleted account" in its own words. Never true of an outside app's user, whose app may bring the same id back.
     */
    isErased: boolean;
}

export interface ChatConversation extends ChatConversationSummary {
    participants: ChatParticipant[];
    myRole: ChatParticipantRole;
    myLastReadSeq: number;
    writableUntil: Nullable<IsoDateTime>;
    closedAt: Nullable<IsoDateTime>;
    /**
     * The code of the group's oldest invitation link that still lets people in, shown to its owner and admins. Null
     * when none does. `GET /conversations/:conversationId/invite-links` lists them all.
     */
    inviteCode: Nullable<string>;
    /** What a group is for, written by its owners and admins. Null when nobody wrote one, and outside groups. */
    description: Nullable<string>;
    /**
     * Whether somebody who opens a group's invitation link waits for its owner or an admin to let them in. Absent from
     * a chat-api older than join requests, where a link always joins.
     */
    joinApproval?: boolean;
    /** The pinned messages I can see, the latest pinned first, at most `CHAT_PINNED_MESSAGE_LIMIT`. */
    pinnedMessages: ChatPinnedMessage[];
    /** Whether I may pin and unpin messages here: a group's owners and admins, anybody who may send elsewhere. */
    canPinMessages: boolean;
}

export interface ChatInboxPage {
    conversations: ChatConversationSummary[];
    /** Pass back as `cursor` for the next page. */
    nextCursor: Nullable<string>;
}

/** What `GET /conversations` can be narrowed to. */
export type ChatInboxFolder = 'inbox' | 'requests' | 'archived';

/**
 * Exactly one of the two. Inside an outside app that lets its users start conversations, a person names the
 * other by the app's own id for them, since that is the only id the app knows.
 */
export interface StartDirectChatRequest {
    userId?: UUID;
    externalUserId?: string;
}

/** Exactly one of the two lists, as with {@link StartDirectChatRequest}. */
export interface CreateGroupChatRequest {
    title: string;
    memberUserIds?: UUID[];
    memberExternalIds?: string[];
}

export interface UpdateGroupChatRequest {
    title?: string;
    /** An uploaded photo attachment. `null` removes the photograph. */
    avatarAttachmentId?: Nullable<UUID>;
    /** `null` or an empty text removes it. At most `CHAT_GROUP_DESCRIPTION_MAX_LENGTH` characters. */
    description?: Nullable<string>;
    onlyAdminsCanSend?: boolean;
    /** Turning it off leaves the people already waiting where they are, to be let in or turned down. */
    joinApproval?: boolean;
}

/** Somebody who opened a group's invitation link and waits to be let in, as its owners and admins see them. */
export interface ChatJoinRequest {
    person: ChatPersonCard;
    askedAt: IsoDateTime;
}

/** Exactly one of the two lists, as with {@link StartDirectChatRequest}. */
export interface AddChatMembersRequest {
    userIds?: UUID[];
    externalUserIds?: string[];
}

export interface UpdateChatMemberRequest {
    role: ChatParticipantRole;
}

/** My own settings for one conversation. */
export interface UpdateMyChatSettingsRequest {
    /** `null` unmutes. A date far in the future mutes until unmuted. */
    mutedUntil?: Nullable<IsoDateTime>;
    isPinned?: boolean;
    isArchived?: boolean;
    /** `true` marks the conversation unread; `false` takes the mark away. Reading it takes the mark away too. */
    isMarkedUnread?: boolean;
    /**
     * Keeps what I am writing, at most `CHAT_MESSAGE_MAX_LENGTH`. `null`, or text that is only blank, clears it; the
     * last device to save wins.
     */
    draft?: Nullable<string>;
}

/**
 * `POST /conversations/:id/typing`. The body is optional: no body, or `isTyping` absent, means started. A stop clears
 * the server's start throttle, so the next start is passed on at once.
 */
export interface ChatTypingRequest {
    isTyping?: boolean;
}

export interface ChatTypingResponse {
    accepted: boolean;
}
