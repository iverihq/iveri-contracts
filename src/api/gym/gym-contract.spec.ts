import { describe, expect, it } from 'vitest';

import {
    GymBookingRefusal,
    GymBookingStatus,
    GymChallengeMetric,
    GymChallengePhase,
    GymCheckInOutcome,
    GymCheckInRefusal,
    GymClassAccess,
    GymEntryKind,
    GymEventStatus,
    GymFacilityBookingStatus,
    GymFacilityDayState,
    GymFaultStatus,
    GymFollowUpOutcome,
    GymFoundItemStatus,
    GymLostItemKind,
    GymLostReportStatus,
    GymMembershipStatus,
    GymMessageKind,
    GymMessageWay,
    GymNoticePhase,
    GymPaymentMethod,
    GymQuestionPhase,
    GymRefusal,
    GymResourceStatus,
    GymSessionCancelledBy,
    GymSessionKind,
    GymWeeklyBookingEnd,
    GymWeeklyBookingWeekStatus,
    GymWorkoutGoal,
} from './index.js';

describe('gym contract', () => {
    it('keeps the resource status wire values', () => {
        expect(Object.values(GymResourceStatus).sort()).toEqual(['active', 'inactive']);
    });

    it('keeps one plan shape of entry, classes and sessions', () => {
        expect(Object.values(GymEntryKind).sort()).toEqual(['none', 'unlimited', 'visits']);
        expect(Object.values(GymClassAccess).sort()).toEqual(['credits', 'none', 'unlimited']);
    });

    it('keeps how a follow-up with an away member went', () => {
        expect(Object.values(GymFollowUpOutcome).sort()).toEqual(['left-message', 'no-answer', 'reached']);
    });

    it('keeps the membership statuses', () => {
        expect(Object.values(GymMembershipStatus).sort()).toEqual([
            'active',
            'awaiting-payment',
            'cancelled',
            'expired',
            'frozen',
            'upcoming',
        ]);
    });

    it('keeps the reasons the door can give', () => {
        expect(Object.values(GymCheckInOutcome).sort()).toEqual(['admitted', 'overridden', 'refused']);
        expect(Object.values(GymCheckInRefusal).sort()).toEqual([
            'awaiting-payment',
            'expired',
            'frozen',
            'invalid-code',
            'no-membership',
            'no-visits-left',
            'not-started',
            'outside-hours',
            'wrong-branch',
        ]);
    });

    it('keeps the booking statuses and refusals clients translate', () => {
        expect(Object.values(GymBookingStatus).sort()).toEqual([
            'attended',
            'cancelled',
            'confirmed',
            'late-cancelled',
            'no-show',
            'waitlisted',
        ]);
        expect(Object.values(GymBookingRefusal)).toHaveLength(12);
    });

    it('keeps the other refusals clients translate, none sharing a value with booking or the door', () => {
        expect(Object.values(GymRefusal)).toEqual([
            'trainer-away',
            'trainer-not-working',
            'trainer-no-personal',
            'time-taken',
            'trainer-other-branch',
            'session-started',
            'capacity-below-booked',
            'time-off-overlap',
            'plan-off-sale',
            'plan-overlap',
            'freeze-at-desk',
            'freeze-not-current',
            'freeze-days-exceeded',
            'freeze-overlap',
            'refund-exceeds-payment',
            'branch-closed',
            'just-scanned',
            'promo-invalid',
            'member-has-account',
            'already-a-member',
            'link-expired',
            'waiver-signed',
            'guest-passes-used',
            'guest-pass-not-current',
            'not-their-trainer',
            'place-taken',
            'challenge-started',
            'challenge-not-completed',
            'challenge-no-reward',
            'product-off-sale',
            'rating-not-open',
            'rating-closed',
            'closed-day',
            'too-many-fault-reports',
            'class-not-weekly',
            'locker-taken',
            'locker-out-of-use',
            'locker-label-taken',
            'locker-returned',
            'facility-full',
            'facility-day-limit',
            'facility-overlap',
            'facility-paused',
            'facility-slot-gone',
            'facility-started',
            'facility-has-bookings',
            'found-item-gone',
            'found-item-promised',
            'too-many-lost-reports',
            'lost-report-closed',
            'member-closed',
            'event-full',
            'event-started',
            'event-called-off',
            'event-places-taken',
            'question-answered',
            'question-closed',
            'question-changed',
            'routine-empty',
            'first-steps-full',
            'not-a-newcomer',
            'first-step-done',
            'class-note-closed',
            'class-note-emails-spent',
            'desk-book-full',
        ]);

        const others = new Set<string>([...Object.values(GymBookingRefusal), ...Object.values(GymCheckInRefusal)]);

        expect(Object.values(GymRefusal).filter((value) => others.has(value))).toEqual([]);
    });

    it('keeps a class and a personal session in one table', () => {
        expect(Object.values(GymSessionKind).sort()).toEqual(['class', 'personal']);
    });

    it('keeps who can give up a personal session, which clients translate', () => {
        expect(Object.values(GymSessionCancelledBy).sort()).toEqual(['gym', 'member']);
    });

    it('keeps what became of a week booked every week, and why that ended, which clients translate', () => {
        expect(Object.values(GymWeeklyBookingWeekStatus).sort()).toEqual([
            'booked',
            'called-off',
            'given-up',
            'not-booked',
            'skipped',
            'upcoming',
            'waitlisted',
        ]);
        expect(Object.values(GymWeeklyBookingEnd).sort()).toEqual([
            'class-changed',
            'class-ended',
            'gym',
            'member',
            'not-booked',
        ]);
    });

    it('keeps the ways of paying', () => {
        expect(Object.values(GymPaymentMethod).sort()).toEqual(['card', 'cash', 'online', 'transfer']);
    });

    it('keeps what a challenge counts and where it stands, which clients translate', () => {
        expect(Object.values(GymChallengeMetric).sort()).toEqual(['active-days', 'classes']);
        expect(Object.values(GymChallengePhase).sort()).toEqual(['ended', 'running', 'upcoming']);
    });

    it('keeps where a notice stands and how far a fault is, which clients translate', () => {
        expect(Object.values(GymNoticePhase).sort()).toEqual(['ended', 'scheduled', 'showing']);
        expect(Object.values(GymFaultStatus).sort()).toEqual(['dismissed', 'fixed', 'in-progress', 'new']);
    });

    it('keeps the days and bookings of a facility, and what is lost and found, which clients translate', () => {
        expect(Object.values(GymFacilityDayState).sort()).toEqual([
            'branch-closed',
            'no-hours',
            'open',
            'out-of-use',
            'paused',
        ]);
        expect(Object.values(GymFacilityBookingStatus).sort()).toEqual(['booked', 'called-off', 'given-up']);
        expect(Object.values(GymLostItemKind)).toHaveLength(11);
        expect(Object.values(GymFoundItemStatus).sort()).toEqual(['gone', 'here', 'returned']);
        expect(Object.values(GymLostReportStatus).sort()).toEqual([
            'found',
            'not-found',
            'open',
            'returned',
            'withdrawn',
        ]);
    });

    it('keeps where an event and a question stand, which clients translate', () => {
        expect(Object.values(GymEventStatus).sort()).toEqual(['called-off', 'over', 'under-way', 'upcoming']);
        expect(Object.values(GymQuestionPhase).sort()).toEqual(['closed', 'open', 'scheduled']);
    });

    it('keeps what a published workout is for, which clients translate', () => {
        expect(Object.values(GymWorkoutGoal).sort()).toEqual(['endurance', 'general', 'mobility', 'strength']);
    });

    it('keeps which messages may go by SMS and how, which clients translate', () => {
        expect(Object.values(GymMessageKind)).toEqual(['class-reminder', 'class-cancelled', 'membership-expiring']);
        expect(Object.values(GymMessageWay)).toEqual(['email', 'sms', 'both']);
    });
});
