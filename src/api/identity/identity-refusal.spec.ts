import { describe, expect, it } from 'vitest';

import { IdentityRefusal } from './index.js';

describe('identity refusals', () => {
    it('keeps the wire values clients translate', () => {
        expect(Object.values(IdentityRefusal).sort()).toEqual([
            'account-inactive',
            'credentials-incorrect',
            'not-self-registered',
            'password-incorrect',
            'workspace-inactive',
        ]);
    });
});
