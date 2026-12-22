/** What a paper is, or what is being asked for. The name on screen when nobody wrote a better one. */
export enum FinanceCrmPaperKind {
    BANK_STATEMENT = 'bank-statement',
    SALES_INVOICE = 'sales-invoice',
    PURCHASE_INVOICE = 'purchase-invoice',
    WAYBILL = 'waybill',
    CASH_RECEIPT = 'cash-receipt',
    PAYROLL = 'payroll',
    CONTRACT = 'contract',
    LETTER = 'letter',
    /** What rs.ge gave back when a return was filed. Kept with its job. */
    FILING_RECEIPT = 'filing-receipt',
    OTHER = 'other',
}
