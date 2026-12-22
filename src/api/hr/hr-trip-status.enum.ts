/** Where a request to travel for work is. `rejected` and `cancelled` are final. */
export enum HrTripStatus {
    PENDING = 'pending',
    APPROVED = 'approved',
    REJECTED = 'rejected',
    /** Taken back while it waited, or called off after it was agreed. */
    CANCELLED = 'cancelled',
}
