import { describe, expect, it } from 'vitest';

import {
    CLINIC_REVIEW_REPLY_MAX_LENGTH,
    ClinicAppointmentStatus,
    ClinicCancellationDeposit,
    ClinicDepositOnCancel,
    ClinicDepositStatus,
    ClinicLeadKind,
    ClinicLeadStatus,
    ClinicPaymentMethod,
    ClinicRecordAccessAction,
    ClinicRecordMethod,
    ClinicOnlineRefundOrigin,
    ClinicOnlineRefundStatus,
    ClinicRefusal,
    ClinicResourceStatus,
} from './index.js';

describe('clinic contract', () => {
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
        ]);
    });

    it('keeps the review reply limit', () => {
        expect(CLINIC_REVIEW_REPLY_MAX_LENGTH).toBe(2000);
    });

    it('keeps the clinical record wire values', () => {
        expect(Object.values(ClinicRecordMethod)).toEqual(['online', 'in-clinic']);
        expect(Object.values(ClinicRecordAccessAction)).toEqual(['visit', 'client']);
    });
});
