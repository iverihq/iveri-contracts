/** Which clients a deadline is suggested for, worked out from a client's own facts. A person has the last word. */
export enum FinanceCrmDutyAudience {
    EVERY_CLIENT = 'every-client',
    VAT_PAYERS = 'vat-payers',
    NOT_VAT_PAYERS = 'not-vat-payers',
    EMPLOYERS = 'employers',
    /** Every legal form but a sole trader. */
    COMPANIES = 'companies',
    SOLE_TRADERS = 'sole-traders',
    SMALL_BUSINESSES = 'small-businesses',
    /** Suggested for nobody; a person switches it on for each client that owes it. */
    BY_HAND = 'by-hand',
}
