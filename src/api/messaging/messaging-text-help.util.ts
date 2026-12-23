import { MessagingTextEncoding } from './messaging-message.enum.js';
import { measureMessagingText } from './messaging-text.util.js';

/**
 * The letters that make a text cost more: each alone moves the whole text to the short parts of 70. In the order they appear,
 * each once. Empty when the text is in the long parts of 160. Shown as "one emoji makes 70 out of 160".
 */
export function findCostlyCharacters(text: string): string[] {
    const segments = Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text));

    return [...new Set(segments.map(({ segment }) => segment))].filter(
        (letter) => measureMessagingText(letter).encoding === MessagingTextEncoding.UNICODE,
    );
}

/** The national system of romanization of 2002, without its apostrophes: nobody types them in a message. */
const LATIN_OF_GEORGIAN: Readonly<Partial<Record<string, string>>> = Object.freeze({
    ა: 'a',
    ბ: 'b',
    გ: 'g',
    დ: 'd',
    ე: 'e',
    ვ: 'v',
    ზ: 'z',
    თ: 't',
    ი: 'i',
    კ: 'k',
    ლ: 'l',
    მ: 'm',
    ნ: 'n',
    ო: 'o',
    პ: 'p',
    ჟ: 'zh',
    რ: 'r',
    ს: 's',
    ტ: 't',
    უ: 'u',
    ფ: 'p',
    ქ: 'k',
    ღ: 'gh',
    ყ: 'q',
    შ: 'sh',
    ჩ: 'ch',
    ც: 'ts',
    ძ: 'dz',
    წ: 'ts',
    ჭ: 'ch',
    ხ: 'kh',
    ჯ: 'j',
    ჰ: 'h',
    '„': '"',
    '“': '"',
    '”': '"',
    '’': "'",
    '–': '-',
    '—': '-',
    '…': '...',
    '№': 'No.',
    '\u00A0': ' ',
});

/**
 * A Georgian text in Latin letters, so that 160 fit in one part instead of 70. Fields such as `{სახელი}` stay as they are,
 * and so does everything that is neither Georgian nor a mark that would cost as much.
 */
export function writeGeorgianInLatin(text: string): string {
    return text
        .split(/(\{[^{}]*\})/u)
        .map((part, index) => (index % 2 === 1 ? part : toLatin(part)))
        .join('');
}

const toLatin = (part: string): string =>
    // Capital Georgian letters (Mtavruli) are the same letters.
    Array.from(part, (letter) => LATIN_OF_GEORGIAN[letter] ?? LATIN_OF_GEORGIAN[letter.toLowerCase()] ?? letter).join(
        '',
    );
