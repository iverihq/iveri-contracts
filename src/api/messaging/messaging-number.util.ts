import { MessagingRefusal } from './messaging-refusal.enum.js';

export type NormalizedMobile =
    | { number: string; refusal: null }
    | { number: null; refusal: MessagingRefusal.NUMBER_INVALID | MessagingRefusal.NUMBER_FOREIGN };

const INVALID: NormalizedMobile = Object.freeze({ number: null, refusal: MessagingRefusal.NUMBER_INVALID });
const FOREIGN: NormalizedMobile = Object.freeze({ number: null, refusal: MessagingRefusal.NUMBER_FOREIGN });

/**
 * A Georgian mobile number as people write it (`5XX XX XX XX`, `995…`, `+995…`, `00995…`) in the one form that is kept,
 * `+9955XXXXXXXX`. Spaces, dashes, dots and brackets are ignored. Anything else is refused with the reason: a number of
 * another country is told apart from a slip, because only Georgian ones are sent to.
 */
export function normalizeGeorgianMobile(input: string): NormalizedMobile {
    const compact = input.trim().replace(/[\s\-.()\u00a0]/gu, '');
    if (!/^\+?\d+$/u.test(compact)) return INVALID;

    const isInternational = compact.startsWith('+') || compact.startsWith('00');
    const digits = compact.replace(/^(?:\+|00)/u, '');

    if (/^9955\d{8}$/u.test(digits)) return { number: `+${digits}`, refusal: null };
    if (!isInternational && /^5\d{8}$/u.test(digits)) return { number: `+995${digits}`, refusal: null };
    if (isInternational && !digits.startsWith('995') && /^[1-9]\d{6,14}$/u.test(digits)) return FOREIGN;
    return INVALID;
}
