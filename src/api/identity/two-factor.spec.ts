import { describe, expect, it } from 'vitest';

import { AuthenticationMethod, TwoFactorMethod } from './index.js';

describe('two-factor wire values', () => {
    it('keeps the methods a challenge offers', () => {
        expect(Object.values(TwoFactorMethod).sort()).toEqual(['email', 'recovery-code', 'totp']);
    });

    it('keeps the amr values every API may read', () => {
        expect(Object.values(AuthenticationMethod).sort()).toEqual(['email', 'otp', 'pwd', 'recovery']);
    });
});
