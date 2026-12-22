/** What still has to leave the shop, counted by its own calendar. */
export interface OrderDispatchSummary {
    /** Every order that needs the shop and has not been sent, with a day or without; the two below are among them. */
    toSend: number;
    dueToday: number;
    late: number;
}
