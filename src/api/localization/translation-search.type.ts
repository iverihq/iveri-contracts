import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';

import type { TranslationStatus } from './translation-status.enum.js';

/** One message whose text holds the words somebody looked for, in the source language or in the one asked about. */
export interface TranslationSearchHit {
    namespaceKey: string;
    messageKey: string;

    /** Where the text appears, as its author wrote it. */
    description: Nullable<string>;

    /** The text in the source language. ICU MessageFormat, as stored. */
    sourceValue: string;

    /** Its translation in the requested locale, or null while there is none. ICU MessageFormat, as stored. */
    value: Nullable<string>;

    /** The translation's status; `missing` while there is none. */
    status: TranslationStatus;
}

/**
 * `GET /api/v1/translation-search?q=&localeCode=`.
 *
 * Finds a text by the words seen on a screen, in every namespace of the workspace at once. Every word has to stand in
 * the same text, the source or the translation, in any order and ignoring case; or `q` is part of the message's key. A
 * word made of digits only is not looked for beside other words, because a screen shows a number where the text holds a
 * placeholder.
 *
 * The very text comes first, then texts holding the words in that order, then the rest; shorter ones first.
 */
export interface TranslationSearchPage extends Paginated<TranslationSearchHit> {
    localeCode: string;
    sourceLocaleCode: string;
}
