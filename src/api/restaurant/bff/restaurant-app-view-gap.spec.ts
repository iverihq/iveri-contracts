import { describe, expect, it } from 'vitest';

import { RESTAURANT_APP_RECENT_ORDER_COUNT, RestaurantAppViewGap } from '../index.js';

describe('restaurant-app views', () => {
    it('keeps the gap words restaurant-app reads', () => {
        expect(Object.values(RestaurantAppViewGap)).toEqual(['unavailable']);
    });

    it('carries the five latest orders the home card looks at', () => {
        expect(RESTAURANT_APP_RECENT_ORDER_COUNT).toBe(5);
    });
});
