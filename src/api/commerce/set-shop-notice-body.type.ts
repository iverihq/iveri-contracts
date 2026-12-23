import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** Writing or changing the shop's notice: the whole of it each time, since a shop has at most one. */
export interface SetShopNoticeBody {
    /** Plain text, trimmed, 1 to `SHOP_NOTICE_TEXT_MAX_LENGTH` characters. */
    text: string;
    /** One of the shop's categories, opened by pressing the notice. Null or left out: no link. */
    categoryId?: Nullable<UUID>;
    /** `YYYY-MM-DD` in the shop's time zone, today or later. Null or left out: until the shop takes it down. */
    endsOn?: Nullable<string>;
}
