import { describe, expect, it } from 'vitest';

import {
    measureMessagingText,
    MESSAGING_CHARGED_STATUSES,
    MESSAGING_FINAL_STATUSES,
    MESSAGING_TEST_RECIPIENTS,
    MessagingMessageStatus,
    MessagingRefusal,
    MessagingTextEncoding,
    normalizeGeorgianMobile,
} from './index.js';

const GEORGIAN_LETTER = '\u10d0';

describe('messaging contract', () => {
    it('counts parts in the GSM alphabet at its borders', () => {
        expect(measureMessagingText('a'.repeat(160))).toMatchObject({ partCount: 1, charactersLeft: 0 });
        expect(measureMessagingText('a'.repeat(161))).toMatchObject({ partCount: 2, charactersLeft: 145 });
        expect(measureMessagingText('a'.repeat(306)).partCount).toBe(2);
        expect(measureMessagingText('a'.repeat(307)).partCount).toBe(3);
        expect(measureMessagingText('')).toMatchObject({ partCount: 0, charactersLeft: 160 });
    });

    it('counts parts of any other letters at their borders', () => {
        expect(measureMessagingText(GEORGIAN_LETTER.repeat(70))).toMatchObject({
            encoding: MessagingTextEncoding.UNICODE,
            partCount: 1,
        });
        expect(measureMessagingText(GEORGIAN_LETTER.repeat(71)).partCount).toBe(2);
        expect(measureMessagingText(GEORGIAN_LETTER.repeat(134)).partCount).toBe(2);
        expect(measureMessagingText(GEORGIAN_LETTER.repeat(135)).partCount).toBe(3);
    });

    it('takes two places for the extension table and one for accented letters inside it', () => {
        for (const character of ['[', ']', '{', '}', '\\', '^', '~', '|', '€']) {
            expect(measureMessagingText(character)).toMatchObject({
                encoding: MessagingTextEncoding.GSM,
                characterCount: 2,
            });
        }
        expect(measureMessagingText('é')).toMatchObject({ encoding: MessagingTextEncoding.GSM, characterCount: 1 });
        expect(measureMessagingText('`').encoding).toBe(MessagingTextEncoding.UNICODE);
    });

    it('never splits a character of two places over two parts', () => {
        // 152 places, then a character of two: it moves to the next part, and one place stays empty.
        const text = `${'a'.repeat(152)}€${'a'.repeat(151)}`;
        expect(measureMessagingText(text)).toMatchObject({ characterCount: 305, partCount: 2, charactersLeft: 0 });
        expect(measureMessagingText(`${text}a`)).toMatchObject({ characterCount: 306, partCount: 3 });
        expect(measureMessagingText(`${GEORGIAN_LETTER.repeat(66)}😀${GEORGIAN_LETTER.repeat(66)}`).partCount).toBe(3);
    });

    it('keeps one form of a Georgian mobile number', () => {
        for (const written of [
            '555 12 34 56',
            '995555123456',
            '+995 555-12-34-56',
            '00995555123456',
            '(555) 123.456',
        ]) {
            expect(normalizeGeorgianMobile(written)).toEqual({ number: '+995555123456', refusal: null });
        }
    });

    it('tells a foreign number from a slip', () => {
        expect(normalizeGeorgianMobile('+4915112345678').refusal).toBe(MessagingRefusal.NUMBER_FOREIGN);
        for (const slip of ['', 'abc', '55512345', '5551234567', '+995322123456', '032 2 12 34 56']) {
            expect(normalizeGeorgianMobile(slip).refusal).toBe(MessagingRefusal.NUMBER_INVALID);
        }
    });

    it('charges for what an operator accepted and for nothing else', () => {
        expect(MESSAGING_CHARGED_STATUSES).not.toContain(MessagingMessageStatus.FAILED);
        expect(MESSAGING_CHARGED_STATUSES).not.toContain(MessagingMessageStatus.UNKNOWN);
        expect(MESSAGING_FINAL_STATUSES).not.toContain(MessagingMessageStatus.UNKNOWN);
        expect(MESSAGING_FINAL_STATUSES).not.toContain(MessagingMessageStatus.SENT);
    });

    it('offers test numbers the service itself would take', () => {
        for (const number of Object.values(MESSAGING_TEST_RECIPIENTS)) {
            expect(normalizeGeorgianMobile(number)).toEqual({ number, refusal: null });
        }
    });
});
