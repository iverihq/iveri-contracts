import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ChatAttachment, ChatImage } from './chat-attachment.type.js';
import type { ChatChecklist, CreateChatChecklistRequest } from './chat-checklist.type.js';
import type { ChatConversationSummary } from './chat-conversation.type.js';
import type { ChatEvent, CreateChatEventRequest } from './chat-event.type.js';
import type { ChatMessageKind } from './chat-message-kind.enum.js';
import type { ChatRefusal } from './chat-refusal.enum.js';
import type { ChatSharedContact } from './chat-shared-contact.type.js';
import type { ChatVoiceState } from './chat-voice-state.type.js';

export interface ChatMessageSender {
    userId: UUID;
    /** The name this conversation shows: a product's label for an embedded one. */
    displayName: string;
    avatar: Nullable<ChatImage>;
    /**
     * They deleted their Baasi account: their name and photograph are gone, so `displayName` is empty and a client says
     * "Deleted account" in its own words. Never true of an outside app's user, whose app may bring the same id back.
     */
    isErased: boolean;
}

/** The message a reply points at, enough to draw the quote above it. */
export interface ChatReplyPreview {
    id: UUID;
    seq: number;
    senderName: Nullable<string>;
    /** The sender deleted their Baasi account, so `senderName` is empty; see {@link ChatMessageSender.isErased}. */
    senderIsErased: boolean;
    kind: ChatMessageKind;
    excerpt: Nullable<string>;
    isDeleted: boolean;
}

/** Somebody a message names with `@`, under the name this conversation shows them by. */
export interface ChatMention {
    userId: UUID;
    displayName: string;
}

/** One answer of a poll, as one reader sees it. */
export interface ChatPollOption {
    /** Its place in the poll, from 0. A vote names answers by it. */
    index: number;
    text: string;
    voteCount: number;
    isMine: boolean;
}

/** A poll in a group. The question is the message's `body`. */
export interface ChatPoll {
    options: ChatPollOption[];
    /** Whether somebody may choose more than one answer. */
    allowsMultiple: boolean;
    /** Nobody, its author included, can see who chose what: only the counts. Chosen when the poll is made. */
    isAnonymous: boolean;
    /** How many people have voted, each counted once however many answers they chose. */
    voterCount: number;
    /** Set once its author, or a group owner or admin, closed it. A closed poll keeps its votes and takes no more. */
    closedAt: Nullable<IsoDateTime>;
    /** Whether this reader may close it: its author while it is open, or a group owner or admin. */
    canClose: boolean;
}

export interface ChatReactionSummary {
    emoji: string;
    count: number;
    isMine: boolean;
}

export interface ChatMessage {
    id: UUID;
    conversationId: UUID;
    /** Consecutive within a conversation, so "everything after 41" misses nothing. */
    seq: number;
    /** The client's own id for this message, so a retry is recognised. */
    clientMessageId: Nullable<UUID>;
    /** Null for a system notice. */
    sender: Nullable<ChatMessageSender>;
    kind: ChatMessageKind;
    /** Null once deleted for everyone, and for a system notice. */
    body: Nullable<string>;
    /** A system notice is a translation key with variables, never free text. */
    systemKey: Nullable<string>;
    systemVariables: Nullable<Record<string, string>>;
    replyTo: Nullable<ChatReplyPreview>;
    attachments: ChatAttachment[];
    reactions: ChatReactionSummary[];
    /**
     * The people this message names with `@`, each still in the conversation when it was sent. The body carries
     * `@` and the name as typed; a client draws each `@displayName` it finds here as a mention.
     */
    mentions: ChatMention[];
    /** A poll's answers and votes when `kind` is `poll` and it is not deleted, otherwise null. */
    poll: Nullable<ChatPoll>;
    /**
     * An event's time, place and answers when `kind` is `event` and it is not deleted, otherwise null. Absent from a
     * chat-api older than events, which has none.
     */
    event?: Nullable<ChatEvent>;
    /**
     * A shared list's things when `kind` is `checklist` and it is not deleted, otherwise null. Absent from a chat-api
     * older than shared lists, which has none.
     */
    checklist?: Nullable<ChatChecklist>;
    /**
     * The person passed on when `kind` is `contact` and it is not deleted, otherwise null. Absent from a chat-api older
     * than sent contacts, which has none.
     */
    contact?: Nullable<ChatSharedContact>;
    /**
     * Whether a voice note was listened to. Null for anything else, for a deleted one, in a product's conversation and for
     * a note sent before this was kept, and absent from a chat-api older than it: all of which say nothing either way.
     */
    voice?: Nullable<ChatVoiceState>;
    /**
     * Somebody forwarded it here from another conversation. Who first wrote it is never carried: the people here may
     * not know them, and they did not choose to speak here.
     */
    isForwarded: boolean;
    /** Set while the message is pinned at the top of its conversation. */
    pinnedAt: Nullable<IsoDateTime>;
    /**
     * I starred it to find again, which nobody else sees. Absent from a chat-api older than stars, which reads as not
     * starred.
     */
    isStarred?: boolean;
    /**
     * When I asked to be reminded about it, which nobody else sees; still set once that time has passed, until I say it
     * is done. Null for no reminder, and absent from a chat-api older than reminders.
     */
    remindAt?: Nullable<IsoDateTime>;
    isOwn: boolean;
    editedAt: Nullable<IsoDateTime>;
    isDeleted: boolean;
    sentAt: IsoDateTime;
}

