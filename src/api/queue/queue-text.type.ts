import type { Nullable } from '../../type/nil.type.js';

export type QueueLocale = 'ka' | 'en' | 'ru';

/** A name visitors read. Georgian is required; a missing language falls back to it. */
export interface QueueText {
    ka: string;
    en: Nullable<string>;
    ru: Nullable<string>;
}
