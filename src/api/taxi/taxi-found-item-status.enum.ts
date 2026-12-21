/** Where something a driver found in the car stands. The company ends it one of two ways; nothing reopens it. */
export enum TaxiFoundItemStatus {
    OPEN = 'open',
    /** The company gave it back to the passenger. */
    HANDED_BACK = 'handed-back',
    /** The company stopped keeping it for the passenger: it was not theirs, or nobody came. */
    UNCLAIMED = 'unclaimed',
}
