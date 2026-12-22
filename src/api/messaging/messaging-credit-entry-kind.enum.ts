/** What moved a company's credits. The ledger is only added to, and always adds up to the balance. */
export enum MessagingCreditEntryKind {
    /** Iveri's staff gave them, with a reason. */
    GRANTED = 'granted',
    /** A confirmed purchase. */
    PURCHASED = 'purchased',
    /** Set aside for a message in the queue. */
    HELD = 'held',
    /** An operator accepted the message. */
    SPENT = 'spent',
    /** What was set aside came back: the operator refused, the person was on the stop list, or it was cancelled. */
    RETURNED = 'returned',
    /** Iveri's staff took some back, with a reason. */
    REMOVED = 'removed',
}
