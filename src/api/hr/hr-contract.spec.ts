import { describe, expect, it } from 'vitest';

import { UserPermission } from '../../enum/index.js';

import {
    HR_ATTENDANCE_RULE_MINUTES,
    HrApplicationSource,
    HrAvailabilityKind,
    HrBankChangeStatus,
    HrBookableKind,
    HrBookingStatus,
    HrDocumentRequestStatus,
    HrEmploymentStatus,
    HrEquipmentRequestKind,
    HrEquipmentRequestStatus,
    HrEventAudience,
    HrEventReply,
    HrEventStatus,
    HrEventsView,
    HrInterviewClashKind,
    HrInterviewStatus,
    HrInterviewVerdict,
    HrAttendanceMarkKind,
    HrAttendanceRuleKind,
    HrLeaveLedgerKind,
    HrLeaveRequestStatus,
    HrLanguage,
    HrLanguageLevel,
    HrQuestionStatus,
    HrQuestionTopic,
    HrReferralOutcome,
    HrRefusal,
    HrShiftSwapStatus,
    HrSmsMessageKind,
    HrSmsWay,
    HrSwapWarningKind,
    HrTripStatus,
    HrViewGap,
    HrWorkPlace,
    HrWorkplaceProblemKind,
    HrWorkplaceProblemStatus,
} from './index.js';

