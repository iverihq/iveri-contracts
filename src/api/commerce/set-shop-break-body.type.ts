import type { Nullable } from '../../type/nil.type.js';

/** Planning or changing the shop's break: the whole of it each time, since a shop has at most one. */
export interface SetShopBreakBody {
    /** `YYYY-MM-DD` in the shop's time zone. Left out: today. */
    startsOn?: string;
    /** The first day open again, after `startsOn` and after today. Null or left out: until the shop ends it by hand. */
    reopensOn?: Nullable<string>;
    /** Plain text, trimmed, at most `SHOP_BREAK_MESSAGE_MAX_LENGTH` characters. */
    message?: Nullable<string>;
}
