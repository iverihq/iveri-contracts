/** What was wrong with an order, as the person who placed it says. */
export enum RestaurantOrderProblemKind {
    /** Something they ordered was not there. Names the lines. */
    MISSING_DISH = 'missing-dish',
    /** They got something other than what they ordered. Names the lines. */
    WRONG_DISH = 'wrong-dish',
    /** Cold, badly made or not fresh. */
    QUALITY = 'quality',
    /** Spilled, open or crushed. */
    PACKAGING = 'packaging',
    LATE = 'late',
    /** Said in their own words. */
    OTHER = 'other',
}
