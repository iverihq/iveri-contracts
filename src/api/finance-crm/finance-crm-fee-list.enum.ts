/** Which clients `GET /fees` lists. */
export enum FinanceCrmFeeList {
    /** Something is past its day. */
    BEHIND = 'behind',
    /** Something is owed, overdue or not. */
    OWING = 'owing',
    ALL = 'all',
    /** Active, and no monthly fee is agreed for this month. */
    WITHOUT_FEE = 'without-fee',
}
