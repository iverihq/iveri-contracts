import { describe, expect, it } from 'vitest';

import { ConduitBackofficeViewGap } from '../index.js';

describe('conduit backoffice views', () => {
    it('keeps the gap words conduit-backoffice-web translates', () => {
        expect(Object.values(ConduitBackofficeViewGap)).toEqual(['unavailable', 'not-allowed']);
    });
});
