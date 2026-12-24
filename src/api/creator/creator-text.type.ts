import type { Nullable } from '../../type/nil.type.js';

export type CreatorLocale = 'ka' | 'en' | 'ru';

/** Words a creator writes for viewers. Georgian is required; a missing language falls back to it. */
export interface CreatorText {
    ka: string;
    en: Nullable<string>;
    ru: Nullable<string>;
}
