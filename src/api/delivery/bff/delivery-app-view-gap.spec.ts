import { describe, expect, it } from 'vitest';

import { DeliveryAppViewGap } from '../index.js';

describe('delivery-app views', () => {
    it('keeps the gap words delivery-app reads', () => {
        expect(Object.values(DeliveryAppViewGap)).toEqual(['unavailable', 'not-found']);
    });
});
