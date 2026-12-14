import { describe, expect, it } from 'vitest';

import { DeliveryBackofficeViewGap, DeliveryTenantAdminViewGap } from '../index.js';

describe('delivery panel and backoffice views', () => {
    it('keeps the gap words delivery-backoffice-web translates', () => {
        expect(Object.values(DeliveryBackofficeViewGap)).toEqual(['unavailable', 'not-allowed']);
    });

    it('keeps the gap words delivery-tenant-admin-web translates', () => {
        expect(Object.values(DeliveryTenantAdminViewGap)).toEqual(['unavailable', 'not-allowed']);
    });
});
