import { describe, expect, it } from 'vitest';

import {
    TAXI_CALLER_MESSAGES_MAX,
    TAXI_PLACE_NOTE_MAX,
    TaxiCancellationReason,
    TaxiClosedReason,
    TaxiCompanyCancellationReason,
    TaxiDriverMarkKind,
    TaxiExpiryKind,
    TaxiFoundItemAnswer,
    TaxiFoundItemStatus,
    TaxiRefusal,
    TaxiRideIssueKind,
    TaxiRideIssueStatus,
    TaxiRideStatus,
    TaxiRideWish,
    TaxiTimeSuggestionStatus,
} from './index.js';

describe('taxi contract', () => {
    it('keeps the ride status wire values', () => {
        expect(Object.values(TaxiRideStatus)).toEqual([
            'quoted',
            'dispatching',
            'driver-assigned',
            'driver-arriving',
            'in-progress',
            'completed',
            'cancelled',
            'expired',
        ]);
    });

    it('keeps the refusal wire values clients translate', () => {
        expect(Object.values(TaxiRefusal).sort()).toEqual([
            'booked-by-company',
            'break-during-ride',
            'caller-messages-full',
            'caller-not-reachable',
            'company-closed',
            'driver-marks-full',
            'found-item-already-reported',
            'found-item-closed',
            'found-item-window',
            'issue-already-reported',
            'issue-window',
            'no-show-too-early',
            'not-assigned-driver',
            'not-at-pickup',
            'not-booked-by-company',
            'not-cancellable',
            'notices-full',
            'pickup-outside-hours',
            'place-name-taken',
            'places-full',
            'plan-overlaps',
            'plan-week-closed',
            'quote-expired',
            'remark-window',
            'ride-moved-on',
            'schedule-window',
            'suggestion-open',
            'suggestion-over',
        ]);
    });

    it('keeps the cancellation reasons and expiry kinds the company panel counts', () => {
        expect(Object.values(TaxiCancellationReason)).toEqual([
            'changed-plans',
            'waited-too-long',
            'wrong-pickup',
            'found-another-ride',
            'driver-asked',
            'other',
            'no-show',
        ]);
        expect(Object.values(TaxiExpiryKind)).toEqual(['quote-not-accepted', 'no-driver-found', 'dispatch-failed']);
    });

    it("keeps the company's own reasons for calling a ride off, short enough for its tally", () => {
        const reasons = Object.values(TaxiCompanyCancellationReason);
        expect(reasons).toEqual([
            'no-driver-available',
            'cannot-reach-pickup',
            'weather-or-roads',
            'closing-early',
            'booked-twice',
            'other',
        ]);
        expect(Math.max(...reasons.map((reason) => `company:${reason}`.length))).toBeLessThanOrEqual(30);
    });

    it('keeps where a suggested time stands', () => {
        expect(Object.values(TaxiTimeSuggestionStatus)).toEqual(['open', 'accepted', 'declined', 'expired']);
    });

    it('keeps the ride issue kinds and statuses the company panel counts', () => {
        expect(Object.values(TaxiRideIssueKind)).toEqual([
            'lost-item',
            'driver-conduct',
            'route-or-fare',
            'vehicle',
            'safety',
            'other',
            'not-picked-up',
        ]);
        expect(Object.values(TaxiRideIssueStatus)).toEqual(['open', 'resolved']);
    });

    it('keeps the found item statuses and answers', () => {
        expect(Object.values(TaxiFoundItemStatus)).toEqual(['open', 'handed-back', 'unclaimed']);
        expect(Object.values(TaxiFoundItemAnswer)).toEqual(['mine', 'not-mine']);
    });

    it('keeps the wishes clients translate, none of them a safety promise', () => {
        expect(Object.values(TaxiRideWish)).toEqual([
            'quiet-ride',
            'luggage-help',
            'large-luggage',
            'pet',
            'air-conditioning',
        ]);
    });

    it('keeps the two things a passenger can say about a driver', () => {
        expect(Object.values(TaxiDriverMarkKind)).toEqual(['preferred', 'avoided']);
    });

    it('sends a caller three texts at most', () => {
        expect(TAXI_CALLER_MESSAGES_MAX).toBe(3);
        expect(TaxiRefusal.CALLER_MESSAGES_FULL).toBe('caller-messages-full');
        expect(TaxiRefusal.CALLER_NOT_REACHABLE).toBe('caller-not-reachable');
    });

    it('keeps the reasons a company takes no ride', () => {
        expect(Object.values(TaxiClosedReason)).toEqual(['hours', 'day-off', 'paused']);
    });

    it('keeps a place note as long as the note a ride takes', () => {
        expect(TAXI_PLACE_NOTE_MAX).toBe(140);
    });
});
