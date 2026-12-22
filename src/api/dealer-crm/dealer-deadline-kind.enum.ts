/** What must happen to a car by a day somebody typed in. */
export enum DealerDeadlineKind {
    /** The last free day at the auction or the port; storage is charged afterwards. */
    FREE_STORAGE = 'free-storage',
    CUSTOMS_PAPERS = 'customs-papers',
    REGISTRATION = 'registration',
    OTHER = 'other',
}
