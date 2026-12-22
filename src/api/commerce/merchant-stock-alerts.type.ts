import type { MerchantStockAlert } from './merchant-stock-alert.type.js';

/** What shoppers wait for in a shop, the most wanted first. */
export interface MerchantStockAlerts {
    /** How many variants somebody waits for; `items` holds the first few. */
    total: number;
    items: MerchantStockAlert[];
}
