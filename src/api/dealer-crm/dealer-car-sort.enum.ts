/** `GET /cars?sort=`: the order of the staff's list. A cursor belongs to the order it was given in. */
export enum DealerCarSort {
    /** The last one added first; what a request without `sort` gets. */
    NEWEST = 'newest',
    /** The car the company has had longest first. */
    HELD_LONGEST = 'held-longest',
}
