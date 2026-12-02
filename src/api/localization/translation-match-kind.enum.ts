/**
 * How a translation memory suggestion's source text relates to the message being translated.
 *
 * Two kinds and no third, because the panel shows them differently and a translator acts on them
 * differently: an exact match is the same English, so its translation can be taken as it stands;
 * a similar one is different English, so its source is shown beside it and the translator decides
 * what to change.
 */
export enum TranslationMatchKind {
    /** The same source text once runs of whitespace are collapsed and the ends trimmed. */
    EXACT = 'exact',

    /**
     * Source text that is close but not the same, scored by trigram similarity. A difference of
     * case alone lands here too, because `Cancel` and `cancel` can need different words.
     */
    SIMILAR = 'similar',
}
