import type { ShopBreak } from './shop-break.type.js';

/** The shop's break as its panel sees it, planned or on. One that is over is not sent. */
export interface ShopBreakPlan extends ShopBreak {
    /** The first day without new orders, `YYYY-MM-DD` in the shop's time zone. */
    startsOn: string;
    /** Whether it is on today, by the shop's calendar. False: it is still ahead. */
    isActive: boolean;
}
