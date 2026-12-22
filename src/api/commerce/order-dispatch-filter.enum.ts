/** Which of the orders that still have to leave the shop to list, the soonest day first. */
export enum OrderDispatchFilter {
    /** Every order that needs the shop and has not been sent, those without a day last. */
    TO_SEND = 'to-send',
    /** Only those whose day has passed. */
    LATE = 'late',
}
