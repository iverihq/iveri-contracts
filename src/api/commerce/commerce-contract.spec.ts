import { describe, expect, it } from 'vitest';

import {
    COMMERCE_APP_SHELF_MAX_SLUGS,
    CommerceAppViewGap,
    CommerceRefusal,
    PRODUCT_REVIEW_BODY_MAX_LENGTH,
    PRODUCT_REVIEW_MAX_RATING,
    PRODUCT_REVIEW_MIN_RATING,
    PRODUCT_REVIEW_REPLY_MAX_LENGTH,
} from './index.js';

describe('commerce contract', () => {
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
        ]);
    });

    it('bounds a review as commerce-api validates it', () => {
        expect([PRODUCT_REVIEW_MIN_RATING, PRODUCT_REVIEW_MAX_RATING]).toEqual([1, 5]);
        expect(PRODUCT_REVIEW_BODY_MAX_LENGTH).toBe(2000);
        expect(PRODUCT_REVIEW_REPLY_MAX_LENGTH).toBe(2000);
    });

    it("keeps the gaps a commerce-app view part can carry, and the shelf's cap at the saved list's", () => {
        expect(Object.values(CommerceAppViewGap)).toEqual(['unavailable', 'not-found']);
        expect(COMMERCE_APP_SHELF_MAX_SLUGS).toBe(100);
    });
});
