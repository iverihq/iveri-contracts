import { describe, expect, it } from 'vitest';

import { PARCEL_FILTER_NONE, ParcelOverviewTable } from './index.js';

describe('parcel overview contract', () => {
    it('keeps the overview table wire values', () => {
        expect(Object.values(ParcelOverviewTable)).toEqual([
            'figures',
            'category',
            'country',
            'shop',
            'person',
            'forwarder',
            'money-account',
            'month',
        ]);
    });

    it('names "none" in a filter with a value no id can take', () => {
        expect(PARCEL_FILTER_NONE).toBe('none');
    });
});
