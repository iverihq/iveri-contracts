import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** The shop's notice as its panel sees it, also after its last day, so the shop can use the words again. */
export interface ShopNoticePlan {
    text: string;
    /** Null: no link, or the category was deleted since. */
    categoryId: Nullable<UUID>;
    /** The last day it is shown, `YYYY-MM-DD` in the shop's time zone. Null: until the shop takes it down. */
    endsOn: Nullable<string>;
    /** Whether shoppers see it today, by the shop's calendar. */
    isActive: boolean;
}
