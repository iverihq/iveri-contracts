import { describe, expect, it } from 'vitest';

import { ALL_USER_PERMISSIONS, isPlatformPermission, UserPermission } from '../../enum/user-permission.enum.js';

import {
    CREATOR_IBAN_PATTERN,
    CREATOR_MONTH_PATTERN,
    CREATOR_ROLE_PERMISSIONS,
    CREATOR_SIGN_UP_SLUG_PATTERN,
    CREATOR_SLUG_PATTERN,
    CreatorBackofficeViewGap,
    CreatorChannelState,
    CreatorGiftState,
    CreatorInvitationAction,
    CreatorMembershipState,
    CreatorMessageState,
    CreatorRole,
    CreatorSignUpMode,
} from './index.js';

describe('creator contract', () => {
    it('keeps the words rows are stored with', () => {
        expect(Object.values(CreatorChannelState)).toEqual(['draft', 'in_review', 'live', 'paused', 'stopped']);
        expect(Object.values(CreatorGiftState)).toEqual(['pending', 'paid', 'failed', 'refunded']);
        expect(Object.values(CreatorMessageState)).toEqual(['waiting', 'shown', 'hidden']);
        expect(Object.values(CreatorMembershipState)).toEqual(['pending', 'active', 'overdue', 'cancelled', 'ended']);
        expect(Object.values(CreatorSignUpMode)).toEqual(['by-invitation', 'open']);
        expect(Object.values(CreatorInvitationAction)).toEqual(['created', 'sent-again', 'withdrawn']);
    });

    it('takes for a new creator only an address that a channel and a sign-in word can both be', () => {
        for (const slug of ['nino', 'abc', '3d-lab', 'a'.repeat(40)]) {
            expect(slug).toMatch(CREATOR_SIGN_UP_SLUG_PATTERN);
            expect(slug).toMatch(CREATOR_SLUG_PATTERN);
        }
        for (const slug of ['ab', 'a--b', '-abc', 'abc-', 'Abc', 'a_c', 'a'.repeat(41)])
            expect(slug).not.toMatch(CREATOR_SIGN_UP_SLUG_PATTERN);
    });

    it('names both reasons a part of a back office screen is missing', () => {
        expect(Object.values(CreatorBackofficeViewGap)).toEqual(['unavailable', 'not-allowed']);
    });

    it('gives a company every permission a role uses, each once', () => {
        for (const permissions of Object.values(CREATOR_ROLE_PERMISSIONS)) {
            for (const permission of permissions) expect(ALL_USER_PERMISSIONS).toContain(permission);
            expect(new Set(permissions).size).toBe(permissions.length);
        }
    });

    it('lets a moderator neither see money nor change the channel, and nobody but the owner change the account number', () => {
        const moderator = CREATOR_ROLE_PERMISSIONS[CreatorRole.MODERATOR];
        expect(moderator).not.toContain(UserPermission.CREATOR_MONEY_READ);
        expect(moderator).not.toContain(UserPermission.CREATOR_CHANNEL_MANAGE);
        for (const permissions of Object.values(CREATOR_ROLE_PERMISSIONS)) {
            expect(permissions).not.toContain(UserPermission.CREATOR_PAYOUT_MANAGE);
        }
    });

    it('keeps checking channels to Iveri', () => {
        expect(isPlatformPermission(UserPermission.CREATOR_REVIEW_MANAGE_ANY)).toBe(true);
        expect(ALL_USER_PERMISSIONS).not.toContain(UserPermission.CREATOR_REVIEW_MANAGE_ANY);
    });

    it('takes an address, a Georgian account number and a month, and nothing near them', () => {
        for (const slug of ['mtis-samzareulo', 'abc']) expect(slug).toMatch(CREATOR_SLUG_PATTERN);
        for (const slug of ['ab', '-abc', 'abc-', 'Abc', 'a_c', 'a'.repeat(41)])
            expect(slug).not.toMatch(CREATOR_SLUG_PATTERN);
        expect('GE00XX0000000000000000').toMatch(CREATOR_IBAN_PATTERN);
        for (const iban of ['GE00XX000000000000000', 'DE00XX0000000000000000', 'GE00 XX0000000000000000'])
            expect(iban).not.toMatch(CREATOR_IBAN_PATTERN);
        expect('2026-12').toMatch(CREATOR_MONTH_PATTERN);
        expect('2026-13').not.toMatch(CREATOR_MONTH_PATTERN);
    });
});
