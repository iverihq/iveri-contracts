import { describe, expect, it } from 'vitest';

import { DeliveryWebViewGap } from '../index.js';

describe('delivery-web views', () => {
    it('keeps the gap words delivery-web translates', () => {
        expect(Object.values(DeliveryWebViewGap)).toEqual(['unavailable', 'not-allowed']);
    });
});
