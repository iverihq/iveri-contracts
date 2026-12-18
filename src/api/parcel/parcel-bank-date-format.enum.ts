/** How a statement writes its dates. A time after the date is ignored. */
export enum ParcelBankDateFormat {
    ISO = 'yyyy-mm-dd',
    DAY_MONTH_YEAR_DOT = 'dd.mm.yyyy',
    DAY_MONTH_YEAR_SLASH = 'dd/mm/yyyy',
    MONTH_DAY_YEAR_SLASH = 'mm/dd/yyyy',
}
