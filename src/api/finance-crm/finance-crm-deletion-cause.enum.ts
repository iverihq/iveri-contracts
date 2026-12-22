/** Why a client is, or was, deleted. */
export enum FinanceCrmDeletionCause {
    /** The firm's keeping time has passed. */
    KEEPING_TIME = 'keeping-time',
    /** Somebody at the firm asked for it. */
    BY_HAND = 'by-hand',
}
