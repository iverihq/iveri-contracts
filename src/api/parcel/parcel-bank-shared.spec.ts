import { describe, expect, it } from 'vitest';

import {
    ParcelBankColumn,
    ParcelBankDateFormat,
    ParcelBankLineAction,
    ParcelBankLineState,
    ParcelBankPreset,
    ParcelBankStatementStatus,
    ParcelCostSplitMethod,
} from './index.js';

describe('parcel bank statements and shared costs', () => {
    it('keeps the wire values clients store in addresses and tables', () => {
        expect(Object.values(ParcelBankPreset)).toEqual(['generic', 'bank-of-georgia', 'tbc']);
        expect(Object.values(ParcelBankColumn)).toEqual([
            'date',
            'amount',
            'debit',
            'credit',
            'currency',
            'description',
            'reference',
            'balance',
        ]);
        expect(Object.values(ParcelBankDateFormat)).toEqual(['yyyy-mm-dd', 'dd.mm.yyyy', 'dd/mm/yyyy', 'mm/dd/yyyy']);
        expect(Object.values(ParcelBankLineState)).toEqual([
            'matched',
            'suggested',
            'new-entry',
            'already-imported',
            'linked',
            'created',
            'ignored',
            'month-closed',
            'unreadable',
        ]);
        expect(Object.values(ParcelBankLineAction)).toEqual(['link', 'create', 'ignore']);
        expect(Object.values(ParcelBankStatementStatus)).toEqual(['needs-mapping', 'review', 'applied']);
        expect(Object.values(ParcelCostSplitMethod)).toEqual(['equal', 'amount', 'share']);
    });
});
