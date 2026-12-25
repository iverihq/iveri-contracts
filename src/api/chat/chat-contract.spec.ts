import { describe, expect, it } from 'vitest';

import {
    CHAT_APP_MAX_ACTIVE_SECRETS,
    ChatBackofficeViewGap,
    type ChatBackofficeAppPlanView,
    CHAT_APP_MAX_WEBHOOKS,
    CHAT_WEBHOOK_SECRET_PREFIX,
    CHAT_WEBHOOK_SIGNATURE_HEADER,
    ChatPushCredentialKind,
    ChatPushTokenKind,
    ChatWebhookDeliveryStatus,
    ChatWebhookEvent,
    type ChatAppConversationSummary,
    CHAT_APP_SECRET_PREFIX,
    CHAT_APP_TOKEN_MAX_TTL_SECONDS,
    CHAT_HANDLE_PATTERN,
    CHAT_SOCKET_TICKET_TYPE,
    ChatAppConversationMode,
    CHAT_QUICK_REACTIONS,
    CHAT_MENTIONS_PER_MESSAGE,
    CHAT_PINNED_MESSAGE_LIMIT,
    CHAT_POLL_MIN_OPTIONS,
    CHAT_POLL_MAX_OPTIONS,
    CHAT_FORWARD_TARGETS,
    CHAT_SELECTED_MESSAGES,
    CHAT_CONTACT_NAME_MAX_LENGTH,
    CHAT_FOLDER_CONVERSATION_LIMIT,
    CHAT_GROUP_MAX_MEMBERS,
    CHAT_INVITE_LINK_MAX_HOURS,
    CHAT_INVITE_LINK_MAX_USES,
    CHAT_INVITE_LINK_NAME_MAX_LENGTH,
    CHAT_INVITE_LINKS_PER_GROUP,
    CHAT_FOLDER_LIMIT,
    CHAT_FOLDER_NAME_MAX_LENGTH,
    CHAT_GROUP_DESCRIPTION_MAX_LENGTH,
    ChatCallDirection,
    ChatCallEndReason,
    ChatCallKind,
    ChatCallParticipantState,
    ChatCallStatus,
    ChatCaseDecision,
    ChatConversationKind,
    ChatMessageKind,
    ChatParticipantStatus,
    ChatRealtimeEvent,
    ChatReportReason,
    ChatReportTarget,
    ChatRefusal,
    ChatUsageMetric,
    ChatFolderRefusal,
    ChatInviteLinkRefusal,
    ChatGroupAddPolicy,
    ChatScheduledMessageStatus,
    ChatScheduleRefusal,
    CHAT_SCHEDULED_MESSAGES_PER_CONVERSATION,
    CHAT_SCHEDULED_MESSAGE_MAX_DAYS,
    type AcceptChatInvitationResponse,
    type ChatCall,
    type ChatJoinRequest,
    type ChatLastMessagePreview,
    type ChatReactor,
    type ChatMentionedMessagesQuery,
    type ChatStarredConversation,
    type ChatStarredMessage,
    type ChatStarredMessagesQuery,
    CHAT_EVENT_REMINDER_MINUTES,
    CHAT_EVENT_TITLE_MAX_LENGTH,
    CHAT_EVENTS_PER_GROUP,
    CHAT_STATUS_LINE_MAX_LENGTH,
    ChatChecklistRefusal,
    ChatReminderRefusal,
    CHAT_CHECKLIST_MAX_ITEMS,
    CHAT_REMINDER_LIMIT,
    ChatEventAnswer,
    ChatEventRefusal,
    ChatStatusLineRefusal,
    type ChatPersonCard,
    type OpenServerChatRequest,
    type EmbeddedChatParticipant,
} from './index.js';

