import { describe, expect, it } from 'vitest';

import {
    ParcelBusinessExpenseCategory,
    ParcelBusinessProfitGroup,
    ParcelBusinessReportTable,
    ParcelCostSplitBasis,
    ParcelLedgerKind,
    ParcelRefusal,
    ParcelSaleChannel,
    ParcelStockMovementKind,
} from './index.js';

describe('parcel reseller contract', () => {
    it('keeps the channels Roma named first', () => {
        expect(Object.values(ParcelSaleChannel)).toEqual(['instagram', 'facebook', 'mymarket', 'in-person', 'other']);
    });

    it('keeps the stock movement and split wire values', () => {
        expect(Object.values(ParcelStockMovementKind)).toEqual([
            'receipt',
            'sale',
            'sale-return',
            'return-to-shop',
            'gift',
            'write-off',
        ]);
        expect(Object.values(ParcelCostSplitBasis)).toEqual(['weight', 'value', 'manual']);
    });

    it('adds the business ledger kinds', () => {
        expect(Object.values(ParcelLedgerKind)).toEqual(
            expect.arrayContaining(['sale', 'sale-refund', 'business-expense']),
        );
    });

    it('names the refusal a later receipt of a parcel meets when it gives a split', () => {
        expect(ParcelRefusal.SPLIT_FIXED).toBe('split-fixed');
    });

    it('keeps every reseller enum kebab-case', () => {
        const values = [
            ...Object.values(ParcelBusinessExpenseCategory),
            ...Object.values(ParcelBusinessProfitGroup),
            ...Object.values(ParcelBusinessReportTable),
        ];

        for (const value of values) expect(value).toMatch(/^[a-z]+(-[a-z0-9]+)*$/);
    });
});
