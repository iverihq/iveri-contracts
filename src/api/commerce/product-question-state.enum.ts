/** Where a question stands, as the shop filters its list. Every question is in exactly one. */
export enum ProductQuestionState {
    /** Nobody answered yet, so only its author and the shop can read it. */
    WAITING = 'waiting',
    /** Answered, and on the product's page with its answer. */
    ANSWERED = 'answered',
    /** The shop chose not to show it, answered or not. Its author is told. */
    HIDDEN = 'hidden',
}
