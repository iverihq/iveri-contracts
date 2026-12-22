/** How often a deadline comes round. */
export enum FinanceCrmDutyFrequency {
    /** Once for every calendar month, due `monthOffset` months after it. */
    MONTHLY = 'monthly',
    /** Once for every quarter, due `monthOffset` months after its last month. */
    QUARTERLY = 'quarterly',
    /** On fixed days of the year, `dueDates`: one for a yearly return, several for payments in parts. */
    YEARLY = 'yearly',
}
