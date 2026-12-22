/**
 * Where a car is. One path for every car, with the steps it does not need left out: a car bought here starts at
 * `IN_YARD`. "For sale", "reserved" and "sold" are not stages, because a car can be reserved while at sea: they come
 * from its price and its deal.
 */
export enum DealerCarStage {
    BOUGHT = 'bought',
    COLLECTED = 'collected',
    AT_ORIGIN_PORT = 'at-origin-port',
    AT_SEA = 'at-sea',
    AT_DESTINATION_PORT = 'at-destination-port',
    CLEARED = 'cleared',
    IN_YARD = 'in-yard',
    PREPARING = 'preparing',
    READY = 'ready',
    HANDED_OVER = 'handed-over',
}

/** The stages in the order a car goes through them. */
export const DEALER_CAR_STAGES: readonly DealerCarStage[] = Object.freeze(Object.values(DealerCarStage));

/** The stages a car bought in the country goes through; a car from an auction goes through all of them. */
export const DEALER_LOCAL_CAR_STAGES: readonly DealerCarStage[] = Object.freeze([
    DealerCarStage.IN_YARD,
    DealerCarStage.PREPARING,
    DealerCarStage.READY,
    DealerCarStage.HANDED_OVER,
]);
