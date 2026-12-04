import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** How a glossary term is preferably written in one locale. */
export interface GlossaryTermTranslation {
    /** A tenant locale code, lowercased. Never the source locale: the term itself is the source text. */
    localeCode: string;

    /** Plain text, not ICU: a term is a word or a short phrase, never a message with placeholders. */
    value: string;
}

/**
 * One word or short phrase of the source language and how the workspace prefers to translate it.
 *
 * A translator's tool. It informs and never acts: nothing rewrites a translation to match a term,
 * and nothing refuses a save or a release because a translation does not use it. A Russian
 * `Войти` beside a glossary entry reading `Вход` is a question for the translator, not an error.
 */
export interface GlossaryTerm {
    id: UUID;

    /** As the translator wrote it, in the source locale. Unique in the tenant ignoring case and spacing. */
    term: string;

    /** When to use it, what to avoid. Free text for the next translator. */
    note: Nullable<string>;

    /**
     * Kept as it is in every language — a brand or product name such as `Baasi`. Such a term has
     * no translations; its preferred form in every locale is the term itself.
     */
    doNotTranslate: boolean;

    /** One per locale that has a preferred translation, ordered by locale code. */
    translations: GlossaryTermTranslation[];

    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

/**
 * `GET /api/v1/glossary/terms`. The whole glossary, ordered by term.
 *
 * Unpaged on purpose: a workspace keeps hundreds of terms, not millions, and the editor matches
 * every message on screen against all of them. The service refuses a term past its limit rather
 * than letting the list grow past what a client can hold.
 */
export interface GlossaryTermList {
    items: GlossaryTerm[];

    /** How many terms the workspace may hold. */
    limit: number;
}

/** `POST /api/v1/glossary/terms`. */
export interface CreateGlossaryTermBody {
    term: string;
    note?: Nullable<string>;
    doNotTranslate?: boolean;

    /** Refused alongside `doNotTranslate: true`, which has no translations. */
    translations?: GlossaryTermTranslation[];
}

/** `PATCH /api/v1/glossary/terms/:id`. `translations`, when sent, replaces the whole set. */
export interface UpdateGlossaryTermBody {
    term?: string;
    note?: Nullable<string>;
    doNotTranslate?: boolean;
    translations?: GlossaryTermTranslation[];
}
