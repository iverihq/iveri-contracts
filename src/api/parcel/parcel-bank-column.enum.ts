/**
 * What a statement column holds. `amount` is one signed column; `debit` and `credit` are the two-column form, money
 * out and money in. A mapping names `amount`, or `debit` and `credit`, never both forms.
 */
export enum ParcelBankColumn {
    DATE = 'date',
    AMOUNT = 'amount',
    DEBIT = 'debit',
    CREDIT = 'credit',
    CURRENCY = 'currency',
    DESCRIPTION = 'description',
    REFERENCE = 'reference',
    BALANCE = 'balance',
}
