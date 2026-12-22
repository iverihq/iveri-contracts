import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { MessagingTenantScope } from './messaging-message.type.js';
import type { MessagingOtpStatus } from './messaging-otp-status.enum.js';

/** The languages a code's text is written in. */
export const MESSAGING_LOCALES = Object.freeze(['ka', 'en', 'ru'] as const);

export type MessagingLocale = (typeof MESSAGING_LOCALES)[number];

/** `POST /otp/challenges`, with an `Idempotency-Key`. The code is never answered. */
export interface CreateMessagingOtpRequest extends MessagingTenantScope {
    recipient: string;
    /** What the code is for, in the caller's words: `login`. Never shown to the person. */
    purpose: string;
    locale?: MessagingLocale;
    senderName?: string;
    /** To `MESSAGING_TEST_RECIPIENTS` only. The code is always `MESSAGING_TEST_CODE`. */
    isTest?: boolean;
}

/** The code of every test challenge. */
export const MESSAGING_TEST_CODE = '000000';

export interface MessagingOtpChallenge {
    id: UUID;
    status: MessagingOtpStatus;
    attemptsLeft: number;
    /** Parts of the code's text, which are its credits. */
    partCount: number;
    expiresAt: IsoDateTime;
    isTest: boolean;
}

/** `POST /otp/challenges/:id/verify`. A wrong code is a 400 with `code-wrong` and `details.attemptsLeft`. */
export interface VerifyMessagingOtpRequest extends MessagingTenantScope {
    code: string;
}

/** `GET /otp/settings?tenantId=`, and the answer of `PUT /otp/settings`. */
export interface MessagingOtpSettings {
    /** The company's name inside the text. Null uses the workspace's name. */
    companyName: Nullable<string>;
    /** Used when a request names no language. */
    locale: MessagingLocale;
}

/** `PUT /otp/settings`. */
export interface UpdateMessagingOtpSettingsRequest extends MessagingOtpSettings, MessagingTenantScope {}
