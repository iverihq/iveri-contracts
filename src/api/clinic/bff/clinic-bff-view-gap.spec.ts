import { describe, expect, it } from 'vitest';

import { ClinicBackofficeViewGap, ClinicTenantAdminViewGap } from '../index.js';

describe('clinic panel and backoffice views', () => {
    it('keeps the gap words clinic-backoffice-web translates', () => {
        expect(Object.values(ClinicBackofficeViewGap)).toEqual(['unavailable', 'not-allowed']);
    });

    it('keeps the gap words clinic-tenant-admin-web translates', () => {
        expect(Object.values(ClinicTenantAdminViewGap)).toEqual(['unavailable', 'not-allowed']);
    });
});
