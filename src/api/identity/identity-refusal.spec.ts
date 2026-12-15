import { describe, expect, it } from 'vitest';

import { IdentityRefusal } from './index.js';

describe('identity refusals', () => {
    it('keeps the wire values clients translate', () => {
        expect(Object.values(IdentityRefusal).sort()).toEqual([
            'account-inactive',
            'credentials-incorrect',
            'not-self-registered',
            'password-incorrect',
            'two-factor-already-enabled',
            'two-factor-attempts-exhausted',
            'two-factor-challenge-expired',
            'two-factor-code-incorrect',
            'two-factor-email-code-cooldown',
            'two-factor-email-unavailable',
            'two-factor-enrollment-required',
            'two-factor-method-unavailable',
            'two-factor-not-enabled',
            'two-factor-policy-locked',
            'two-factor-required',
            'two-factor-reset-exceeds-caller',
            'two-factor-reset-operator-workspace',
            'two-factor-reset-self',
            'two-factor-setup-expired',
            'workspace-inactive',
        ]);
    });
});
