/** Where something found is now. */
export enum GymFoundItemStatus {
    /** The gym has it. */
    HERE = 'here',
    /** Handed over to whoever lost it. */
    RETURNED = 'returned',
    /** Nobody came for it, and the gym no longer has it. */
    GONE = 'gone',
}
