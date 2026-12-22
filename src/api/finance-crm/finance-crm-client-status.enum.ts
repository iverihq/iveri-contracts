/** Whether the firm works for a client company now. Only an active client gets new jobs. */
export enum FinanceCrmClientStatus {
    ACTIVE = 'active',
    /** The work has stopped for a while: nothing new is made, and what is open stays open. */
    PAUSED = 'paused',
    /** The client has gone. Its untouched jobs after its last day are removed; its history stays. */
    LEFT = 'left',
}
