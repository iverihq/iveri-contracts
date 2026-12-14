import { describe, expect, it } from 'vitest';

import { TaxiAppViewGap } from '../index.js';

describe('taxi-app views', () => {
    it('keeps the gap words taxi-app reads', () => {
        expect(Object.values(TaxiAppViewGap)).toEqual(['unavailable', 'not-found']);
    });
});
