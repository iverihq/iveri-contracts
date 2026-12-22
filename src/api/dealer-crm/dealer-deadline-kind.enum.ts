/** What must happen to a car or a shipment by a day somebody typed in. */
export enum DealerDeadlineKind {
    /** The last free day at the auction or the port; storage is charged afterwards. */
    FREE_STORAGE = 'free-storage',
    CUSTOMS_PAPERS = 'customs-papers',
    REGISTRATION = 'registration',
    /** The last day to take the car away from the auction or the seller. */
    COLLECTION = 'collection',
    /** The day the empty container goes back to its line. */
    CONTAINER_RETURN = 'container-return',
    OTHER = 'other',
}