describe('chat contract', () => {
    it('keeps the group refusals and limits clients translate and draw against', () => {
        // A client switches on these strings to say why it cannot send or pin; renaming one shows a generic failure.
        expect(ChatRefusal.ADMINS_ONLY).toBe('admins-only');
        expect(ChatRefusal.MESSAGE_PIN_LIMIT).toBe('message-pin-limit');
        expect(CHAT_PINNED_MESSAGE_LIMIT).toBe(10);
        expect(CHAT_MENTIONS_PER_MESSAGE).toBe(50);
        expect(CHAT_GROUP_DESCRIPTION_MAX_LENGTH).toBe(500);
    });

    it('keeps the poll and forwarding names and limits clients draw against', () => {
        // A stored message kind and a refusal clients translate: renaming one breaks every saved poll and every message.
        expect(ChatMessageKind.POLL).toBe('poll');
        expect(ChatRefusal.POLL_CLOSED).toBe('poll-closed');
        expect(ChatRefusal.NOT_IN_THIS_CONVERSATION).toBe('not-in-this-conversation');
        expect([CHAT_POLL_MIN_OPTIONS, CHAT_POLL_MAX_OPTIONS, CHAT_FORWARD_TARGETS]).toEqual([2, 10, 5]);
    });

    it('keeps the refusal and limits of a group’s invitation links', () => {
        expect(Object.values(ChatInviteLinkRefusal)).toEqual(['invite-link-limit']);
        expect(CHAT_INVITE_LINKS_PER_GROUP).toBe(10);
        expect(CHAT_INVITE_LINK_NAME_MAX_LENGTH).toBe(40);
        expect(CHAT_INVITE_LINK_MAX_HOURS).toBe(365 * 24);
        expect(CHAT_INVITE_LINK_MAX_USES).toBe(CHAT_GROUP_MAX_MEMBERS);
    });

    it('keeps the shared list and reminder refusals clients translate, and their limits', () => {
        expect(Object.values(ChatChecklistRefusal)).toEqual(['checklist-full']);
        expect(Object.values(ChatReminderRefusal)).toEqual(['reminder-time', 'reminder-limit']);
        expect([CHAT_CHECKLIST_MAX_ITEMS, CHAT_REMINDER_LIMIT]).toEqual([50, 50]);
    });

    it('keeps the event and status line names and limits clients draw against', () => {
        // Stored values and refusals clients translate: renaming one breaks every saved event and every message.
        expect(Object.values(ChatEventAnswer)).toEqual(['going', 'maybe', 'not-going']);
        expect(Object.values(ChatEventRefusal)).toEqual([
            'event-time',
            'event-limit',
            'event-started',
            'event-cancelled',
        ]);
        expect(ChatStatusLineRefusal.TIME).toBe('status-line-time');
        expect(CHAT_EVENT_REMINDER_MINUTES).toEqual([15, 60, 180, 1440]);
        expect([CHAT_EVENT_TITLE_MAX_LENGTH, CHAT_EVENTS_PER_GROUP, CHAT_STATUS_LINE_MAX_LENGTH]).toEqual([
            100, 20, 80,
        ]);
    });

    it('keeps the limits of selecting messages and naming a contact, which clients stop at', () => {
        expect([CHAT_SELECTED_MESSAGES, CHAT_CONTACT_NAME_MAX_LENGTH]).toEqual([30, 80]);
    });

    it('leaves the reader’s own name for somebody out of a card an older chat-api answers', () => {
        // Absent means `displayName` is their own name, so a client that needs that one falls back to it.
        const card: ChatPersonCard = {
            userId: '00000000-0000-4000-8000-000000000001',
            externalId: null,
            displayName: 'Nino',
            handle: 'nino',
            avatar: null,
            lastActiveAt: null,
            isErased: false,
        };
        expect(card.profileName ?? card.displayName).toBe('Nino');
        expect({ ...card, displayName: 'Nino from work', profileName: 'Nino' }.profileName).toBe('Nino');
    });

    it('keeps the group-add choices a person stores in their settings', () => {
        // Stored on every person's row and sent back in their settings; renaming one reads every saved choice as unknown.
        expect(Object.values(ChatGroupAddPolicy)).toEqual(['everyone', 'contacts']);
    });

    it('keeps what a scheduled message can be, and its limits', () => {
        // Stored on every waiting message and drawn by clients; renaming one reads a failed message as an unknown one.
        expect(Object.values(ChatScheduledMessageStatus)).toEqual(['scheduled', 'failed']);
        expect(Object.values(ChatScheduleRefusal)).toEqual(['schedule-time', 'schedule-limit']);
        expect([CHAT_SCHEDULED_MESSAGES_PER_CONVERSATION, CHAT_SCHEDULED_MESSAGE_MAX_DAYS]).toEqual([20, 365]);
    });

    it('keeps the scheduling refusals out of the ones every app with a conversation has to word', () => {
        const everyApp = new Set<string>(Object.values(ChatRefusal));

        expect(Object.values(ChatScheduleRefusal).filter((reason) => everyApp.has(reason))).toEqual([]);
    });

    it('keeps the limits of folders, and their refusals out of the ones every app has to word', () => {
        expect([CHAT_FOLDER_LIMIT, CHAT_FOLDER_NAME_MAX_LENGTH, CHAT_FOLDER_CONVERSATION_LIMIT]).toEqual([10, 30, 200]);
        expect(Object.values(ChatFolderRefusal)).toEqual(['folder-limit', 'folder-full', 'folder-name-taken']);

        const everyApp = new Set<string>(Object.values(ChatRefusal));

        expect(Object.values(ChatFolderRefusal).filter((reason) => everyApp.has(reason))).toEqual([]);
    });

    it('names a call in the history from my side of it', () => {
        expect(Object.values(ChatCallDirection)).toEqual(['outgoing', 'incoming']);
    });

    it('meters an app under the names its plan limits', () => {
        // Billing stores usage and a plan names its limits by these strings; renaming one makes every stored month and
        // every limit read as a metric nobody reports.
        expect(Object.values(ChatUsageMetric)).toEqual([
            'chat.monthly-active-users',
            'chat.messages',
            'chat.stored-bytes',
        ]);
        expect(ChatRefusal.USAGE_LIMIT).toBe('usage-limit-reached');
    });

    it('keeps the events a webhook can carry, under the names customers subscribe to', () => {
        // A customer's server switches on these strings; renaming one silently drops their events.
        expect(Object.values(ChatWebhookEvent)).toEqual(['message.created', 'report.created', 'person.sanctioned']);
        expect(CHAT_WEBHOOK_SIGNATURE_HEADER).toBe('Baasi-Signature');
        expect(CHAT_WEBHOOK_SECRET_PREFIX).toBe('bwh_');
        expect(CHAT_APP_MAX_WEBHOOKS).toBe(5);
    });

    it('keeps the delivery states in step with the queue they are read from', () => {
        expect(Object.values(ChatWebhookDeliveryStatus)).toEqual([
            'pending',
            'in-flight',
            'delivered',
            'dead-lettered',
            'cancelled',
        ]);
    });

    it('keeps expo the first token kind, and the two credentials an app can bring', () => {
        expect(Object.values(ChatPushTokenKind)).toEqual(['expo', 'apns', 'fcm']);
        expect(Object.values(ChatPushCredentialKind)).toEqual(['apns', 'fcm']);
    });

    it('lists a conversation to a console with no message text', () => {
        // A console reads a conversation only through a report, so the summary has nowhere to put what was said.
        const summary: Required<ChatAppConversationSummary> = {
            id: '00000000-0000-4000-8000-000000000000',
            kind: ChatConversationKind.DIRECT,
            title: null,
            context: null,
            participants: [],
            lastActivityAt: '2026-11-12T10:00:00.000Z',
            closedAt: null,
            createdAt: '2026-11-12T10:00:00.000Z',
        };
        expect(Object.keys(summary).sort()).toEqual([
            'closedAt',
            'context',
            'createdAt',
            'id',
            'kind',
            'lastActivityAt',
            'participants',
            'title',
        ]);
    });

    it('keeps an app closed to its users starting conversations unless it says otherwise', () => {
        expect(Object.values(ChatAppConversationMode)).toEqual(['server', 'users']);
    });

    it('keeps the numbers an app’s server is built against', () => {
        // A customer's server signs against these; moving one breaks somebody else's production.
        expect(CHAT_APP_SECRET_PREFIX).toBe('bs_');
        expect(CHAT_APP_MAX_ACTIVE_SECRETS).toBe(2);
        expect(CHAT_APP_TOKEN_MAX_TTL_SECONDS).toBe(24 * 60 * 60);
        expect(CHAT_SOCKET_TICKET_TYPE).toBe('chat-socket');
    });

    it('keeps the conversation kinds', () => {
        expect(Object.values(ChatConversationKind)).toEqual(['direct', 'group', 'context']);
    });

    it('keeps the participant statuses', () => {
        expect(Object.values(ChatParticipantStatus)).toEqual(['active', 'request', 'left', 'removed']);
    });

    it('keeps the message kinds', () => {
        expect(Object.values(ChatMessageKind)).toEqual([
            'text',
            'photo',
            'file',
            'voice',
            'poll',
            'event',
            'checklist',
            'contact',
            'system',
        ]);
    });

    it('keeps the decisions a moderator has', () => {
        expect(Object.values(ChatCaseDecision)).toEqual(['dismiss', 'remove', 'warn', 'suspend', 'ban']);
    });

    it('keeps the two kinds of thing that can be reported', () => {
        expect(Object.values(ChatReportTarget)).toEqual(['message', 'person']);
    });

    it('carries a notice’s variables on an inbox preview, so the row can say the whole sentence', () => {
        const preview: ChatLastMessagePreview = {
            seq: 1,
            kind: ChatMessageKind.SYSTEM,
            excerpt: null,
            systemKey: 'chat.system.group-created',
            systemVariables: { actor: 'Nino' },
            senderName: null,
            senderIsErased: false,
            isOwn: false,
            isDeleted: false,
            sentAt: '2026-11-11T10:00:00.000Z',
        };
        expect(preview.systemVariables).toEqual({ actor: 'Nino' });
    });

    it('says a person deleted their account rather than leaving a client to guess from an empty name', () => {
        const card: ChatPersonCard = {
            userId: '00000000-0000-4000-8000-000000000001',
            externalId: null,
            displayName: '',
            handle: null,
            avatar: null,
            lastActiveAt: null,
            isErased: true,
        };
        expect(card.isErased).toBe(true);
    });

    it('keeps child safety among the reasons', () => {
        expect(Object.values(ChatReportReason)).toContain('child-safety');
    });

    it('names every realtime event under chat.', () => {
        for (const event of Object.values(ChatRealtimeEvent)) expect(event.startsWith('chat.')).toBe(true);
    });

    it('keeps the call vocabulary the notices and the clients read', () => {
        // Each end reason is a different sentence in the conversation; renaming one leaves old notices unreadable.
        expect(Object.values(ChatCallKind)).toEqual(['voice', 'video']);
        expect(Object.values(ChatCallStatus)).toEqual(['ringing', 'active', 'ended']);
        expect(Object.values(ChatCallEndReason)).toEqual([
            'completed',
            'missed',
            'declined',
            'cancelled',
            'busy',
            'failed',
        ]);
        expect(Object.values(ChatCallParticipantState)).toEqual(['ringing', 'joined', 'declined', 'missed', 'left']);
        expect(ChatRealtimeEvent.CALL_UPDATED).toBe('chat.call.updated');
    });

    it('keeps a call to who, when and how it ended', () => {
        // Baasi keeps none of a call's media, and the shape has nowhere to put any.
        const call: Required<ChatCall> = {
            id: '00000000-0000-4000-8000-000000000000',
            conversationId: '00000000-0000-4000-8000-000000000001',
            kind: ChatCallKind.VOICE,
            status: ChatCallStatus.ENDED,
            endReason: ChatCallEndReason.COMPLETED,
            startedBy: '00000000-0000-4000-8000-000000000002',
            isGroup: false,
            title: null,
            maxParticipants: 2,
            participants: [],
            ringExpiresAt: '2026-11-14T10:00:45.000Z',
            answeredAt: '2026-11-14T10:00:05.000Z',
            endedAt: '2026-11-14T10:04:00.000Z',
            createdAt: '2026-11-14T10:00:00.000Z',
        };
        expect(Object.keys(call).sort()).toEqual([
            'answeredAt',
            'conversationId',
            'createdAt',
            'endReason',
            'endedAt',
            'id',
            'isGroup',
            'kind',
            'maxParticipants',
            'participants',
            'ringExpiresAt',
            'startedBy',
            'status',
            'title',
        ]);
    });

    it('keeps calls out of what an app’s server can ask for', () => {
        // Calls are not sold to other companies' apps yet; the field must not exist on their request.
        const request: Required<OpenServerChatRequest> = {
            context: { product: 'shop', type: 'order', id: '1' },
            title: 'Order 1',
            subtitle: null,
            participants: [],
            isGroup: false,
            writableUntil: null,
            link: null,
        };
        expect(Object.keys(request)).not.toContain('callable');
        expect(Object.keys(request)).not.toContain('tenantId');
    });

    it('offers six quick reactions', () => {
        expect(CHAT_QUICK_REACTIONS).toHaveLength(6);
    });

    it('names a reactor as the conversation shows them, with no handle, email or phone', () => {
        const reactor: Required<ChatReactor> = {
            userId: '5f0c3c1e-2d6f-4c55-9a3e-2b7f0f1a9c11',
            displayName: 'Nino',
            avatar: null,
            isErased: false,
        };

        expect(Object.keys(reactor).sort()).toEqual(['avatar', 'displayName', 'isErased', 'userId']);
    });

    it('lists a starred message by an excerpt, never its attachments or reactions', () => {
        // A starred list is a way back to a message, read only by the person who starred it.
        const starred: Required<ChatStarredMessage> = {
            conversationId: '5f0c3c1e-2d6f-4c55-9a3e-2b7f0f1a9c11',
            conversationTitle: 'Saturday hike',
            conversation: {
                kind: ChatConversationKind.GROUP,
                title: 'Saturday hike',
                subtitle: null,
                avatar: null,
                other: null,
                isGroup: true,
                context: null,
            },
            messageId: '6a1d4d2f-3e70-4d66-8b4f-3c8f1f2b0d22',
            seq: 12,
            senderName: 'Giorgi',
            senderIsErased: false,
            isOwn: false,
            kind: ChatMessageKind.TEXT,
            excerpt: 'Meet at nine',
            sentAt: '2026-12-14T09:00:00.000Z',
            starredAt: '2026-12-14T10:00:00.000Z',
        };

        expect(Object.keys(starred)).not.toContain('attachments');
        expect(Object.keys(starred)).not.toContain('reactions');
    });

    it('names a starred entry with the fields an inbox row names it by, and nothing about its messages', () => {
        // The list leads with the person of a one-to-one, as the inbox does, so it needs what the inbox heading reads.
        const conversation: Required<ChatStarredConversation> = {
            kind: ChatConversationKind.CONTEXT,
            title: 'chat.title.hr-direct',
            subtitle: null,
            avatar: null,
            other: null,
            isGroup: false,
            isSelf: false,
            context: { product: 'hr', type: 'direct', id: 'a:b', link: null },
        };

        expect(Object.keys(conversation).sort()).toEqual([
            'avatar',
            'context',
            'isGroup',
            'isSelf',
            'kind',
            'other',
            'subtitle',
            'title',
        ]);
    });

    it('answers an accepted invitation with no conversation while the group has yet to let me in', () => {
        // A client that opens the conversation it was given has to see there is none yet, so null is part of the type.
        const waiting: AcceptChatInvitationResponse = { conversationId: null };

        expect(waiting.conversationId).toBeNull();
    });

    it('names somebody waiting to join a group by their card and when they asked, and nothing else', () => {
        const asked: Omit<ChatJoinRequest, 'person'> = { askedAt: '2026-12-22T09:00:00.000Z' };
        const keys: readonly (keyof ChatJoinRequest)[] = ['askedAt', 'person'];

        expect(Object.keys(asked)).toEqual(['askedAt']);
        expect(keys).toHaveLength(2);
    });

    it('narrows the starred list to one product, as the inbox does', () => {
        const query: Required<ChatStarredMessagesQuery> = { product: 'hr', cursor: 'c', limit: 30 };

        expect(query.product).toBe('hr');
    });

    it('narrows the messages that name me to one product, or to one conversation', () => {
        const query: Required<ChatMentionedMessagesQuery> = {
            product: 'hr',
            conversationId: '00000000-0000-4000-8000-000000000000',
            cursor: 'c',
            limit: 30,
        };

        expect(Object.keys(query).sort()).toEqual(['conversationId', 'cursor', 'limit', 'product']);
    });

    it('gives an embedded participant no way to carry a phone number or an email address', () => {
        // The other side never sees either, so the shape a product sends cannot hold one.
        const participant: Required<EmbeddedChatParticipant> = {
            userId: '00000000-0000-4000-8000-000000000000',
            displayName: 'Nino',
            label: 'Passenger',
            avatarUrl: null,
            asRequest: false,
            seesHistory: false,
        };
        expect(Object.keys(participant).sort()).toEqual([
            'asRequest',
            'avatarUrl',
            'displayName',
            'label',
            'seesHistory',
            'userId',
        ]);
    });

    it.each(['ana', 'ana.k', 'a_b', 'nino2024'])('accepts the handle %s', (handle) => {
        expect(CHAT_HANDLE_PATTERN.test(handle)).toBe(true);
    });

    it.each(['аna', 'ANA', '.ana', 'ana.', 'a na', 'ნინო', 'ab'])('refuses the handle %s', (handle) => {
        expect(CHAT_HANDLE_PATTERN.test(handle)).toBe(false);
    });

    it('marks only a name as a part the backoffice plans screens can be drawn without', () => {
        // Billing's parts (usage, assignment, plans) are the screen; a missing one is the whole answer's 503.
        expect(Object.values(ChatBackofficeViewGap).sort()).toEqual(['not-allowed', 'unavailable']);

        const view: Required<ChatBackofficeAppPlanView> = {
            appId: '00000000-0000-4000-8000-000000000000',
            name: null,
            nameGap: ChatBackofficeViewGap.UNAVAILABLE,
            usage: {} as ChatBackofficeAppPlanView['usage'],
            assignment: {} as ChatBackofficeAppPlanView['assignment'],
            offeredPlans: [],
        };
        expect(Object.keys(view).filter((key) => view[key as keyof typeof view] === null)).toEqual(['name']);
    });
});
