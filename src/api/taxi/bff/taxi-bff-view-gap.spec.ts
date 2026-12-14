import { describe, expect, it } from 'vitest';

import { TaxiBackofficeViewGap, TaxiTenantAdminViewGap } from '../index.js';

describe('taxi panel and backoffice views', () => {
    it('keeps the gap words taxi-backoffice-web translates', () => {
        expect(Object.values(TaxiBackofficeViewGap)).toEqual(['unavailable', 'not-allowed']);
    });

    it('keeps the gap words taxi-tenant-admin-web translates', () => {
        expect(Object.values(TaxiTenantAdminViewGap)).toEqual(['unavailable', 'not-allowed']);
    });
});
