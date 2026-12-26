import { describe, expect, it } from 'vitest';

import {
    DELIVERY_LINK_MESSAGES_MAX,
    DELIVERY_RETURN_SHARE_MAX_PERCENT,
    DeliveryCallOffReason,
    DeliveryMessageWay,
    DeliveryClosedReason,
    DeliveryCodeState,
    DeliveryCourierMarkKind,
    DELIVERY_DETAILS_UNTIL_PICKUP,
    DeliveryHandBackReason,
    DeliveryHandoverDetail,
    DeliveryHandoverWish,
    DeliveryJobIssueKind,
    DeliveryJobIssueStatus,
    DeliveryJobStatus,
    DeliveryParcelCare,
    DeliveryParcelSize,
    DELIVERY_RECEIVER_ANSWERS_MAX,
    DeliveryReceiverAnswer,
    DeliveryRefusal,
    DeliveryReturnPriceKind,
    DeliveryUndeliveredReason,
} from './index.js';

describe('delivery contract', () => {
    it('keeps the job status wire values', () => {
        expect(Object.values(DeliveryJobStatus)).toEqual([
            'quoted',
            'scheduled',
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

    it('keeps the ways a link goes out, and how often', () => {
        expect(Object.values(DeliveryMessageWay)).toEqual(['email', 'sms', 'both']);
        expect(DELIVERY_LINK_MESSAGES_MAX).toBe(3);
    });

    it('keeps what the holder of a link can answer, and how often', () => {
        expect(Object.values(DeliveryReceiverAnswer)).toEqual(['at-home', 'coming-out', 'ring-first', 'not-there-yet']);
        expect(DELIVERY_RECEIVER_ANSWERS_MAX).toBe(20);
    });

    it('keeps the reasons a courier gives for not handing a parcel over', () => {
        expect(Object.values(DeliveryUndeliveredReason)).toEqual([
            'recipient-absent',
            'address-not-found',
            'refused',
            'no-code',
            'other',
        ]);
    });

    it('keeps the reasons a courier gives for giving a delivery back', () => {
        expect(Object.values(DeliveryHandBackReason)).toEqual([
            'vehicle-trouble',
            'cannot-reach-pickup',
            'parcel-too-large',
            'running-late',
            'personal',
        ]);
    });

    it('keeps the reasons a company gives for calling a delivery off', () => {
        expect(Object.values(DeliveryCallOffReason)).toEqual([
            'sender-asked',
            'cannot-carry-out',
            'pickup-problem',
            'parcel-not-carried',
            'other',
        ]);
    });

    it('keeps who pays when a parcel comes back', () => {
        expect(Object.values(DeliveryReturnPriceKind)).toEqual(['nobody', 'fixed', 'share']);
        expect(DELIVERY_RETURN_SHARE_MAX_PERCENT).toBe(100);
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
            'break-during-job',
            'code-locked',
            'code-required',
            'code-with-neighbour',
            'code-wrong',
            'company-closed',
            'courier-marks-full',
            'issue-already-reported',
            'issue-window',
            'job-moved-on',
            'link-message-nobody',
            'link-messages-full',
            'not-assigned-courier',
            'not-cancellable',
            'notices-full',
            'parcel-care-refused',
            'parcel-too-large',
            'photo-format',
            'photo-limit',
            'photo-retry',
            'photo-too-large',
            'photo-unreadable',
            'pickup-outside-hours',
            'pickup-time',
            'place-name-taken',
            'places-full',
            'plan-overlaps',
            'plan-week-closed',
            'quote-expired',
            'receiver-answers-full',
            'wish-incomplete',
        ]);
    });

    it('keeps the two ways a sender marks a courier', () => {
        expect(Object.values(DeliveryCourierMarkKind)).toEqual(['preferred', 'avoided']);
    });

    it('keeps what a sender may correct, and what only until the parcel is collected', () => {
        expect(Object.values(DeliveryHandoverDetail)).toEqual([
            'parcel-description',
            'pickup-note',
            'dropoff-note',
            'recipient-name',
            'recipient-phone',
        ]);
        expect(DELIVERY_DETAILS_UNTIL_PICKUP).toEqual(['parcel-description', 'pickup-note']);
    });

    it('keeps the ways a sender may ask for a parcel to be handed over', () => {
        expect(Object.values(DeliveryHandoverWish)).toEqual([
            'call-first',
            'leave-with-neighbour',
            'named-person-only',
        ]);
    });

    it('keeps the parcel sizes, smallest first, and the kinds of care', () => {
        expect(Object.values(DeliveryParcelSize)).toEqual(['small', 'medium', 'large', 'bulky']);
        expect(Object.values(DeliveryParcelCare)).toEqual(['fragile', 'keep-upright', 'keep-dry', 'heavy']);
    });

    it('keeps where a hand-over code stands, and why a company is closed', () => {
        expect(Object.values(DeliveryCodeState)).toEqual(['not-asked', 'waiting', 'locked', 'confirmed', 'waived']);
        expect(Object.values(DeliveryClosedReason)).toEqual(['hours', 'day-off', 'paused']);
    });
});