/** A page of messages, oldest first. */
export interface ChatMessagePage {
    messages: ChatMessage[];
    /** Whether there is anything older than the first message on this page. */
    hasOlder: boolean;
    /** The conversation's newest sequence number when the page was read. */
    lastSeq: number;
}

export interface SendChatMessageRequest {
    /** Chosen by the client per message. A second send with the same id returns the first message. */
    clientMessageId: UUID;
    body?: Nullable<string>;
    replyToMessageId?: Nullable<UUID>;
    attachmentIds?: UUID[];
    /**
     * The people the body names with `@`. Anybody not present in the conversation is dropped, never refused, so a
     * name somebody left with does not fail the send. At most `CHAT_MENTIONS_PER_MESSAGE`.
     */
    mentionUserIds?: UUID[];
    /** A poll in a group people made themselves, with no body and no attachments. */
    poll?: CreateChatPollRequest;
    /** An event in a group people made themselves, with no body, no attachments and no poll. */
    event?: CreateChatEventRequest;
    /** A shared list in a conversation people made themselves, with none of the above but a reply. */
    checklist?: CreateChatChecklistRequest;
    /**
     * Pass this person on, in a conversation people made themselves, with none of the above but a reply. Somebody I could
     * find in People, or me.
     */
    contactUserId?: UUID;
}

/** A poll to send, in place of a body and attachments. */
export interface CreateChatPollRequest {
    /** At most `CHAT_POLL_QUESTION_MAX_LENGTH`. */
    question: string;
    /** `CHAT_POLL_MIN_OPTIONS` to `CHAT_POLL_MAX_OPTIONS` answers, each at most `CHAT_POLL_OPTION_MAX_LENGTH`, no two alike. */
    options: string[];
    allowsMultiple?: boolean;
    /** Defaults to true: nobody sees who chose what unless the author asks for it. */
    isAnonymous?: boolean;
}

/** A vote, replacing any earlier one. An empty list takes the vote back. */
export interface VoteChatPollRequest {
    /** The answers chosen, by `ChatPollOption.index`; one unless the poll allows several. */
    optionIndexes: number[];
}

/** Who chose each answer of a poll that is not anonymous. */
export interface ChatPollVoters {
    options: ChatPollOptionVoters[];
}

export interface ChatPollOptionVoters {
    index: number;
    voters: ChatPollVoter[];
}

export interface ChatPollVoter {
    userId: UUID;
    displayName: string;
    avatar: Nullable<ChatImage>;
    /** See {@link ChatMessageSender.isErased}. */
    isErased: boolean;
}

/** One conversation to forward a message into. */
export interface ForwardChatMessageTarget {
    conversationId: UUID;
    /** Chosen by the client per target, so a retry forwards nothing twice. */
    clientMessageId: UUID;
}

/** Forward a message into up to `CHAT_FORWARD_TARGETS` conversations, each a direct or group conversation. */
export interface ForwardChatMessageRequest {
    targets: ForwardChatMessageTarget[];
}

/** What happened in each conversation, in the order asked. One refused target leaves the others sent. */
export interface ForwardChatMessageResult {
    results: ForwardChatMessageOutcome[];
}

export interface ForwardChatMessageOutcome {
    conversationId: UUID;
    /** The new message, or the first one again on a retry; null when refused. */
    message: Nullable<ChatMessage>;
    refusal: Nullable<ChatRefusal>;
}

/** One of several messages to forward together. */
export interface ForwardSelectedChatMessage {
    messageId: UUID;
    /** Chosen by the client per message and conversation, so a retry forwards nothing twice. */
    clientMessageId: UUID;
}

/**
 * Forward up to `CHAT_SELECTED_MESSAGES` messages of one conversation into another (`POST
 * /conversations/:id/forwarded-messages`, the conversation being where they go). They arrive in the order they were
 * said, all of them or none.
 */
export interface ForwardChatMessagesRequest {
    messages: ForwardSelectedChatMessage[];
}

/** The new messages, oldest first. Fewer than asked when some were deleted since they were selected. */
export interface ForwardChatMessagesResult {
    messages: ChatMessage[];
}

