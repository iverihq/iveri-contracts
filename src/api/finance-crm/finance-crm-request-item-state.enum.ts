/** Where one asked-for paper stands. **Worked out from its papers when read**, never stored. */
export enum FinanceCrmRequestItemState {
    MISSING = 'missing',
    /** Something came and nobody has looked at it yet. */
    ARRIVED = 'arrived',
    CHECKED = 'checked',
    /** Everything that came was returned, so it is wanted again. */
    RETURNED = 'returned',
    /** The client, or staff for them, says there is none for this period. */
    NOTHING_TO_SEND = 'nothing-to-send',
}
