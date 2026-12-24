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

/** Why a route holds itself. A person who stops one sets `MessagingRouteState.PAUSED` instead. */
export enum MessagingRouteHoldReason {
    /** There is no connection to the operator, so nothing was handed over. */
    NO_CONNECTION = 'no-connection',
    /** The operator let several messages in a row go without an answer. */
    NO_ANSWER = 'no-answer',
}

/** What an operator's limit counts. */
export enum MessagingRouteLimitUnit {
    PARTS = 'parts',
    MESSAGES = 'messages',
}
