import { describe, expect, it } from 'vitest';

import { findCostlyCharacters, MessagingTextEncoding, measureMessagingText, writeGeorgianInLatin } from './index.js';

describe('findCostlyCharacters', () => {
    it('names each letter that shortens the parts, once and in order', () => {
        expect(findCostlyCharacters('Sale! 🎉 -20% 🎉 ყველაფერზე ყ')).toEqual([
            '🎉',
            'ყ',
            'ვ',
            'ე',
            'ლ',
            'ა',
            'ფ',
            'რ',
            'ზ',
        ]);
    });

    it('keeps an emoji of several parts whole', () => {
        expect(findCostlyCharacters('Hi 👨‍👩‍👧 👍🏽')).toEqual(['👨‍👩‍👧', '👍🏽']);
    });

    it('names none in a text that fits 160, also with letters of two places', () => {
        expect(findCostlyCharacters('Price: 20 € [today]\nñ ü')).toEqual([]);
        expect(findCostlyCharacters('')).toEqual([]);
    });
});

describe('writeGeorgianInLatin', () => {
    it('writes every Georgian letter with ones that fit 160', () => {
        const alphabet = 'აბგდევზთიკლმნოპჟრსტუფქღყშჩცძწჭხჯჰ';
        const latin = writeGeorgianInLatin(alphabet);

        expect(Array.from(alphabet)).toHaveLength(33);
        expect(latin).toBe('abgdevztiklmnopzhrstupkghqshchtsdztschkhjh');
        expect(measureMessagingText(latin).encoding).toBe(MessagingTextEncoding.GSM);
    });

    it('leaves fields, numbers, addresses and other letters alone', () => {
        expect(writeGeorgianInLatin('გამარჯობა, {firstName}! {ვადა}: 20% https://example.ge/a')).toBe(
            'gamarjoba, {firstName}! {ვადა}: 20% https://example.ge/a',
        );
        expect(writeGeorgianInLatin('Привет 🎉')).toBe('Привет 🎉');
    });

    it('takes the quotation marks and dashes that cost as much as a letter', () => {
        expect(writeGeorgianInLatin('„ნარიკალა“ – ᲐᲮᲐᲚᲘ…')).toBe('"narikala" - akhali...');
    });

    it('takes a text without fields apart from a brace nobody closed', () => {
        expect(writeGeorgianInLatin('{ა')).toBe('{a');
    });
});
