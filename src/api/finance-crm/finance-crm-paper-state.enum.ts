/** Whether somebody at the firm has looked at a paper. */
export enum FinanceCrmPaperState {
    /** Arrived and not looked at. The inbox is these. */
    NEW = 'new',
    /** Somebody looked and can use it. What staff add themselves starts here. */
    CHECKED = 'checked',
    /** Cannot be used, with the reason; what was asked for is still missing. */
    RETURNED = 'returned',
}