/** Whose view a deleted message leaves: mine, or everybody's. */
export type ChatMessageDeletion = 'me' | 'everyone';

/**
 * Delete up to `CHAT_SELECTED_MESSAGES` messages of one conversation (`POST /conversations/:id/messages/delete`). For
 * everyone it is all of them or none: one I may not delete for everyone refuses the request.
 */
export interface DeleteChatMessagesRequest {
    messageIds: UUID[];
    for: ChatMessageDeletion;
}

export interface EditChatMessageRequest {
    body: string;
    /** Replaces the message's mentions. Omitted keeps them as they were. */
    mentionUserIds?: UUID[];
}

/** A pinned message as the bar over a conversation draws it. */
export interface ChatPinnedMessage {
    id: UUID;
    seq: number;
    senderName: Nullable<string>;
    kind: ChatMessageKind;
    excerpt: Nullable<string>;
    pinnedAt: IsoDateTime;
    /** Who pinned it, under the name this conversation shows them by. */
    pinnedByName: Nullable<string>;
}

/** Somebody who reacted to a message, under the name this conversation shows them by. */
export interface ChatReactor {
    userId: UUID;
    displayName: string;
    avatar: Nullable<ChatImage>;
    /** See {@link ChatMessageSender.isErased}. */
    isErased: boolean;
}

/** The people behind one emoji's count, in the order they reacted. */
export interface ChatReactionPeople {
    emoji: string;
    people: ChatReactor[];
}

/**
 * Who reacted to a message with what (`GET /messages/:id/reactions`), each emoji in the order of
 * {@link ChatMessage.reactions}. A person has one reaction per message, so each is named once.
 */
export interface ChatMessageReactors {
    reactions: ChatReactionPeople[];
}

/**
 * What a starred entry needs to name its conversation exactly as the inbox row names it: the other person of a
 * one-to-one, or of a product's two-person conversation, with the product's title beneath; a group's own title.
 */
export type ChatStarredConversation = Pick<
    ChatConversationSummary,
    'kind' | 'title' | 'subtitle' | 'avatar' | 'other' | 'isGroup' | 'isSelf' | 'context'
>;

/** A message I starred, enough to list it and open its conversation at it. */
export interface ChatStarredMessage {
    conversationId: UUID;
    /** The conversation's name as a message search hit carries it. */
    conversationTitle: string;
    /**
     * The conversation as its inbox row names it, so a list can lead with the person rather than a product's title.
     * Absent from an older chat-api, where a client falls back to `conversationTitle`.
     */
    conversation?: ChatStarredConversation;
    messageId: UUID;
    seq: number;
    /** Null for a system notice, which cannot be starred, so never in practice. */
    senderName: Nullable<string>;
    /** See {@link ChatMessageSender.isErased}. */
    senderIsErased: boolean;
    /** Whether I wrote it. */
    isOwn: boolean;
    kind: ChatMessageKind;
    /** The start of its text, or of a poll's question; null for a photo, a file or a voice note sent with none. */
    excerpt: Nullable<string>;
    sentAt: IsoDateTime;
    starredAt: IsoDateTime;
}

/** `GET /me/starred`: the messages I starred, most recently starred first. */
export interface ChatStarredMessagePage {
    messages: ChatStarredMessage[];
    /** Pass back as `cursor` for the next page. */
    nextCursor: Nullable<string>;
}

/** `GET /me/starred`. */
export interface ChatStarredMessagesQuery {
    /**
     * Only messages in this product's conversations (`'hr'`, `'social'`), as the inbox narrows with `product`, so a
     * person who is staff in two products sees each product's stars in its own app. Absent means every conversation.
     */
    product?: string;
    cursor?: string;
    /** At most 100. */
    limit?: number;
}

export interface ReactToChatMessageRequest {
    emoji: string;
}

export interface MarkChatReadRequest {
    /** Everything up to and including this sequence number has been read. */
    seq: number;
}

/** A message in which somebody named me with `@`, enough to list it and open its conversation at it. */
export interface ChatMentionedMessage extends Omit<ChatStarredMessage, 'starredAt'> {
    /** I have not read this far in its conversation yet, as `unreadMentionCount` counts it. */
    isUnread: boolean;
}

/** `GET /me/mentions`: the messages that name me, newest first. Never my own. */
export interface ChatMentionedMessagePage {
    messages: ChatMentionedMessage[];
    /** Pass back as `cursor` for the next page. */
    nextCursor: Nullable<string>;
}

/** `GET /me/mentions`. */
export interface ChatMentionedMessagesQuery {
    /** Only messages in this product's conversations, as {@link ChatStarredMessagesQuery.product} narrows. */
    product?: string;
    /** Only messages of this conversation. One I cannot read answers an empty page. */
    conversationId?: UUID;
    cursor?: string;
    /** At most 100. */
    limit?: number;
}
