import { describe, expect, it } from 'vitest';

import {
    ALL_USER_PERMISSIONS,
    isPlatformPermission,
    PLATFORM_PERMISSIONS,
    UserPermission,
} from './user-permission.enum.js';

describe('UserPermission', () => {
    it('has no two members sharing a wire value', () => {
        // A duplicate value would make two members indistinguishable in a token payload, so a
        // role granting one would silently grant the other.
        const values = Object.values(UserPermission);

        expect(new Set(values).size).toBe(values.length);
    });

    it('uses SCREAMING_SNAKE_CASE for every member', () => {
        for (const key of Object.keys(UserPermission)) {
            expect(key).toMatch(/^[A-Z][A-Z0-9_]*$/);
        }
    });

    it('formats every value as lowercase colon-separated segments', () => {
        // The shape is what makes a wildcard match (`role:*`) possible later and keeps a token
        // payload readable in a log line.
        for (const value of Object.values(UserPermission)) {
            expect(value).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*(:[a-z0-9]+(-[a-z0-9]+)*)+$/);
        }
    });

    it('exposes every member a company can hold through ALL_USER_PERMISSIONS', () => {
        // Identity validates custom-role input against this list. A member missing from it is
        // a permission nobody can be granted.
        const companyPermissions = Object.values(UserPermission).filter(
            (permission) => !isPlatformPermission(permission),
        );

        expect([...ALL_USER_PERMISSIONS].sort()).toEqual(companyPermissions.sort());
    });

    it('keeps the cross-company permissions out of what a company can hold', () => {
        // OWNER is ALL_USER_PERMISSIONS at seed time, so one of these in it would make every new company's owner an
        // Iveri operator.
        expect(PLATFORM_PERMISSIONS.length).toBeGreaterThan(0);

        // A cross-company permission reads as one: `platform:*`, or a last segment ending in `-any`.
        const looksCrossCompany = (permission: string): boolean =>
            permission.startsWith('platform:') || permission.endsWith('-any');

        for (const permission of PLATFORM_PERMISSIONS) {
            expect(ALL_USER_PERMISSIONS).not.toContain(permission);
            expect(looksCrossCompany(permission)).toBe(true);
        }

        expect(Object.values(UserPermission).filter(looksCrossCompany).sort()).toEqual(
            [...PLATFORM_PERMISSIONS].sort(),
        );
        expect(Object.isFrozen(PLATFORM_PERMISSIONS)).toBe(true);
    });

    it('freezes ALL_USER_PERMISSIONS', () => {
        // Shared mutable state in a browser bundle otherwise: one caller sorting it in place
        // reorders it for every other consumer in the same process.
        expect(Object.isFrozen(ALL_USER_PERMISSIONS)).toBe(true);
    });

    it('keeps starting a payment apart from moving money back out', () => {
        // The reason `billing:payment:checkout` exists. `billing:payment:manage` opens refunds,
        // recurring charges against a saved card, and a tenant's encrypted merchant credentials —
        // and `commerce-api` needs none of those to let a shopper pay for an order.
        //
        // Pinned here rather than only in billing's authorization matrix because the tempting
        // "simplification" is to delete one of the two and widen the other, which reads as tidying
        // a redundant pair.
        expect(UserPermission.BILLING_PAYMENT_CHECKOUT).not.toBe(UserPermission.BILLING_PAYMENT_MANAGE);
        expect(UserPermission.BILLING_PAYMENT_CHECKOUT).not.toBe(UserPermission.BILLING_PAYMENT_READ);
    });

    it('keeps giving money back apart from operating the merchant account', () => {
        // A clinic or a shop gives a payment back with `refund` alone. `manage` also charges a saved card and writes
        // the merchant's bank credentials, so folding the two together would hand both to every product that refunds.
        expect(UserPermission.BILLING_PAYMENT_REFUND).toBe('billing:payment:refund');
        expect(UserPermission.BILLING_PAYMENT_REFUND).not.toBe(UserPermission.BILLING_PAYMENT_MANAGE);
        expect(UserPermission.BILLING_PAYMENT_REFUND).not.toBe(UserPermission.BILLING_PAYMENT_CHECKOUT);
    });

    it('keeps charging a saved card apart from the merchant account and from giving money back', () => {
        // A product that takes monthly support charges with this alone, and can write no bank credentials.
        expect(UserPermission.BILLING_PAYMENT_CHARGE).toBe('billing:payment:charge');
        expect(UserPermission.BILLING_PAYMENT_CHARGE).not.toBe(UserPermission.BILLING_PAYMENT_MANAGE);
        expect(UserPermission.BILLING_PAYMENT_CHARGE).not.toBe(UserPermission.BILLING_PAYMENT_REFUND);
        expect(ALL_USER_PERMISSIONS).toContain(UserPermission.BILLING_PAYMENT_CHARGE);
    });

    it('never lets a company give itself message credits', () => {
        // The owner holds every permission a company can hold, so one here would be free credits for everybody.
        expect(ALL_USER_PERMISSIONS.filter((permission) => permission.startsWith('messaging:credit:'))).toEqual([
            UserPermission.MESSAGING_CREDIT_READ,
        ]);
    });

    it.each([
        ['CONDUIT_', 'conduit:'],
        ['COMMERCE_', 'commerce:'],
        ['UNIBOX_', 'unibox:'],
        ['BILLING_', 'billing:'],
        ['MESSAGING_', 'messaging:'],
        ['LOCALIZATION_', 'localization:'],
        ['NOTIFICATION_', 'notification:'],
        ['REALTIME_', 'realtime:'],
        ['MOBILITY_', 'mobility:'],
        ['TAXI_', 'taxi:'],
        ['DELIVERY_', 'delivery:'],
        ['SOCIAL_', 'social:'],
        ['CHAT_', 'chat:'],
        ['FINANCE_CRM_', 'finance-crm:'],
        ['SMS_', 'sms:'],
        ['QUEUE_', 'queue:'],
        ['CREATOR_', 'creator:'],
    ])('namespaces every %s permission as %s', (keyPrefix, valuePrefix) => {
        // Identity's members predate the shared catalogue and are embedded in issued tokens
        // and stored role rows — prefixing them now would invalidate both. Every service added
        // since is namespaced, so two services can each own a `contact` or an `endpoint`
        // without one of them having to rename a permission that is already in issued tokens.
        const namespaced = Object.entries(UserPermission).filter(([key]) => key.startsWith(keyPrefix));

        expect(namespaced.length).toBeGreaterThan(0);

        for (const [, value] of namespaced) {
            expect(value.startsWith(valuePrefix)).toBe(true);
        }
    });
});
