/** What importing one row of a client list does. */
export enum FinanceCrmImportAction {
    ADD = 'add',
    /** A client with this tax number is already here, so the row changes nothing: an import never overwrites. */
    ALREADY_HERE = 'already-here',
    /** The row cannot be read; `problems` says why. */
    SKIP = 'skip',
}
