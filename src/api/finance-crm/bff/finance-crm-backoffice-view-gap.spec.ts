import { describe, expect, it } from 'vitest';

import { FinanceCrmBackofficeViewGap } from '../index.js';

describe('finance-crm backoffice views', () => {
    it('keeps the gap words finance-crm-backoffice-web translates', () => {
        expect(Object.values(FinanceCrmBackofficeViewGap)).toEqual(['unavailable', 'not-allowed']);
    });
});
