import { describe, expect, it } from 'vitest';

import { DealerBackofficeViewGap } from '../index.js';

describe('dealer-crm backoffice views', () => {
    it('keeps the gap words dealer-crm-backoffice-web translates', () => {
        expect(Object.values(DealerBackofficeViewGap)).toEqual(['unavailable', 'not-allowed']);
    });
});
