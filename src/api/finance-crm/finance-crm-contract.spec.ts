import { describe, expect, it } from 'vitest';

import { ALL_USER_PERMISSIONS, isPlatformPermission, UserPermission } from '../../enum/user-permission.enum.js';
import { IdentityRefusal } from '../identity/index.js';

import {
    FINANCE_CRM_LIMITS,
    FINANCE_CRM_MONTH_PATTERN,
    FINANCE_CRM_TAX_NUMBER_PATTERN,
    FinanceCrmAccessAction,
    FinanceCrmAskKind,
    FinanceCrmAskState,
    FinanceCrmClientStatus,
    FinanceCrmDeletionCause,
    FinanceCrmDutyAudience,
    FinanceCrmDutyState,
    FinanceCrmFeeChargeKind,
    FinanceCrmFeeList,
    FinanceCrmFeePaymentMethod,
    FinanceCrmJobState,
    FinanceCrmNoticeAudience,
    FinanceCrmPaperSource,
    FinanceCrmPaperState,
    FinanceCrmRefusal,
    FinanceCrmStuckNoticeKind,
} from './index.js';

describe('finance-crm contract', () => {
    it('keeps the stored wire values', () => {
        expect(Object.values(FinanceCrmJobState)).toEqual([
            'to-do',
            'in-progress',
            'in-review',
            'filed',
            'done',
            'not-needed',
        ]);
        expect(Object.values(FinanceCrmClientStatus)).toEqual(['active', 'paused', 'left']);
        expect(Object.values(FinanceCrmDutyState)).toEqual(['suggested', 'on', 'off', 'not-suggested']);
        expect(Object.values(FinanceCrmDutyAudience)).toEqual([
            'every-client',
            'vat-payers',
            'not-vat-payers',
            'employers',
            'companies',
            'sole-traders',
            'small-businesses',
            'by-hand',
        ]);
    });

    it('keeps the stored values of papers, and an action fits its column', () => {
        expect(Object.values(FinanceCrmPaperState)).toEqual(['new', 'checked', 'returned']);
        expect(Object.values(FinanceCrmPaperSource)).toEqual(['staff', 'client', 'link', 'chat']);
        for (const action of Object.values(FinanceCrmAccessAction)) expect(action.length).toBeLessThanOrEqual(32);
    });

    it('reads a calendar month and nothing else', () => {
        expect(FINANCE_CRM_MONTH_PATTERN.test('2026-11')).toBe(true);
        expect(FINANCE_CRM_MONTH_PATTERN.test('2026-13')).toBe(false);
        expect(FINANCE_CRM_MONTH_PATTERN.test('2026-11-01')).toBe(false);
    });

    it('has no state for late or waiting, which are worked out when read', () => {
        expect(Object.values(FinanceCrmJobState)).not.toContain('late');
        expect(Object.values(FinanceCrmJobState)).not.toContain('waiting');
    });

    it('sends every refusal as a kebab-case key', () => {
        for (const reason of Object.values(FinanceCrmRefusal)) {
            expect(reason).toMatch(/^[a-z]+(-[a-z]+)*$/);
        }
    });

    it('keeps the stored words of deletions and stuck notices', () => {
        expect(Object.values(FinanceCrmDeletionCause)).toEqual(['keeping-time', 'by-hand']);
        expect(Object.values(FinanceCrmStuckNoticeKind)).toEqual(['staff-reminder', 'client-message']);
    });

    it('keeps the stored words of asks and notices', () => {
        expect(Object.values(FinanceCrmAskKind)).toEqual(['document', 'employee', 'invoice', 'question', 'other']);
        expect(Object.values(FinanceCrmAskState)).toEqual(['new', 'taken', 'done', 'declined', 'withdrawn']);
        expect(Object.values(FinanceCrmNoticeAudience)).toEqual(['every-client', 'duty', 'chosen']);
    });

    it('keeps the words of fees and payments', () => {
        expect(Object.values(FinanceCrmFeeChargeKind)).toEqual(['monthly', 'extra']);
        expect(Object.values(FinanceCrmFeePaymentMethod)).toEqual(['bank-transfer', 'cash', 'card', 'other']);
        expect(Object.values(FinanceCrmFeeList)).toEqual(['behind', 'owing', 'all', 'without-fee']);
    });

    it('asks for a second step with the word identity uses', () => {
        expect(String(FinanceCrmRefusal.TWO_FACTOR_REQUIRED)).toBe(String(IdentityRefusal.TWO_FACTOR_REQUIRED));
    });

    it('starts from the shortest keeping time a firm may choose', () => {
        expect(FINANCE_CRM_LIMITS.keepYearsDefault).toBe(FINANCE_CRM_LIMITS.keepYearsMin);
    });

    it('takes a company or a personal code and nothing else', () => {
        expect(FINANCE_CRM_TAX_NUMBER_PATTERN.test('404000001')).toBe(true);
        expect(FINANCE_CRM_TAX_NUMBER_PATTERN.test('01000000001')).toBe(true);
        expect(FINANCE_CRM_TAX_NUMBER_PATTERN.test('4040000010')).toBe(false);
        expect(FINANCE_CRM_TAX_NUMBER_PATTERN.test('40400000a')).toBe(false);
    });

    it('keeps filing apart from working on a job, and the shared deadlines for Iveri alone', () => {
        expect(UserPermission.FINANCE_CRM_JOB_FILE).not.toBe(UserPermission.FINANCE_CRM_JOB_MANAGE);
        expect(isPlatformPermission(UserPermission.FINANCE_CRM_DEADLINE_MANAGE_ANY)).toBe(true);
        expect(ALL_USER_PERMISSIONS).not.toContain(UserPermission.FINANCE_CRM_DEADLINE_MANAGE_ANY);
    });
});
