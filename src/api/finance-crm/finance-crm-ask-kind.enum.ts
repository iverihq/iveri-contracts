/** What a client's person asks the firm for. */
export enum FinanceCrmAskKind {
    /** A certificate, a statement or a copy. */
    DOCUMENT = 'document',

    /** Somebody starts, leaves or changes at the company. */
    EMPLOYEE = 'employee',

    /** An invoice or a waybill to make or put right. */
    INVOICE = 'invoice',
    QUESTION = 'question',
    OTHER = 'other',
}
