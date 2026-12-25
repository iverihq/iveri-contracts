import { describe, expect, it } from 'vitest';

import { isPlatformPermission, UserPermission } from '../../enum/user-permission.enum.js';

import {
    ANSWER_TIMES_DAYS,
    ConversationSnoozeChoiceKind,
    LOW_RATING_MAX_SCORE,
    MESSAGE_SEARCH_MIN_LENGTH,
    PRESENCE_EXPIRES_SECONDS,
    PRESENCE_REPEAT_SECONDS,
    PresenceState,
    RATING_ANSWER_HOURS,
    RATING_SCORES,
    SAME_CUSTOMER_MAX_CONTACTS,
    SameCustomerMatch,
    ScheduledReplyHeldReason,
    ScheduledReplyStatus,
    type UniboxAgent,
    UniboxAiHandOverReason,
    UniboxAiNotAnsweredReason,
    UniboxNoteKind,
    UniboxRefusal,
} from './index.js';

describe('unibox contract', () => {
    it('keeps the refusal reasons a client translates', () => {
        expect(Object.values(UniboxRefusal)).toEqual([
            'channel-inactive',
            'status-not-allowed',
            'snooze-in-past',
            'shortcut-taken',
            'team-name-taken',
            'channel-key-taken',
            'send-rate-limited',
            'rate-limited',
            'dispatch-refused',
            'dispatch-unavailable',
            'reply-not-failed',
            'handed-over',
            'original-still-sending',
            'ai-unavailable',
            'label-name-taken',
            'label-limit-reached',
            'conversation-label-limit-reached',
            'mention-not-agent',
            'rating-already-asked',
            'same-customer-limit-reached',
            'send-time-in-past',
            'send-time-too-far',
            'scheduled-reply-limit-reached',
            'scheduled-reply-sending',
            'scheduled-reply-held',
            'file-gone',
            'file-too-large',
            'file-not-supported',
            'file-removed',
            'file-loading',
            'file-unavailable',
            'answered-meanwhile',
        ]);
    });

    it('keeps the system note kinds a client words', () => {
        expect(Object.values(UniboxNoteKind)).toEqual([
            'status-changed',
            'handed-over',
            'snooze-ended',
            'ai-not-answered',
            'ai-handed-over',
            'rated',
        ]);
        expect(Object.values(UniboxAiNotAnsweredReason)).toEqual(['allowance-used', 'no-answer', 'unavailable']);
        expect(Object.values(UniboxAiHandOverReason)).toEqual(['customer-asked', 'needs-person']);
    });

    it('keeps what a client words about a scheduled reply and a colleague in the thread', () => {
        expect(Object.values(ScheduledReplyStatus)).toEqual(['waiting', 'held']);
        expect(Object.values(ScheduledReplyHeldReason)).toEqual(['customer-wrote', 'channel-inactive']);
        expect(Object.values(PresenceState)).toEqual(['viewing', 'writing', 'left']);
    });

    it('gives a client more than one chance to repeat its presence before it expires', () => {
        expect(PRESENCE_EXPIRES_SECONDS).toBeGreaterThan(2 * PRESENCE_REPEAT_SECONDS);
    });

    it('keeps the moments an agent snoozes to', () => {
        expect(Object.values(ConversationSnoozeChoiceKind)).toEqual(['in-three-hours', 'tomorrow', 'next-monday']);
    });

    it('keeps the periods of an answer times report and the shortest message search', () => {
        expect(ANSWER_TIMES_DAYS).toEqual([7, 30, 90]);
        expect(MESSAGE_SEARCH_MIN_LENGTH).toBe(3);
    });

    it('keeps what a customer may answer to a question for a rating, and until when', () => {
        expect(RATING_SCORES).toEqual([1, 2, 3, 4, 5]);
        expect(LOW_RATING_MAX_SCORE).toBe(2);
        expect(RATING_ANSWER_HOURS).toBe(72);
    });

    it('keeps why a contact is suggested as the same customer, and how many may be joined', () => {
        expect(Object.values(SameCustomerMatch)).toEqual(['phone', 'email']);
        expect(SAME_CUSTOMER_MAX_CONTACTS).toBe(10);
    });

    it('names an agent with the public half of a profile only', () => {
        // The picker's whole point is that an agent needs no `user:read` to fill it, so nothing beyond a name and a face
        // may arrive here: an email or a role would rebuild the staff directory this route exists to avoid.
        const agent: UniboxAgent = {
            userId: '00000000-0000-4000-8000-000000000000',
            displayName: 'Nino',
            avatarUrl: null,
        };

        expect(Object.keys(agent).sort()).toEqual(['avatarUrl', 'displayName', 'userId']);
    });

    it('keeps listing a company directory from another company a platform permission', () => {
        expect(isPlatformPermission(UserPermission.PROFILE_DIRECTORY_READ_ANY)).toBe(true);
        expect(isPlatformPermission(UserPermission.PROFILE_DIRECTORY_READ)).toBe(false);
    });
});