describe('hr contract', () => {
    it('keeps the employment status wire values', () => {
        expect(Object.values(HrEmploymentStatus)).toEqual(['upcoming', 'active', 'leaving', 'former']);
    });

    it('keeps the leave wire values', () => {
        expect(Object.values(HrLeaveRequestStatus)).toEqual(['pending', 'approved', 'rejected', 'cancelled']);
        expect(Object.values(HrLeaveLedgerKind)).toEqual([
            'allowance',
            'accrual',
            'carry-over',
            'adjustment',
            'taken',
            'returned',
        ]);
    });

    it('keeps the refusals clients translate, each value once and in kebab case', () => {
        const values = Object.values(HrRefusal);

        expect(new Set(values).size).toBe(values.length);
        expect(values.every((value) => /^[a-z]+(-[a-z]+)*$/.test(value))).toBe(true);
        expect(HrRefusal.LICENCE_SEATS).toBe('licence-seats');
        expect(HrRefusal.TIME_OFF_OVERLAP).toBe('time-off-overlap');
        expect(HrRefusal.ALREADY_DECIDED).toBe('already-decided');
        expect(HrRefusal.WITHDRAWN).toBe('withdrawn');
    });

    it('keeps the bank change statuses and their refusals', () => {
        expect(Object.values(HrBankChangeStatus)).toEqual(['pending', 'approved', 'declined', 'withdrawn']);
        expect(HrRefusal.BANK_CHANGE_PENDING).toBe('bank-change-pending');
        expect(HrRefusal.IBAN_INVALID).toBe('iban-invalid');
    });

    it('names the states of a shift swap, its warnings and its refusals', () => {
        expect(Object.values(HrShiftSwapStatus)).toEqual([
            'open',
            'answered',
            'agreed',
            'approved',
            'declined',
            'refused',
            'withdrawn',
            'lapsed',
        ]);
        expect(Object.values(HrSwapWarningKind)).toEqual(['away', 'overlap', 'outside-availability']);
        expect(HrRefusal.SHIFT_ON_OFFER).toBe('shift-on-offer');
        expect(HrRefusal.SWAP_TAKEN).toBe('swap-taken');
        expect(HrRefusal.SWAP_LAPSED).toBe('swap-lapsed');
        expect(HrRefusal.SWAP_COLLEAGUE).toBe('swap-colleague');
        expect(HrRefusal.SWAP_AWAY).toBe('swap-away');
    });

    it('keeps the equipment request kinds, statuses and refusals', () => {
        expect(Object.values(HrEquipmentRequestKind)).toEqual(['new', 'problem']);
        expect(Object.values(HrEquipmentRequestStatus)).toEqual([
            'waiting',
            'accepted',
            'done',
            'declined',
            'withdrawn',
        ]);
        expect(HrRefusal.EQUIPMENT_REPORTED).toBe('equipment-reported');
        expect(HrRefusal.EQUIPMENT_NOT_ON_SHELF).toBe('equipment-not-on-shelf');
    });

    it('keeps the states of a paper HR asks for, and its refusals', () => {
        expect(Object.values(HrDocumentRequestStatus)).toEqual(['waiting', 'sent', 'accepted', 'called-off']);
        expect(HrRefusal.DOCUMENT_REQUEST_EMPTY).toBe('document-request-empty');
        expect(HrRefusal.DOCUMENT_REQUEST_FULL).toBe('document-request-full');
        expect(HrRefusal.DOCUMENT_TYPE).toBe('document-type');
        expect(HrRefusal.DOCUMENT_REQUEST_MOVED).toBe('document-request-moved');
    });

    it('keeps the kinds and states of a problem at the workplace, and its refusals', () => {
        expect(Object.values(HrWorkplaceProblemKind)).toEqual([
            'climate',
            'light',
            'water',
            'internet',
            'furniture',
            'cleaning',
            'access',
            'other',
        ]);
        expect(Object.values(HrWorkplaceProblemStatus)).toEqual([
            'reported',
            'in-progress',
            'done',
            'declined',
            'withdrawn',
        ]);
        expect(HrRefusal.WORKPLACE_PROBLEM_LIMIT).toBe('workplace-problem-limit');
        expect(HrRefusal.WORKPLACE_PROBLEM_MOVED).toBe('workplace-problem-moved');
        expect(HrRefusal.WORKPLACE_PROBLEM_SHARED).toBe('workplace-problem-shared');
    });

    it('keeps the refusal of an open shift that has gone', () => {
        expect(HrRefusal.OPEN_SHIFT_GONE).toBe('open-shift-gone');
    });

    it('keeps the trip statuses and refusals', () => {
        expect(Object.values(HrTripStatus)).toEqual(['pending', 'approved', 'rejected', 'cancelled']);
        expect(HrRefusal.TRIP_OVERLAP).toBe('trip-overlap');
        expect(HrRefusal.TRIP_THAT_DAY).toBe('trip-that-day');
        expect(HrRefusal.TRIP_TOO_LONG).toBe('trip-too-long');
        expect(HrRefusal.TRIP_STARTED).toBe('trip-started');
        expect(HrRefusal.OWN_TRIP).toBe('own-trip');
    });

    it('keeps the topics and statuses of a question to HR, and its refusals', () => {
        expect(Object.values(HrQuestionTopic)).toEqual(['pay', 'time-off', 'documents', 'workplace', 'other']);
        expect(Object.values(HrQuestionStatus)).toEqual(['waiting', 'answered', 'closed']);
        expect(HrRefusal.QUESTION_LIMIT).toBe('question-limit');
        expect(HrRefusal.QUESTION_MOVED).toBe('question-moved');
    });

    it('keeps the languages and levels a person can list, whose codes are stored', () => {
        const languages = Object.values(HrLanguage);

        expect(languages).toEqual(expect.arrayContaining(['ka', 'en', 'ru', 'de', 'tr', 'uk']));
        expect(new Set(languages).size).toBe(languages.length);
        expect(languages.every((code) => /^[a-z]{2}$/.test(code))).toBe(true);
        expect(Object.values(HrLanguageLevel)).toEqual(['basic', 'conversational', 'fluent', 'native']);
    });

    it('keeps the kinds of answer about a day somebody can work', () => {
        expect(Object.values(HrAvailabilityKind)).toEqual(['any', 'hours', 'none']);
    });

    it('keeps what can be booked, a booking’s states and its refusals', () => {
        expect(Object.values(HrBookableKind)).toEqual(['room', 'vehicle', 'device', 'other']);
        expect(Object.values(HrBookingStatus)).toEqual(['booked', 'cancelled']);
        expect(HrRefusal.BOOKING_TAKEN).toBe('booking-taken');
        expect(HrRefusal.BOOKING_PAST).toBe('booking-past');
        expect(HrRefusal.BOOKING_TOO_FAR).toBe('booking-too-far');
        expect(HrRefusal.BOOKING_LIMIT).toBe('booking-limit');
        expect(HrRefusal.BOOKING_OVER).toBe('booking-over');
        expect(HrRefusal.BOOKABLE_CLOSED).toBe('bookable-closed');
    });

    it('keeps whom an event is for, its states, the answers and its refusals', () => {
        expect(Object.values(HrEventAudience)).toEqual(['everybody', 'department', 'team', 'location']);
        expect(Object.values(HrEventStatus)).toEqual(['draft', 'published', 'called-off']);
        expect(Object.values(HrEventReply)).toEqual(['going', 'waiting', 'not-going']);
        expect(Object.values(HrEventsView)).toEqual(['upcoming', 'past']);
        expect(HrRefusal.EVENT_REPLIES_CLOSED).toBe('event-replies-closed');
        expect(HrRefusal.EVENT_OVER).toBe('event-over');
        expect(HrRefusal.EVENT_CALLED_OFF).toBe('event-called-off');
        expect(HrRefusal.EVENT_AUDIENCE_FIXED).toBe('event-audience-fixed');
        expect(HrRefusal.EVENT_PLACES_TAKEN).toBe('event-places-taken');
        expect(HrRefusal.EVENT_PAST).toBe('event-past');
        expect(HrRefusal.EVENT_PUBLISHED).toBe('event-published');
        expect(HrRefusal.EVENT_DRAFT).toBe('event-draft');
    });

    it('keeps an interview’s states, the opinions, the clashes and its refusals', () => {
        expect(Object.values(HrInterviewStatus)).toEqual(['offered', 'agreed', 'no-time', 'called-off']);
        expect(Object.values(HrInterviewVerdict)).toEqual(['yes', 'unsure', 'no']);
        expect(Object.values(HrInterviewClashKind)).toEqual(['away', 'travelling', 'interview']);
        expect(HrRefusal.INTERVIEW_MOVED).toBe('interview-moved');
        expect(HrRefusal.INTERVIEW_TIME_PAST).toBe('interview-time-past');
        expect(HrRefusal.INTERVIEW_TIME_TAKEN).toBe('interview-time-taken');
        expect(HrRefusal.INTERVIEW_EXISTS).toBe('interview-exists');
        expect(HrRefusal.INTERVIEW_AHEAD).toBe('interview-ahead');
        expect(HrRefusal.APPLICATION_CLOSED).toBe('application-closed');
        expect(HrRefusal.INTERVIEW_OPINION_CLOSED).toBe('interview-opinion-closed');
    });

    it('keeps the refusals of time on projects', () => {
        expect(HrRefusal.PROJECT_CLOSED).toBe('project-closed');
        expect(HrRefusal.PROJECT_DAY_CLOSED).toBe('project-day-closed');
        expect(HrRefusal.PROJECT_DAY_FULL).toBe('project-day-full');
    });

    it('keeps what may go by SMS, and how', () => {
        expect(Object.values(HrSmsMessageKind)).toEqual(['shift-changed', 'time-off-answered', 'interview']);
        expect(Object.values(HrSmsWay)).toEqual(['email', 'sms', 'both']);
    });

    it('keeps the attendance rules and marks, and usual minutes inside their limits', () => {
        expect(Object.values(HrAttendanceRuleKind)).toEqual(['late', 'missing', 'overtime']);
        expect(Object.values(HrAttendanceMarkKind)).toEqual([
            'late',
            'missing-clock-in',
            'missing-clock-out',
            'overtime',
        ]);
        expect(
            Object.values(HR_ATTENDANCE_RULE_MINUTES).every(
                ({ min, max, usual }) => min >= 0 && min <= usual && usual <= max,
            ),
        ).toBe(true);
    });

    it('keeps the work place wire values', () => {
        expect(Object.values(HrWorkPlace)).toEqual(['office', 'home']);
    });

    it('keeps the application source and referral outcome wire values', () => {
        expect(Object.values(HrApplicationSource)).toEqual(['careers', 'added', 'referral']);
        expect(Object.values(HrReferralOutcome)).toEqual(['in-progress', 'hired', 'closed']);
    });

    it('keeps the view gaps a BFF marks a missing part with', () => {
        expect(Object.values(HrViewGap)).toEqual(['unavailable', 'not-allowed', 'not-configured']);
    });

    it('keeps pay apart from the employee record', () => {
        expect(UserPermission.HR_COMPENSATION_READ).not.toBe(UserPermission.HR_EMPLOYEE_READ);
    });

    it('keeps preparing a payroll apart from approving it', () => {
        expect(UserPermission.HR_PAYROLL_APPROVE).not.toBe(UserPermission.HR_PAYROLL_MANAGE);
    });
});
