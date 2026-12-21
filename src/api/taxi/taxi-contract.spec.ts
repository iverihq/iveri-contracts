import { describe, expect, it } from 'vitest';

import {
    TaxiCancellationReason,
    TaxiExpiryKind,
    TaxiFoundItemAnswer,
    TaxiFoundItemStatus,
    TaxiRefusal,
    TaxiRideIssueKind,
    TaxiRideIssueStatus,
    TaxiRideStatus,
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
            'found-item-already-reported',
            'found-item-closed',
            'found-item-window',
            'issue-already-reported',
            'issue-window',
            'not-assigned-driver',
            'not-cancellable',
            'notices-full',
            'place-name-taken',
            'places-full',
            'quote-expired',
            'ride-moved-on',
            'schedule-window',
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
        ]);
        expect(Object.values(TaxiExpiryKind)).toEqual(['quote-not-accepted', 'no-driver-found', 'dispatch-failed']);
    });

    it('keeps the ride issue kinds and statuses the company panel counts', () => {
        expect(Object.values(TaxiRideIssueKind)).toEqual([
            'lost-item',
            'driver-conduct',
            'route-or-fare',
            'vehicle',
            'safety',
            'other',
        ]);
        expect(Object.values(TaxiRideIssueStatus)).toEqual(['open', 'resolved']);
    });

    it('keeps the found item statuses and answers', () => {
        expect(Object.values(TaxiFoundItemStatus)).toEqual(['open', 'handed-back', 'unclaimed']);
        expect(Object.values(TaxiFoundItemAnswer)).toEqual(['mine', 'not-mine']);
    });
});
