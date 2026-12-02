import { describe, expect, it } from 'vitest';

import { IdentityRefusal } from './index.js';

describe('identity refusals', () => {
    it('keeps the wire values clients translate', () => {
        expect(Object.values(IdentityRefusal).sort()).toEqual(['not-self-registered', 'password-incorrect']);
    });
});
