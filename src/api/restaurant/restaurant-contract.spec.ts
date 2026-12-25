import { describe, expect, it } from 'vitest';

import {
    type PublicRestaurantBranchClosure,
    RESTAURANT_ARRIVAL_MINUTES_BEFORE,
    RESTAURANT_DISHES_AHEAD_MINUTES_BEFORE,
    RESTAURANT_EXPECTED_TIME_MAX_DELAY_HOURS,
    RESTAURANT_LARGE_PARTY_MAX_SIZE,
    RESTAURANT_LATE_MINUTES_CHOICES,
    RESTAURANT_LATE_NOTICE_HOURS_BEFORE,
    RESTAURANT_LATE_NOTICE_MINUTES_AFTER,
    RESTAURANT_PROBLEM_REPORT_HOURS,
    RESTAURANT_VISIT_REVIEW_DAYS,
    RestaurantAllergen,
    RestaurantBillStatus,
    RestaurantChannel,
    RestaurantDietaryTag,
    RestaurantLargePartyRequestStatus,
    RestaurantLineStatus,
    RestaurantMessageKind,
    RestaurantMessageWay,
    RestaurantOccasion,
    type RestaurantOrderChatStaff,
    RestaurantOrderProblemKind,
    RestaurantOrderProblemStatus,
    RestaurantOrderSource,
    RestaurantOrderStatus,
    RestaurantPaymentMethod,
    RestaurantRefusal,
    RestaurantReservationDishProblem,
    RestaurantResourceStatus,
    RestaurantReviewKind,
    RestaurantServiceRequestKind,
} from './index.js';

