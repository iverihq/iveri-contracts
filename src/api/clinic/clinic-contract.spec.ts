import { describe, expect, it } from 'vitest';

import {
    CLINIC_REVIEW_REPLY_MAX_LENGTH,
    ClinicAppointmentStatus,
    ClinicCallbackTopic,
    ClinicCancellationDeposit,
    ClinicCompletionSource,
    ClinicConfirmationOutcome,
    ClinicConfirmationSource,
    ClinicDepositOnCancel,
    ClinicDepositStatus,
    ClinicLeadKind,
    ClinicLeadStatus,
    ClinicMoveReason,
    ClinicMoveRequestStatus,
    ClinicNoticeStatus,
    ClinicPaymentMethod,
    ClinicRecordAccessAction,
    ClinicRecordMethod,
    ClinicOnlineRefundOrigin,
    ClinicOnlineRefundStatus,
    ClinicRefusal,
    ClinicResourceStatus,
    ClinicReturnList,
    ClinicReturnStatus,
    ClinicSpokenLanguage,
    ClinicVisitMessageKind,
    ClinicVisitMessageWay,
    ClinicWaitlistStatus,
    ClinicWaitlistTimeOfDay,
    CLINIC_ARRIVAL_MINUTES_AFTER,
    CLINIC_ARRIVAL_MINUTES_BEFORE,
    CLINIC_CALLBACK_ANSWERED_SHOWN_DAYS,
    CLINIC_CALLBACK_DAYS_OFFERED,
    CLINIC_CALLBACK_MAX_UNANSWERED_CALLS,
    CLINIC_CALLBACK_MIN_MINUTES_LEFT,
    CLINIC_CONFIRM_HOURS_BEFORE,
    CLINIC_DELAY_MINUTES_CHOICES,
    CLINIC_DELAY_SHOWN_HOURS_AHEAD,
    CLINIC_EARLIER_TIME_MIN_HOURS_AHEAD,
    CLINIC_EARLIER_TIME_SEARCH_DAYS,
    CLINIC_EARLIER_WISH_MIN_HOURS_BEFORE,
    CLINIC_LATE_MINUTES_CHOICES,
    CLINIC_LATE_NOTICE_HOURS_BEFORE,
    CLINIC_LATE_NOTICE_MINUTES_AFTER,
    CLINIC_MOVE_ACCEPTED_SHOWN_DAYS,
    CLINIC_MOVE_MAX_OPTIONS,
    CLINIC_NOTICE_MAX_DAYS,
    CLINIC_NOTICE_MAX_OPEN,
    CLINIC_NOTICE_TEXT_MAX_LENGTH,
    CLINIC_RETURN_MAX_DAYS,
    CLINIC_RETURN_SHOWN_DAYS,
    CLINIC_RETURN_UPCOMING_DAYS,
    CLINIC_VISIT_REPORT_MAX_DAYS,
    CLINIC_WAITLIST_MAX_OPEN_PER_CLIENT,
    CLINIC_WAITLIST_MAX_SPAN_DAYS,
    CLINIC_WAITLIST_NOTE_MAX_LENGTH,
} from './index.js';

