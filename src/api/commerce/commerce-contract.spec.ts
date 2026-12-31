import { describe, expect, it } from 'vitest';

import {
    OrderMessageKind,
    OrderMessageWay,
    COMMERCE_APP_SHELF_MAX_SLUGS,
    CommerceAppViewGap,
    DISCOUNT_CODE_MAX_LENGTH,
    DISCOUNT_CODE_PATTERN,
    CommerceRefusal,
    FEATURED_PRODUCTS_MAX,
    ORDER_SEND_BY_MAX_DAYS_AHEAD,
    ORDER_SEND_BY_NOTE_MAX_LENGTH,
    OrderDispatchFilter,
    PRODUCT_DETAIL_NAME_MAX_LENGTH,
    PRODUCT_DETAIL_VALUE_MAX_LENGTH,
    PRODUCT_DETAILS_MAX,
    PRODUCT_DISPATCH_DAYS_MAX,
    SHOP_DISPATCH_DAYS_MAX,
    ORDER_GIFT_MESSAGE_MAX_LENGTH,
    ORDER_GIFT_RECIPIENT_NAME_MAX_LENGTH,
    ORDER_GIFT_RECIPIENT_PHONE_MAX_LENGTH,
    ORDER_GIFT_RECIPIENT_PHONE_PATTERN,
    PRODUCT_QUESTION_ANSWER_MAX_LENGTH,
    PRODUCT_QUESTION_BODY_MAX_LENGTH,
    PRODUCT_QUESTIONS_WAITING_MAX,
    PRODUCT_REVIEW_BODY_MAX_LENGTH,
    PRODUCT_REVIEW_MAX_RATING,
    PRODUCT_REVIEW_MIN_RATING,
    PRODUCT_REVIEW_REPLY_MAX_LENGTH,
    SALES_REPORT_MAX_DAILY_DAYS,
    SALES_REPORT_MAX_DAYS,
    ProductQuestionState,
    SHOP_BREAK_MESSAGE_MAX_LENGTH,
    SHOP_NOTICE_TEXT_MAX_LENGTH,
    STOCK_ALERTS_MAX,
    SalesReportGranularity,
} from './index.js';

describe('commerce contract', () => {
    it('keeps the sales report splits and the limits a client offers', () => {
        expect(Object.values(SalesReportGranularity)).toEqual(['day', 'month']);
        expect(SALES_REPORT_MAX_DAILY_DAYS).toBeLessThan(SALES_REPORT_MAX_DAYS);
        expect(FEATURED_PRODUCTS_MAX).toBe(12);
    });

    it('keeps the refusal reasons a client translates', () => {
        expect(Object.values(CommerceRefusal)).toEqual([
            'out-of-stock',
            'not-for-sale',
            'mixed-currency',
            'not-awaiting-payment',
            'not-cancellable',
            'saved-full',
            'slug-taken',
            'sku-taken',
            'variant-options-taken',
            'last-variant',
            'stock-below-reserved',
            'image-limit',
            'order-not-confirmed',
            'fulfillment-exists',
            'not-packed',
            'couriers-off',
            'order-moved-on',
            'not-refundable',
            'refund-failed',
            'refund-pending',
            'review-not-purchased',
            'discount-code-invalid',
            'discount-code-expired',
            'discount-code-used-up',
            'discount-code-already-used',
            'discount-code-below-minimum',
            'discount-code-taken',
            'shop-on-break',
            'questions-waiting-full',
            'stock-alerts-full',
            'stock-alert-in-stock',
            'email-not-confirmed',
            'not-available-yet',
            'available-from-too-far',
            'send-by-closed',
            'send-by-out-of-range',
            'delivery-details-closed',
            'price-changed',
            'sale-days-out-of-range',
            'already-on-sale',
        ]);
    });

    it("bounds an order's day and a product's details as commerce-api validates them", () => {
        expect([SHOP_DISPATCH_DAYS_MAX, PRODUCT_DISPATCH_DAYS_MAX]).toEqual([60, 90]);
        expect([ORDER_SEND_BY_MAX_DAYS_AHEAD, ORDER_SEND_BY_NOTE_MAX_LENGTH]).toEqual([180, 300]);
        expect(Object.values(OrderDispatchFilter)).toEqual(['to-send', 'late']);
        expect([PRODUCT_DETAILS_MAX, PRODUCT_DETAIL_NAME_MAX_LENGTH, PRODUCT_DETAIL_VALUE_MAX_LENGTH]).toEqual([
            20, 60, 300,
        ]);
    });

    it('bounds a review as commerce-api validates it', () => {
        expect([PRODUCT_REVIEW_MIN_RATING, PRODUCT_REVIEW_MAX_RATING]).toEqual([1, 5]);
        expect(PRODUCT_REVIEW_BODY_MAX_LENGTH).toBe(2000);
        expect(PRODUCT_REVIEW_REPLY_MAX_LENGTH).toBe(2000);
    });

    it('bounds questions and stock alerts as commerce-api validates them', () => {
        expect(PRODUCT_QUESTION_BODY_MAX_LENGTH).toBe(500);
        expect(PRODUCT_QUESTION_ANSWER_MAX_LENGTH).toBe(2000);
        expect(PRODUCT_QUESTIONS_WAITING_MAX).toBe(5);
        expect(STOCK_ALERTS_MAX).toBe(50);
        expect(Object.values(ProductQuestionState)).toEqual(['waiting', 'answered', 'hidden']);
    });

    it('bounds a discount code as commerce-api stores it', () => {
        expect(DISCOUNT_CODE_MAX_LENGTH).toBe(40);
        expect(DISCOUNT_CODE_PATTERN.test('SUMMER-10')).toBe(true);
        expect(DISCOUNT_CODE_PATTERN.test('summer10')).toBe(false);
        expect(DISCOUNT_CODE_PATTERN.test('A B')).toBe(false);
    });

    it("bounds a gift by what a courier's job holds, and a break's message and a notice", () => {
        expect([ORDER_GIFT_RECIPIENT_NAME_MAX_LENGTH, ORDER_GIFT_RECIPIENT_PHONE_MAX_LENGTH]).toEqual([100, 32]);
        expect(ORDER_GIFT_RECIPIENT_PHONE_PATTERN.test('+995 (555) 12-34-56')).toBe(true);
        expect(ORDER_GIFT_RECIPIENT_PHONE_PATTERN.test('ask Nino')).toBe(false);
        expect([ORDER_GIFT_MESSAGE_MAX_LENGTH, SHOP_BREAK_MESSAGE_MAX_LENGTH]).toEqual([300, 300]);
        expect(SHOP_NOTICE_TEXT_MAX_LENGTH).toBe(140);
    });

    it("keeps the gaps a commerce-app view part can carry, and the shelf's cap at the saved list's", () => {
        expect(Object.values(CommerceAppViewGap)).toEqual(['unavailable', 'not-found']);
        expect(COMMERCE_APP_SHELF_MAX_SLUGS).toBe(100);
    });

    it('keeps the words of the messages about an order', () => {
        expect(Object.values(OrderMessageKind)).toEqual(['sent', 'called-off', 'refunded']);
        expect(Object.values(OrderMessageWay)).toEqual(['email', 'sms', 'both']);
    });
});
