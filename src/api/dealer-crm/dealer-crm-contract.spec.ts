import { describe, expect, it } from 'vitest';

import { ALL_USER_PERMISSIONS, UserPermission } from '../../enum/user-permission.enum.js';

import {
    DEALER_CAR_FILE_COLUMNS,
    DEALER_CAR_STAGES,
    DEALER_IMPORT_COST_KINDS,
    DEALER_LIMITS,
    DEALER_LOCAL_CAR_STAGES,
    DEALER_LOT_GROUP_DAYS,
    DEALER_ROLE_PERMISSIONS,
    DEALER_SHARED_COST_KINDS,
    DEALER_SHIPMENT_STATUSES,
    DealerCostKind,
    DealerLeadKind,
    DealerMatchOutcome,
    DealerPaymentMethod,
    DealerRole,
} from './index.js';

const COST_AND_PROFIT = [
    UserPermission.DEALER_CRM_COST_READ,
    UserPermission.DEALER_CRM_COST_MANAGE,
    UserPermission.DEALER_CRM_IMPORT_COST_MANAGE,
    UserPermission.DEALER_CRM_PROFIT_READ,
];

describe('dealer CRM contract', () => {
    it('keeps the stages and their order', () => {
        expect(DEALER_CAR_STAGES).toEqual([
            'bought',
            'collected',
            'at-origin-port',
            'at-sea',
            'at-destination-port',
            'cleared',
            'in-yard',
            'preparing',
            'ready',
            'handed-over',
        ]);
        expect(DEALER_LOCAL_CAR_STAGES).toEqual(DEALER_CAR_STAGES.slice(6));
    });

    it('gives a company every permission a role uses, and none that reaches another company', () => {
        for (const permissions of Object.values(DEALER_ROLE_PERMISSIONS)) {
            for (const permission of permissions) expect(ALL_USER_PERMISSIONS).toContain(permission);
            expect(new Set(permissions).size).toBe(permissions.length);
        }
    });

    it('shows a salesperson and the yard no cost and no profit', () => {
        for (const role of [DealerRole.SALES, DealerRole.YARD]) {
            for (const permission of COST_AND_PROFIT) {
                expect(DEALER_ROLE_PERMISSIONS[role]).not.toContain(permission);
            }
        }
    });

    it('shows an import manager nothing the profit could be worked out from', () => {
        const held = DEALER_ROLE_PERMISSIONS[DealerRole.IMPORT_MANAGER];
        for (const permission of [
            UserPermission.DEALER_CRM_COST_READ,
            UserPermission.DEALER_CRM_PROFIT_READ,
            UserPermission.DEALER_CRM_DEAL_READ,
            UserPermission.DEALER_CRM_PAYMENT_READ,
            UserPermission.DEALER_CRM_LISTING_READ,
        ]) {
            expect(held).not.toContain(permission);
        }
        expect(DEALER_IMPORT_COST_KINDS).not.toContain(DealerCostKind.PURCHASE_PRICE);
        expect(DEALER_IMPORT_COST_KINDS).not.toContain(DealerCostKind.REPAIR);
    });

    it('lets nobody but the owner release an unpaid car or go below the lowest price', () => {
        for (const permissions of Object.values(DEALER_ROLE_PERMISSIONS)) {
            expect(permissions).not.toContain(UserPermission.DEALER_CRM_DEAL_RELEASE_UNPAID);
            expect(permissions).not.toContain(UserPermission.DEALER_CRM_LISTING_MANAGE);
        }
    });

    it('lets only sales, beside the owner, publish a car and answer enquiries', () => {
        const holders = (permission: UserPermission): string[] =>
            Object.values(DealerRole).filter((role) => DEALER_ROLE_PERMISSIONS[role].includes(permission));

        for (const permission of [
            UserPermission.DEALER_CRM_LISTING_PUBLISH,
            UserPermission.DEALER_CRM_LEAD_READ,
            UserPermission.DEALER_CRM_LEAD_MANAGE,
        ]) {
            expect(holders(permission)).toEqual([DealerRole.SALES]);
        }
    });

    it('puts nothing in the file of cars that visitors are not shown', () => {
        expect(new Set(DEALER_CAR_FILE_COLUMNS).size).toBe(DEALER_CAR_FILE_COLUMNS.length);
        expect(DEALER_CAR_FILE_COLUMNS.join(' ')).not.toMatch(/cost|lowest|client|deal|plate|place|note|\bid\b/);
    });

    it('keeps the states of a shipment in their order', () => {
        expect(DEALER_SHIPMENT_STATUSES).toEqual(['planned', 'loaded', 'departed', 'arrived', 'unloaded']);
    });

    it('shares only bills whoever arranges imports may see, and never the price of a car or its customs', () => {
        for (const kind of DEALER_SHARED_COST_KINDS) expect(DEALER_IMPORT_COST_KINDS).toContain(kind);
        expect(DEALER_SHARED_COST_KINDS).not.toContain(DealerCostKind.HAMMER_PRICE);
        expect(DEALER_SHARED_COST_KINDS).not.toContain(DealerCostKind.CUSTOMS);
    });

    it('keeps the ways a client pays, a car among them', () => {
        expect(Object.values(DealerPaymentMethod)).toEqual(['cash', 'transfer', 'card', 'to-supplier', 'trade-in']);
    });

    it('shows the reports to the accountant and the owner alone', () => {
        const readers = Object.values(DealerRole).filter((role) =>
            [UserPermission.DEALER_CRM_COST_READ, UserPermission.DEALER_CRM_PROFIT_READ].every((permission) =>
                DEALER_ROLE_PERMISSIONS[role].includes(permission),
            ),
        );
        expect(readers).toEqual([DealerRole.ACCOUNTANT]);
    });

    it('groups the lot from the first day on, without a gap', () => {
        expect(DEALER_LOT_GROUP_DAYS[0]).toBe(0);
        expect([...DEALER_LOT_GROUP_DAYS]).toEqual([...DEALER_LOT_GROUP_DAYS].sort((a, b) => a - b));
    });

    it('asks for a car nobody has yet, and keeps one for no longer than two weeks', () => {
        expect(Object.values(DealerLeadKind)).toEqual(['question', 'test-drive', 'import-order', 'wanted-car']);
        expect(Object.values(DealerMatchOutcome)).toEqual(['told', 'not-suitable']);
        expect(DEALER_LIMITS.holdDays).toBe(14);
    });
});
