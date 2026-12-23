import { describe, expect, it } from 'vitest';

import { ALL_USER_PERMISSIONS, UserPermission } from '../../enum/user-permission.enum.js';

import {
    QUEUE_CLOCK_TIME_PATTERN,
    QUEUE_ROLE_PERMISSIONS,
    QUEUE_SCREEN_CODE_PATTERN,
    QUEUE_SERVICE_LETTER_PATTERN,
    QueueBackofficeViewGap,
    QueueRole,
    QueueTicketAction,
    QueueTicketSource,
    QueueTicketState,
} from './index.js';

describe('queue contract', () => {
    it('keeps the words a ticket is stored with', () => {
        expect(Object.values(QueueTicketState)).toEqual(['waiting', 'called', 'serving', 'done', 'left', 'no_show']);
        expect(Object.values(QueueTicketSource)).toEqual(['visitor', 'staff']);
    });

    it('keeps the words of the actions, which are the end of an address', () => {
        expect(Object.values(QueueTicketAction)).toEqual([
            'call-again',
            'serve',
            'done',
            'no-show',
            'put-back',
            'remove',
            'go-first',
            'go-in-turn',
        ]);
    });

    it('takes six digits as the code of a television and nothing else', () => {
        for (const code of ['482913', '000000']) expect(code).toMatch(QUEUE_SCREEN_CODE_PATTERN);
        for (const code of ['48291', '4829134', '482 913', '48291a', ''])
            expect(code).not.toMatch(QUEUE_SCREEN_CODE_PATTERN);
    });

    it('names both reasons a part of a back office screen is missing', () => {
        expect(Object.values(QueueBackofficeViewGap)).toEqual(['unavailable', 'not-allowed']);
    });

    it('gives a company every permission a role uses, each once', () => {
        for (const permissions of Object.values(QUEUE_ROLE_PERMISSIONS)) {
            for (const permission of permissions) expect(ALL_USER_PERMISSIONS).toContain(permission);
            expect(new Set(permissions).size).toBe(permissions.length);
        }
    });

    it('lets the desk neither change a place nor read its figures', () => {
        const held = QUEUE_ROLE_PERMISSIONS[QueueRole.DESK];
        expect(held).not.toContain(UserPermission.QUEUE_PLACE_MANAGE);
        expect(held).not.toContain(UserPermission.QUEUE_STATISTICS_READ);
    });

    it('takes one capital letter and a time of day', () => {
        expect(QUEUE_SERVICE_LETTER_PATTERN.test('A')).toBe(true);
        expect(QUEUE_SERVICE_LETTER_PATTERN.test('AB')).toBe(false);
        expect(QUEUE_CLOCK_TIME_PATTERN.test('09:30')).toBe(true);
        expect(QUEUE_CLOCK_TIME_PATTERN.test('24:00')).toBe(false);
    });
});
