import type { Nullable } from '../../type/nil.type.js';

/** Setting or moving the day an order leaves the shop. A later day than the shopper was told is emailed to them. */
export interface SetOrderSendByBody {
    /** `YYYY-MM-DD` in the shop's time zone, from today to `ORDER_SEND_BY_MAX_DAYS_AHEAD` days ahead. */
    on: string;
    /** Plain text, trimmed, at most `ORDER_SEND_BY_NOTE_MAX_LENGTH` characters. Left out: kept. Null or blank: cleared. */
    note?: Nullable<string>;
}
