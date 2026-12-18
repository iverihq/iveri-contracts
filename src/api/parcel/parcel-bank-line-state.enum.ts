/**
 * Where one statement line stands.
 *
 * - `matched`: one ledger entry (or one order's own entries together) fits its amount, its window and its name.
 * - `suggested`: something fits, but more than one candidate or no name: the person chooses.
 * - `new-entry`: nothing fits; it can become a manual entry or be ignored.
 * - `already-imported`: the same line was settled before on this account (an overlapping statement).
 * - `linked`, `created`, `ignored`: settled by an apply.
 * - `month-closed`: nothing fits and its month is closed, so it can only be ignored or linked as a record.
 * - `unreadable`: the row's date or amount could not be read; it is shown and never applied.
 */
export enum ParcelBankLineState {
    MATCHED = 'matched',
    SUGGESTED = 'suggested',
    NEW_ENTRY = 'new-entry',
    ALREADY_IMPORTED = 'already-imported',
    LINKED = 'linked',
    CREATED = 'created',
    IGNORED = 'ignored',
    MONTH_CLOSED = 'month-closed',
    UNREADABLE = 'unreadable',
}
