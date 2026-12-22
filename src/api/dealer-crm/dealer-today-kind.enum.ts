/** Why something is on the Today list. */
export enum DealerTodayKind {
    /** A supplier's bill with a day on it that nobody has marked paid. */
    BILL_DUE = 'bill-due',
    /** A car's own date: free storage, customs papers, registration. */
    CAR_DEADLINE = 'car-deadline',
    /** A client's charge that is not covered by what they paid. */
    CLIENT_PAYMENT_DUE = 'client-payment-due',
    /** An auction for a lot a client is waiting on. */
    AUCTION = 'auction',
    /** A car whose expected day passed without anybody moving it on. */
    ARRIVAL_OVERDUE = 'arrival-overdue',
}
