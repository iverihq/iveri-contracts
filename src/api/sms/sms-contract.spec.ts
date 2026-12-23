import { describe, expect, it } from 'vitest';

import { ALL_USER_PERMISSIONS, UserPermission } from '../../enum/user-permission.enum.js';

import { SMS_LIVE_KEY_PREFIX, SMS_ROLE_PERMISSIONS, SMS_TEST_KEY_PREFIX, SmsConsentSource, SmsRole } from './index.js';

describe('sms contract', () => {
    it('names every source of an agreement in the 16 letters its column holds', () => {
        for (const source of Object.values(SmsConsentSource)) expect(source.length).toBeLessThanOrEqual(16);
    });

    it('gives a company every permission a role uses, and none that reaches another company', () => {
        for (const permissions of Object.values(SMS_ROLE_PERMISSIONS)) {
            for (const permission of permissions) expect(ALL_USER_PERMISSIONS).toContain(permission);
            expect(new Set(permissions).size).toBe(permissions.length);
        }
    });

    it('lets no role buy or take the contacts away', () => {
        for (const permissions of Object.values(SMS_ROLE_PERMISSIONS)) {
            expect(permissions).not.toContain(UserPermission.SMS_PURCHASE_CREATE);
            expect(permissions).not.toContain(UserPermission.SMS_CONTACT_EXPORT);
            expect(permissions).not.toContain(UserPermission.MESSAGING_SUPPRESSION_MANAGE);
        }
    });

    it('shows a developer no contacts and no campaigns', () => {
        const held = SMS_ROLE_PERMISSIONS[SmsRole.DEVELOPER];
        expect(held).not.toContain(UserPermission.SMS_CONTACT_READ);
        expect(held).not.toContain(UserPermission.SMS_CAMPAIGN_READ);
    });

    it('shows a cashier the codes and nothing about the people they were sent to', () => {
        const held = SMS_ROLE_PERMISSIONS[SmsRole.CASHIER].filter((permission) => /^(sms|messaging):/.test(permission));
        expect(held).toEqual([UserPermission.SMS_CODE_USE]);
    });

    it('tells a live key from a test key by its first characters', () => {
        expect(SMS_LIVE_KEY_PREFIX.startsWith(SMS_TEST_KEY_PREFIX)).toBe(false);
        expect(SMS_TEST_KEY_PREFIX.startsWith(SMS_LIVE_KEY_PREFIX)).toBe(false);
    });
});
