import { describe, expect, it } from 'vitest';

import { TaxiWebViewGap } from '../index.js';

describe('taxi-web views', () => {
    it('keeps the gap words taxi-web translates', () => {
        expect(Object.values(TaxiWebViewGap)).toEqual(['unavailable', 'not-allowed']);
    });
});