describe('clinic contract', () => {
    it('keeps the words of the messages about a visit', () => {
        expect(Object.values(ClinicVisitMessageKind)).toEqual(['booked', 'reminder', 'moved', 'cancelled']);
        expect(Object.values(ClinicVisitMessageWay)).toEqual(['email', 'sms', 'both']);
    });

    it('keeps the resource status wire values', () => {
        expect(Object.values(ClinicResourceStatus)).toEqual(['active', 'inactive']);
    });

    it('keeps the lead wire values', () => {
        expect(Object.values(ClinicLeadKind)).toEqual(['callback', 'question']);
        expect(Object.values(ClinicLeadStatus)).toEqual(['new', 'handled']);
    });

    it('keeps the appointment status wire values', () => {
        expect(Object.values(ClinicAppointmentStatus)).toEqual([
            'booked',
            'checked-in',
            'completed',
            'cancelled',
            'no-show',
        ]);
    });

    it('keeps the payment method wire values', () => {
        expect(Object.values(ClinicPaymentMethod)).toEqual(['cash', 'card', 'transfer', 'course', 'bonus', 'online']);
    });

    it('keeps the deposit wire values', () => {
        expect(Object.values(ClinicDepositStatus)).toEqual(['not_required', 'pending', 'paid', 'failed', 'expired']);
        expect(Object.values(ClinicOnlineRefundStatus)).toEqual(['pending', 'succeeded', 'failed']);
        expect(Object.values(ClinicOnlineRefundOrigin)).toEqual(['desk', 'client-cancellation']);
        expect(Object.values(ClinicDepositOnCancel)).toEqual(['kept', 'refund-pending', 'refunded', 'refund-failed']);
        expect(Object.values(ClinicCancellationDeposit)).toEqual(['none', 'given-back', 'kept-late', 'kept']);
    });

    it('keeps the refusal reasons a client translates', () => {
        expect(Object.values(ClinicRefusal)).toEqual([
            'time-taken',
            'not-booked',
            'session-gap',
            'specialist-ineligible',
            'online-refund-failed',
            'online-refund-pending',
            'online-refund-unavailable',
            'beyond-booking-horizon',
            'cancel-closed',
            'move-closed',
            'already-reviewed',
            'consent-changed',
            'deposit-not-due',
            'visit-moved-on',
            'not-checked-in',
            'session-logged',
            'entry-corrected',
            'screening-missing',
            'consent-missing',
            'visit-not-held',
            'visit-paid',
            'more-than-due',
            'course-used-up',
            'course-not-applicable',
            'course-part-settled',
            'course-retired',
            'already-refunded',
            'more-than-refundable',
            'bonus-insufficient',
            'last-option',
            'deposits-unavailable',
            'unpublish-first',
            'article-address-taken',
            'picture-too-large',
            'picture-unreadable',
            'branch-closed',
            'booking-paused',
            'waitlist-full',
            'already-waiting',
            'waitlist-not-waiting',
            'late-notice-closed',
            'confirm-closed',
            'visit-not-completed',
            'move-request-closed',
            'move-offer-changed',
            'arrival-closed',
            'callback-time-gone',
            'callback-waiting',
            'callback-answered',
            'notices-full',
            'earlier-wish-closed',
            'not-own-visit',
        ]);
    });

    it('keeps the review reply limit', () => {
        expect(CLINIC_REVIEW_REPLY_MAX_LENGTH).toBe(2000);
    });

    it('keeps the clinical record wire values', () => {
        expect(Object.values(ClinicRecordMethod)).toEqual(['online', 'in-clinic']);
        expect(Object.values(ClinicRecordAccessAction)).toEqual(['visit', 'client']);
    });

    it('keeps the waiting list wire values and limits', () => {
        expect(Object.values(ClinicWaitlistStatus)).toEqual(['waiting', 'booked', 'expired', 'closed', 'withdrawn']);
        expect(Object.values(ClinicWaitlistTimeOfDay)).toEqual(['any', 'morning', 'afternoon', 'evening']);
        expect(CLINIC_WAITLIST_MAX_OPEN_PER_CLIENT).toBe(3);
        expect(CLINIC_WAITLIST_MAX_SPAN_DAYS).toBe(14);
        expect(CLINIC_WAITLIST_NOTE_MAX_LENGTH).toBe(300);
    });

    it('keeps the late notice choices and window', () => {
        expect(CLINIC_LATE_MINUTES_CHOICES).toEqual([5, 10, 15, 20, 30]);
        expect(CLINIC_LATE_NOTICE_HOURS_BEFORE).toBe(3);
        expect(CLINIC_LATE_NOTICE_MINUTES_AFTER).toBe(30);
    });

    it('keeps the confirmation wire values and window', () => {
        expect(Object.values(ClinicConfirmationSource)).toEqual(['client', 'desk']);
        expect(Object.values(ClinicConfirmationOutcome)).toEqual(['confirmed', 'no-answer', 'cleared']);
        expect(CLINIC_CONFIRM_HOURS_BEFORE).toBe(48);
    });

    it('keeps who can have finished a visit', () => {
        expect(Object.values(ClinicCompletionSource)).toEqual(['desk', 'specialist']);
        expect(ClinicRefusal.NOT_OWN_VISIT).toBe('not-own-visit');
    });

    it('keeps the wire values and limits of asking a client to move a visit', () => {
        expect(Object.values(ClinicMoveReason)).toEqual([
            'specialist-away',
            'equipment-unavailable',
            'branch-closed',
            'earlier-time',
            'other',
        ]);
        expect(Object.values(ClinicMoveRequestStatus)).toEqual([
            'waiting',
            'accepted',
            'declined',
            'withdrawn',
            'closed',
        ]);
        expect(CLINIC_MOVE_MAX_OPTIONS).toBe(3);
        expect(CLINIC_MOVE_ACCEPTED_SHOWN_DAYS).toBe(7);
    });

    it('keeps the windows of the day of a visit', () => {
        expect(CLINIC_ARRIVAL_MINUTES_BEFORE).toBe(60);
        expect(CLINIC_ARRIVAL_MINUTES_AFTER).toBe(30);
        expect(CLINIC_DELAY_MINUTES_CHOICES).toEqual([10, 15, 20, 30, 45, 60, 90]);
        expect(CLINIC_DELAY_SHOWN_HOURS_AHEAD).toBe(3);
    });

    it('keeps the languages spoken at a clinic', () => {
        expect(Object.values(ClinicSpokenLanguage)).toEqual([
            'ka',
            'en',
            'ru',
            'uk',
            'hy',
            'az',
            'tr',
            'he',
            'ar',
            'fa',
            'de',
            'fr',
        ]);
    });

    it('keeps the wire values and limits of a call back', () => {
        expect(Object.values(ClinicCallbackTopic)).toEqual(['booking', 'change-visit', 'payment', 'other']);
        expect(CLINIC_CALLBACK_DAYS_OFFERED).toBe(7);
        expect(CLINIC_CALLBACK_MIN_MINUTES_LEFT).toBe(30);
        expect(CLINIC_CALLBACK_ANSWERED_SHOWN_DAYS).toBe(14);
        expect(CLINIC_CALLBACK_MAX_UNANSWERED_CALLS).toBe(10);
    });

    it('keeps the wire values and limits of a notice', () => {
        expect(Object.values(ClinicNoticeStatus)).toEqual(['planned', 'shown', 'ended']);
        expect(CLINIC_NOTICE_TEXT_MAX_LENGTH).toBe(300);
        expect(CLINIC_NOTICE_MAX_DAYS).toBe(90);
        expect(CLINIC_NOTICE_MAX_OPEN).toBe(20);
        expect(ClinicRefusal.NOTICES_FULL).toBe('notices-full');
    });

    it('keeps the limits of asking for an earlier time', () => {
        expect(CLINIC_EARLIER_WISH_MIN_HOURS_BEFORE).toBe(24);
        expect(CLINIC_EARLIER_TIME_MIN_HOURS_AHEAD).toBe(3);
        expect(CLINIC_EARLIER_TIME_SEARCH_DAYS).toBe(14);
        expect(ClinicRefusal.EARLIER_WISH_CLOSED).toBe('earlier-wish-closed');
    });

    it('keeps the longest period a visit report covers', () => {
        expect(CLINIC_VISIT_REPORT_MAX_DAYS).toBe(92);
    });

    it('keeps the return wire values and limits', () => {
        expect(Object.values(ClinicReturnStatus)).toEqual(['planned', 'due', 'booked', 'closed']);
        expect(Object.values(ClinicReturnList)).toEqual(['due', 'upcoming']);
        expect(CLINIC_RETURN_MAX_DAYS).toBe(730);
        expect(CLINIC_RETURN_UPCOMING_DAYS).toBe(30);
        expect(CLINIC_RETURN_SHOWN_DAYS).toBe(180);
    });
});
