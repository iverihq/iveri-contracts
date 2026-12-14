import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';

import type { AuthSession } from './auth.type.js';
import type { TwoFactorMethod } from './two-factor-method.enum.js';

/**
 * The second step of a sign-in, issued by `POST /auth/login` once the password was right and the person has two-factor
 * turned on. Nothing is signed in yet: the client asks for a code and sends it to `POST /auth/login/two-factor`.
 *
 * Single use and short lived: it ends when a code is accepted, after five wrong codes, or at {@link expiresAt} (ten
 * minutes). A new one comes from signing in again with the password.
 */
export interface TwoFactorChallenge {
    /** Opaque. Sent back with the code; never shown to the person. */
    challengeId: string;

    /**
     * What this person may answer with, in the order a client should offer them: an authenticator code first when they
     * have one, an emailed code when their confirmed address has codes turned on, recovery codes while any are left.
     */
    methods: TwoFactorMethod[];

    expiresAt: IsoDateTime;
}

/** `POST /auth/login` when a second step is needed. Tell it apart from an `AuthSession` by the `twoFactor` key. */
export interface TwoFactorChallengeResult {
    twoFactor: TwoFactorChallenge;
}

/**
 * `POST /auth/login` (and accepting an invitation, or registering) in a workspace that requires two-factor, for a person
 * with nothing set up yet. The password was right; nothing is signed in until a method is set up.
 *
 * Present {@link enrollmentToken} as `Authorization: Bearer <enrollmentToken>` to exactly three routes:
 * `GET /auth/me/two-factor`, `POST /auth/me/two-factor/totp/setup` and `POST /auth/me/two-factor/totp/confirm` (plus
 * `POST /auth/me/two-factor/email` to choose emailed codes instead). Every other route answers 401. Confirming an
 * authenticator app returns the recovery codes and an `AuthSession`; turning emailed codes on returns the recovery
 * codes, and the person then signs in again and receives a code.
 */
export interface TwoFactorEnrollment {
    /** Opaque, single use, ten minutes. */
    enrollmentToken: string;
    expiresAt: IsoDateTime;
}

/** `POST /auth/login` when the workspace requires a second step the person has not set up. */
export interface TwoFactorEnrollmentResult {
    twoFactorEnrollment: TwoFactorEnrollment;
}

/**
 * `POST /auth/login/two-factor` — answer a {@link TwoFactorChallenge}. Answered with an `AuthSession`, or 401 with
 * `details.reason` `two-factor-code-incorrect` (with `details.attemptsLeft`), `two-factor-challenge-expired` or
 * `two-factor-attempts-exhausted`, or 400 `two-factor-method-unavailable` for a method the challenge did not offer.
 */
export interface VerifyTwoFactorLoginBody {
    challengeId: string;
    method: TwoFactorMethod;

    /** Six digits for a TOTP or emailed code; a recovery code as shown, with or without its dash, in any case. */
    code: string;
}

/**
 * `POST /auth/login/two-factor/email-code` — email a code for this challenge, in the person's language. Answered 204.
 * Refused with 409 `two-factor-email-code-cooldown` (and `details.retryAfterSeconds`) within a minute of the last one,
 * and 400 `two-factor-email-unavailable` when the challenge does not offer emailed codes.
 */
export interface RequestTwoFactorEmailCodeBody {
    challengeId: string;

    /** The language of the email. Unset falls back to the workspace's source locale. */
    localeCode?: Nullable<string>;
}

/** `GET /auth/me/two-factor` — what the signed-in person has set up. */
export interface TwoFactorStatus {
    totp: {
        enabled: boolean;
        enabledAt: Nullable<IsoDateTime>;
    };
    email: {
        enabled: boolean;

        /** Whether emailed codes could be turned on: only to a confirmed address. */
        available: boolean;
    };

    /** Unused recovery codes. Zero while no method is on. */
    recoveryCodesLeft: number;

    /** The workspace requires two-factor, so the last method cannot be turned off. */
    required: boolean;
}

/**
 * `POST /auth/me/two-factor/totp/setup` — begin adding an authenticator app. The current password is asked again; with
 * an enrollment token it is not (the password was checked moments before). Refused with 409
 * `two-factor-already-enabled` while an authenticator app is on.
 */
export interface StartTotpSetupBody {
    password?: string;
}

/**
 * An authenticator app being added, not yet on: nothing changes until a code from it is confirmed. Ends at
 * {@link expiresAt} (ten minutes); starting again issues a new secret.
 */
export interface TotpSetup {
    setupId: string;

    /** Base32, for people who type it in rather than scan. Shown once; never returned again. */
    secret: string;

    /** `otpauth://totp/Iveri:<workspace>:<email>?secret=…&issuer=Iveri`, what the QR code holds. */
    otpauthUri: string;

    /** The QR code as a standalone SVG document, drawn by identity so no client needs a QR library. */
    qrCodeSvg: string;

    expiresAt: IsoDateTime;
}

/**
 * `POST /auth/me/two-factor/totp/confirm` — a code from the app proves it was set up. Refused with 400
 * `two-factor-code-incorrect` (try again with the next code) or 404 `two-factor-setup-expired`.
 */
export interface ConfirmTotpSetupBody {
    setupId: string;
    code: string;
}

/**
 * Answer to turning a method on (`POST /auth/me/two-factor/totp/confirm`, `POST /auth/me/two-factor/email`).
 *
 * {@link recoveryCodes} holds ten new codes **only when this was the person's first method**, shown once and never
 * again; otherwise it is empty and the codes they already have still stand.
 */
export interface TwoFactorMethodEnabled {
    recoveryCodes: string[];

    /**
     * A signed-in session, only when the call was made with an enrollment token and the method proved itself (an
     * authenticator code). Null otherwise: with emailed codes the person signs in again and receives one.
     */
    session: Nullable<AuthSession>;
}

/** `POST /auth/me/two-factor/email` — turn emailed codes on. Refused with 400 `two-factor-email-unavailable` while the address is unconfirmed. */
export interface EnableEmailTwoFactorBody {
    /** Not needed with an enrollment token. */
    password?: string;
}

/**
 * `POST /auth/me/two-factor/email-code` — email the signed-in person a code, to prove themselves before turning a
 * method off or replacing recovery codes when they have no authenticator app. Answered 204; 409
 * `two-factor-email-code-cooldown` within a minute of the last one.
 */
export interface RequestOwnTwoFactorEmailCodeBody {
    localeCode?: Nullable<string>;
}

/**
 * `DELETE /auth/me/two-factor/totp`, `DELETE /auth/me/two-factor/email` and `POST /auth/me/two-factor/recovery-codes`.
 *
 * The password again, and a code from any method still on: an authenticator code, an emailed code
 * (`POST /auth/me/two-factor/email-code`) or an unused recovery code (which is spent). A wrong password is 403
 * `password-incorrect`, a wrong code 403 `two-factor-code-incorrect`. Turning off the last method in a workspace that
 * requires two-factor is 409 `two-factor-required`. Turning a method off signs the person out on every other device.
 */
export interface ConfirmTwoFactorChangeBody {
    password: string;
    code: string;
}

/** Ten new single-use recovery codes, shown once. The ones before them stop working. */
export interface RecoveryCodes {
    recoveryCodes: string[];
}
