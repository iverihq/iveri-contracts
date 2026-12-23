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
    /** An enquiry nobody has answered. Its day is the day it came. */
    LEAD_NEW = 'lead-new',
    /** The next step somebody wrote down for a lead. */
    LEAD_NEXT_STEP = 'lead-next-step',
    /** The company has a car somebody was looking for, and nobody has said they were told. One for each person. */
    LEAD_MATCH = 'lead-match',
    /** A car kept for somebody. Its day is the last one. */
    HOLD_ENDING = 'hold-ending',
    /** A planned test drive, today's or one nobody closed. */
    TEST_DRIVE = 'test-drive',
    /** A shipment whose expected day passed. Its cars are not listed one by one. */
    SHIPMENT_OVERDUE = 'shipment-overdue',
    /** A shared bill nobody has marked paid. Its parts are not listed under the cars. */
    SHIPMENT_BILL_DUE = 'shipment-bill-due',
    /** A shipment's own date. */
    SHIPMENT_DEADLINE = 'shipment-deadline',
    /** A car at the port here with no free-storage day, on it or on its shipment. Its day is the day it came there. */
    STORAGE_DAY_MISSING = 'storage-day-missing',
    /** A job with a day on it. */
    WORK_DUE = 'work-due',
    /** A car being prepared whose jobs are all done. Its day is the day of the last one. */
    WORK_FINISHED = 'work-finished',
    /** A job done by a workshop or with parts, and no bill recorded for it. Only for whoever records costs. */
    WORK_UNBILLED = 'work-unbilled',
}
