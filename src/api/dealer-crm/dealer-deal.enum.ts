export enum DealerDealKind {
    /** The company imports a car for the client, who pays its costs and a fee. */
    IMPORT_SERVICE = 'import-service',
    /** The client buys one of the company's own cars. */
    SALE = 'sale',
}

export enum DealerDealStatus {
    OPEN = 'open',
    /** The car was handed over. */
    COMPLETED = 'completed',
    /** The client withdrew. The car keeps its costs and history and can be sold to somebody else. */
    WITHDRAWN = 'withdrawn',
}

/** What a client is charged for. */
export enum DealerChargeKind {
    CAR = 'car',
    CARRIAGE = 'carriage',
    CUSTOMS = 'customs',
    SERVICE_FEE = 'service-fee',
    REPAIR = 'repair',
    REGISTRATION = 'registration',
    OTHER = 'other',
    /** What the company keeps when a client withdraws, as their contract says. Only a withdrawal writes it. */
    KEPT_ON_WITHDRAWAL = 'kept-on-withdrawal',
}
