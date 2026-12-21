import { describe, expect, it } from 'vitest';

import {
    DeliveryJobIssueKind,
    DeliveryJobIssueStatus,
    DeliveryJobStatus,
    DeliveryRefusal,
    DeliveryUndeliveredReason,
} from './index.js';

describe('delivery contract', () => {
    it('keeps the job status wire values', () => {
        expect(Object.values(DeliveryJobStatus)).toEqual([
            'quoted',
            'dispatching',
            'courier-assigned',
            'picked-up',
            'in-transit',
            'delivered',
            'returning',
            'returned',
            'quote-expired',
            'expired',
            'failed',
            'cancelled',
        ]);
    });

    it('keeps the reasons a courier gives for not handing a parcel over', () => {
        expect(Object.values(DeliveryUndeliveredReason)).toEqual([
            'recipient-absent',
            'address-not-found',
            'refused',
            'other',
        ]);
    });

    it('keeps what a sender reports about a delivery, and where a report stands', () => {
        expect(Object.values(DeliveryJobIssueKind)).toEqual([
            'damaged',
            'missing-items',
            'not-received',
            'late',
            'courier-conduct',
            'other',
        ]);
        expect(Object.values(DeliveryJobIssueStatus)).toEqual(['open', 'resolved']);
    });

    it('keeps the refusal wire values clients translate', () => {
        expect(Object.values(DeliveryRefusal).sort()).toEqual([
            'issue-already-reported',
            'issue-window',
            'job-moved-on',
            'not-assigned-courier',
            'not-cancellable',
            'photo-format',
            'photo-limit',
            'photo-retry',
            'photo-too-large',
            'photo-unreadable',
            'place-name-taken',
            'places-full',
            'quote-expired',
        ]);
    });
});
