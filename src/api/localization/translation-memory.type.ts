import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { TranslationMatchKind } from './translation-match-kind.enum.js';
import type { TranslationStatus } from './translation-status.enum.js';

/** One message that carries a given translation: where to find it, and how far along it is. */
export interface TranslationUse {
    namespaceKey: string;
    messageKey: string;
    status: TranslationStatus;
}

/**
 * One way another message already says this in the target language.
 *
 * Grouped by the translated text rather than listed per message: when `Cancel` is `Отмена` in
 * twelve namespaces, twelve identical rows bury the one that differs. `useCount` says how many
 * messages carry it and `uses` names a few of them, so a translator can open the one they trust.
 */
export interface TranslationMemorySuggestion {
    matchKind: TranslationMatchKind;

    /** 1 for an exact match; the trigram similarity, between 0 and 1, for a similar one. */
    similarity: number;

    /** The other message's source text, shown so a similar match's difference is visible. */
    sourceValue: string;

    /** Its translation in the requested locale, as stored. ICU MessageFormat. */
    value: string;

    /** How many messages carry this source and this translation. */
    useCount: number;

    /** At most five of them, approved ones first. */
    uses: TranslationUse[];
}

/**
 * `GET /api/v1/namespaces/:key/messages/:messageKey/translations/:localeCode/memory`.
 *
 * What other messages in the workspace already say in this locale for the same or nearly the same
 * source text. It reads and never writes: taking a suggestion fills the editor, and the translator
 * still saves it through the ordinary write, with its placeholder check.
 */
export interface TranslationMemory {
    localeCode: string;
    sourceLocaleCode: string;

    /** The message's own source text, which every suggestion is compared against. */
    sourceValue: string;

    /** Exact matches first, then similar ones by score; at most ten. */
    suggestions: TranslationMemorySuggestion[];
}

/** One spelling a source text has in a locale, and the messages that use it. */
export interface TranslationConsistencyVariant {
    /** The translation, as stored. Two variants differ once runs of whitespace are collapsed. */
    value: string;

    useCount: number;

    /** At most twenty of the messages, approved ones first. */
    uses: TranslationUse[];

    /**
     * Whether this spelling is the glossary's preferred translation (whitespace collapsed, case
     * kept). Always false when the group has no glossary term or the term has no translation here.
     */
    isPreferred: boolean;
}

/** The glossary term a consistency group's source text is, so the review can start from it. */
export interface TranslationConsistencyGlossary {
    termId: UUID;

    /** The term as the glossary writes it. */
    term: string;

    doNotTranslate: boolean;

    /**
     * The preferred translation in the report's locale: the term itself when it is not translated,
     * null when the glossary has none for this locale yet.
     */
    preferred: Nullable<string>;

    note: Nullable<string>;
}

/**
 * One source text that the workspace translates into one locale in more than one way.
 *
 * Not necessarily a mistake: `Open` as a button and `Open` as a status are one English word and
 * two Georgian ones. The report says where the words differ; the translator decides whether they
 * should.
 */
export interface TranslationConsistencyGroup {
    /** The source text, with runs of whitespace collapsed. Compared with case kept. */
    sourceValue: string;

    /** Messages with this source text that have a translation in the locale. */
    messageCount: number;

    /** Most used first. Always two or more. */
    variants: TranslationConsistencyVariant[];

    /**
     * The glossary term whose text this source text is, compared ignoring case and spacing, or null.
     * Only a whole source text counts here; a term inside a longer sentence is the editor's to show.
     */
    glossary: Nullable<TranslationConsistencyGlossary>;
}

/**
 * `GET /api/v1/translation-consistency?localeCode=&namespaceKey=&glossaryOnly=`.
 *
 * `glossaryOnly=true` keeps the groups whose source text is a glossary term.
 *
 * Groups ordered by how many messages they touch. With `namespaceKey`, only groups with at least
 * one message in that namespace — but each group still lists every variant in the workspace,
 * because the inconsistency is between namespaces.
 */
export interface TranslationConsistencyPage extends Paginated<TranslationConsistencyGroup> {
    localeCode: string;
    sourceLocaleCode: string;
}
