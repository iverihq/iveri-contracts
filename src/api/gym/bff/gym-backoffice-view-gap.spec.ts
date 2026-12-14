import { describe, expect, it } from 'vitest';

import { GymBackofficeViewGap } from '../index.js';

describe('gym backoffice views', () => {
    it('keeps the gap words gym-backoffice-web translates', () => {
        expect(Object.values(GymBackofficeViewGap)).toEqual(['unavailable', 'not-allowed']);
    });
});
