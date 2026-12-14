/** How many couriers Mobility counts, for one company or across all of them. */
export interface DeliveryBackofficeCouriers {
    /** Enrolled for delivery, suspended ones included. */
    workers: number;
    /** Of those, active and available or busy now. */
    onShift: number;
}
