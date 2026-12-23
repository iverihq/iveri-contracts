/** Where something a client asked for stands. Late is worked out when read, never stored. */
export enum FinanceCrmAskState {
    /** Nobody at the firm has taken it. */
    NEW = 'new',

    /** Somebody at the firm works on it. */
    TAKEN = 'taken',
    DONE = 'done',

    /** The firm will not do it, and says why. */
    DECLINED = 'declined',

    /** Whoever asked no longer needs it. */
    WITHDRAWN = 'withdrawn',
}
