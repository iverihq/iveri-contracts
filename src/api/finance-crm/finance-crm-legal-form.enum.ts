/** The kind of client, as far as the deadlines need it: companies and sole traders owe different returns. */
export enum FinanceCrmLegalForm {
    LLC = 'llc',
    JOINT_STOCK = 'joint-stock',
    SOLE_TRADER = 'sole-trader',
    NON_PROFIT = 'non-profit',
    BRANCH = 'branch',
    COOPERATIVE = 'cooperative',
    OTHER = 'other',
}
