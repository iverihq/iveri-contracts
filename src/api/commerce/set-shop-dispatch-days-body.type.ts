/** How many calendar days the shop needs to send an order. */
export interface SetShopDispatchDaysBody {
    /** A whole number from 0 (the same day) to `SHOP_DISPATCH_DAYS_MAX`. */
    days: number;
}
