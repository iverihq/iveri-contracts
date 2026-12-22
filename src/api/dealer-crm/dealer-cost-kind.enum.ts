/** What the company spent money on. */
export enum DealerCostKind {
    HAMMER_PRICE = 'hammer-price',
    AUCTION_FEES = 'auction-fees',
    CARRIAGE_ABROAD = 'carriage-abroad',
    SEA_FREIGHT = 'sea-freight',
    INSURANCE = 'insurance',
    PORT_HANDLING = 'port-handling',
    CUSTOMS = 'customs',
    STORAGE = 'storage',
    IMPORT_OTHER = 'import-other',
    PURCHASE_PRICE = 'purchase-price',
    REPAIR = 'repair',
    CLEANING = 'cleaning',
    REGISTRATION = 'registration',
    CARRIAGE_LOCAL = 'carriage-local',
    OTHER = 'other',
}

/** The costs of bringing a car here: all that `dealer-crm:import-cost:manage` shows. */
export const DEALER_IMPORT_COST_KINDS: readonly DealerCostKind[] = Object.freeze([
    DealerCostKind.HAMMER_PRICE,
    DealerCostKind.AUCTION_FEES,
    DealerCostKind.CARRIAGE_ABROAD,
    DealerCostKind.SEA_FREIGHT,
    DealerCostKind.INSURANCE,
    DealerCostKind.PORT_HANDLING,
    DealerCostKind.CUSTOMS,
    DealerCostKind.STORAGE,
    DealerCostKind.IMPORT_OTHER,
]);

/** The bills one container's cars can share: none is the price of a car or a tax on one. */
export const DEALER_SHARED_COST_KINDS: readonly DealerCostKind[] = Object.freeze([
    DealerCostKind.CARRIAGE_ABROAD,
    DealerCostKind.SEA_FREIGHT,
    DealerCostKind.INSURANCE,
    DealerCostKind.PORT_HANDLING,
    DealerCostKind.STORAGE,
    DealerCostKind.IMPORT_OTHER,
]);