describe('restaurant contract', () => {
    it('keeps the status wire values', () => {
        expect(Object.values(RestaurantResourceStatus)).toEqual(['active', 'inactive']);
        expect(Object.values(RestaurantOrderStatus)).toEqual([
            'awaiting-payment',
            'placed',
            'in-kitchen',
            'ready',
            'out-for-delivery',
            'completed',
            'cancelled',
        ]);
        expect(Object.values(RestaurantLineStatus)).toEqual(['queued', 'preparing', 'ready', 'voided']);
        expect(Object.values(RestaurantBillStatus)).toEqual(['open', 'settled', 'cancelled']);
    });

    it('keeps the channels and sources', () => {
        expect(Object.values(RestaurantChannel)).toEqual(['dine-in', 'takeaway', 'delivery']);
        expect(Object.values(RestaurantOrderSource)).toEqual(['staff', 'table', 'online']);
    });

    it('keeps the payment methods and service requests', () => {
        expect(Object.values(RestaurantPaymentMethod)).toEqual(['cash', 'card', 'online']);
        expect(Object.values(RestaurantServiceRequestKind)).toEqual(['waiter', 'bill']);
    });

    it('names the fourteen allergens', () => {
        expect(Object.values(RestaurantAllergen)).toHaveLength(14);
    });

    it('carries the fasting mark a Georgian menu needs', () => {
        expect(Object.values(RestaurantDietaryTag)).toContain('lenten');
    });

    it('names who answers diners without an email, a phone or a role', () => {
        const staff: RestaurantOrderChatStaff = {
            items: [
                {
                    userId: '00000000-0000-4000-8000-000000000001',
                    displayName: 'Nino Beridze',
                    isMe: true,
                    joinedAt: '2026-11-21T10:00:00.000Z',
                },
            ],
        };

        expect(Object.keys(staff.items[0]).sort()).toEqual(['displayName', 'isMe', 'joinedAt', 'userId']);
    });

    it('keeps the refusals clients translate', () => {
        expect(Object.values(RestaurantRefusal)).toEqual([
            'dish-unavailable',
            'dish-not-served',
            'price-changed',
            'channel-closed',
            'online-payment-unavailable',
            'sign-in-to-pay',
            'below-delivery-minimum',
            'closed-now',
            'time-unavailable',
            'closed-at-time',
            'closed-on-day',
            'out-of-delivery-range',
            'branch-closed',
            'order-not-payable',
            'payment-page-failed',
            'review-too-early',
            'already-reviewed',
            'review-closed',
            'problem-report-closed',
            'problem-already-reported',
            'arrival-closed',
            'expected-time-closed',
            'bookings-off',
            'party-too-large',
            'large-party-requests-off',
            'large-party-not-needed',
            'large-party-request-ended',
            'booking-time-unavailable',
            'area-not-offered',
            'area-full',
            'table-taken',
            'no-table-fits',
            'booking-finished',
            'booking-moved-on',
            'booking-paused',
            'waitlist-times-free',
            'waitlist-ended',
            'waitlist-nothing-free',
            'waitlist-no-email',
            'late-notice-closed',
            'dishes-ahead-off',
            'dishes-ahead-closed',
            'dishes-already-sent',
            'booking-not-seated',
            'online-orders-paused',
            'not-enough-left',
            'order-finished',
            'order-moved-on',
            'not-in-kitchen',
            'bill-closed',
            'more-than-owing',
            'dish-already-paid',
            'bill-changed',
            'refund-exceeds-payment',
            'bill-orders-open',
            'bill-money-owing',
            'floor-changed',
            'both-bills-paid',
            'unpublish-first',
            'setup-incomplete',
            'confirmation-closed',
            'evening-over',
            'evening-overlaps',
        ]);
    });

    it('keeps the occasions, and the late notice choices and window', () => {
        expect(Object.values(RestaurantOccasion)).toEqual(['birthday', 'anniversary', 'date', 'family', 'business']);
        expect(RESTAURANT_LATE_MINUTES_CHOICES).toEqual([10, 15, 20, 30, 45]);
        expect(RESTAURANT_LATE_NOTICE_HOURS_BEFORE).toBe(3);
        expect(RESTAURANT_LATE_NOTICE_MINUTES_AFTER).toBe(30);
    });

    it('keeps the large party and collection wire values', () => {
        expect(Object.values(RestaurantLargePartyRequestStatus)).toEqual([
            'waiting',
            'booked',
            'declined',
            'withdrawn',
            'expired',
        ]);
        expect(RESTAURANT_LARGE_PARTY_MAX_SIZE).toBe(100);
        expect(RESTAURANT_ARRIVAL_MINUTES_BEFORE).toBe(30);
        expect(RESTAURANT_EXPECTED_TIME_MAX_DELAY_HOURS).toBe(3);
    });

    it('keeps the review wire values', () => {
        expect(Object.values(RestaurantReviewKind)).toEqual(['order', 'visit']);
        expect(RESTAURANT_VISIT_REVIEW_DAYS).toBe(30);
    });

    it('keeps the dishes ahead and order problem wire values', () => {
        expect(Object.values(RestaurantReservationDishProblem)).toEqual([
            'off-menu',
            'sold-out',
            'not-served',
            'not-enough-left',
            'choices-changed',
        ]);
        expect(Object.values(RestaurantOrderProblemKind)).toEqual([
            'missing-dish',
            'wrong-dish',
            'quality',
            'packaging',
            'late',
            'other',
        ]);
        expect(Object.values(RestaurantOrderProblemStatus)).toEqual(['open', 'answered']);
        expect(RESTAURANT_DISHES_AHEAD_MINUTES_BEFORE).toBe(60);
        expect(RESTAURANT_PROBLEM_REPORT_HOURS).toBe(48);
    });

    it('tells a diner only the days and the reason a branch is closed', () => {
        const closure: PublicRestaurantBranchClosure = { startsOn: '2027-01-01', endsOn: '2027-01-02', reason: null };

        expect(Object.keys(closure).sort()).toEqual(['endsOn', 'reason', 'startsOn']);
    });

    it('keeps which messages may go by SMS and how, which clients translate', () => {
        expect(Object.values(RestaurantMessageKind)).toEqual(['reservation-reminder', 'order-ready']);
        expect(Object.values(RestaurantMessageWay)).toEqual(['email', 'sms', 'both']);
    });
});
