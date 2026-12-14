import type { AuthSession } from './auth.type.js';
import type { TwoFactorChallengeResult, TwoFactorEnrollmentResult } from './two-factor.type.js';

/**
 * What `POST /auth/login` answers once the password is right, and what accepting an invitation or registering answers:
 * a session, a second step to pass ({@link TwoFactorChallengeResult}, the `twoFactor` key), or, in a workspace that
 * requires two-factor, an authenticator to set up first ({@link TwoFactorEnrollmentResult}, `twoFactorEnrollment`).
 *
 * A wrong password is still the single `credentials-incorrect` refusal: nobody learns whether an account has two-factor
 * without its password.
 */
export type LoginResult = AuthSession | TwoFactorChallengeResult | TwoFactorEnrollmentResult;
