/** How many taxi drivers Mobility counts, for one company or across all of them. */
export interface TaxiBackofficeDrivers {
    /** Enrolled for taxi, suspended ones included. */
    workers: number;
    /** Of those, active and available or busy now. */
    onShift: number;
}
