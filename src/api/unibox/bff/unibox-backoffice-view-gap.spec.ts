import { describe, expect, it } from 'vitest';

import { UniboxBackofficeViewGap } from '../index.js';

describe('unibox backoffice views', () => {
    it('keeps the gap words unibox-backoffice-web translates', () => {
        expect(Object.values(UniboxBackofficeViewGap)).toEqual(['unavailable', 'not-allowed']);
    });
});
