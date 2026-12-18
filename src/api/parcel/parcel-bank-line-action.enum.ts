/** What an apply does with one line: attach it to existing entries, make it a manual entry, or ignore it. */
export enum ParcelBankLineAction {
    LINK = 'link',
    CREATE = 'create',
    IGNORE = 'ignore',
}
