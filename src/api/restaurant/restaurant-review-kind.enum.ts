/** What a review is about. */
export enum RestaurantReviewKind {
    /** An order placed online, reviewed from its own link. */
    ORDER = 'order',
    /** Eating in, reviewed from the diner's completed booking. */
    VISIT = 'visit',
}
