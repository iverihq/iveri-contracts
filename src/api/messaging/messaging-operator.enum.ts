/** Georgia's mobile operators. Each has its own contract, so each is its own route. */
export enum MessagingOperator {
    MAGTI = 'magti',
    SILKNET = 'silknet',
    CELLFIE = 'cellfie',
}

export enum MessagingRouteState {
    /** No contract, or switched off. A message to this operator's people is refused before anything is charged. */
    CLOSED = 'closed',
    /** Stopped for a while. Accepted messages wait. */
    PAUSED = 'paused',
    LIVE = 'live',
}
