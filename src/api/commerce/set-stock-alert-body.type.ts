/** Asking to be emailed when one variant is back in stock. Where to write is the shopper's own confirmed address. */
export interface SetStockAlertBody {
    /** The language the shopper reads the shop in, which the email is written in. */
    localeCode: string;
}
