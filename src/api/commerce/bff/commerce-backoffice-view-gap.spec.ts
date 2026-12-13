import { describe, expect, it } from 'vitest';

import { CommerceBackofficeViewGap } from '../index.js';

describe('commerce backoffice views', () => {
    it('keeps the gap words commerce-backoffice-web translates', () => {
        expect(Object.values(CommerceBackofficeViewGap)).toEqual(['unavailable', 'not-allowed']);
    });
});
