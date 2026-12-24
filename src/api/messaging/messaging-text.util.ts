import { MESSAGING_PART_SIZE } from './messaging-limits.constant.js';
import { MessagingTextEncoding } from './messaging-message.enum.js';

/**
 * GSM 03.38, the basic table: one place of 7 bits each. Georgian letters, the lari sign, a backtick and the curly
 * quotes a phone's keyboard puts in are not here, and one of them is enough to send the whole text in 16 bits a
 * character.
 */
const GSM_BASIC = new Set(
    '@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !"#¤%&\'()*+,-./0123456789:;<=>?' +
        '¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà',
);

/** GSM 03.38, the extension table: an escape and the character, so two places each. */
const GSM_EXTENDED = new Set('\f^{}\\[~]|€');

export interface MessagingTextMeasure {
    encoding: MessagingTextEncoding;
    /** Places taken, not letters: `€` takes two in the GSM alphabet, an emoji two or more in the other one. */
    characterCount: number;
    /** Places left in the last part. */
    charactersLeft: number;
    /** Nought for an empty text. */
    partCount: number;
}

/**
 * How many parts a text takes, which is what it costs for each person. One letter outside the GSM alphabet moves the
 * whole text to the short parts, because a text is sent in one alphabet: 100 Latin letters are one part, and with one
 * Georgian letter among them two. Why the parts are that long is written at `MESSAGING_PART_SIZE`.
 *
 * A character of two places is never split over two parts, so a longer text can take one part more than its length
 * alone says.
 */
export function measureMessagingText(text: string): MessagingTextMeasure {
    const characters = Array.from(text);
    const isGsm = characters.every((character) => GSM_BASIC.has(character) || GSM_EXTENDED.has(character));
    const encoding = isGsm ? MessagingTextEncoding.GSM : MessagingTextEncoding.UNICODE;
    const size = MESSAGING_PART_SIZE[encoding];
    // Outside the GSM alphabet a place is 16 bits, as in JavaScript's own strings, so `length` counts an emoji as two.
    const places = characters.map((character) => (isGsm ? (GSM_EXTENDED.has(character) ? 2 : 1) : character.length));
    const characterCount = places.reduce((sum, count) => sum + count, 0);

    if (characterCount === 0) return { encoding, characterCount, charactersLeft: size.single, partCount: 0 };
    if (characterCount <= size.single) {
        return { encoding, characterCount, charactersLeft: size.single - characterCount, partCount: 1 };
    }

    let partCount = 1;
    let taken = 0;
    for (const count of places) {
        if (taken + count > size.multi) {
            partCount += 1;
            taken = 0;
        }
        taken += count;
    }
    return { encoding, characterCount, charactersLeft: size.multi - taken, partCount };
}
