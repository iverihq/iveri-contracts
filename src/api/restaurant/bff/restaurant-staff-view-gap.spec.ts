import { describe, expect, it } from 'vitest';

import { RestaurantBackofficeViewGap, RestaurantTenantAdminViewGap } from '../index.js';

describe('restaurant panel and backoffice views', () => {
    it('keeps the gap words restaurant-backoffice-web translates', () => {
        expect(Object.values(RestaurantBackofficeViewGap)).toEqual(['unavailable', 'not-allowed']);
    });

    it('keeps the gap words restaurant-tenant-admin-web translates', () => {
        expect(Object.values(RestaurantTenantAdminViewGap)).toEqual(['unavailable', 'not-allowed']);
    });
});
