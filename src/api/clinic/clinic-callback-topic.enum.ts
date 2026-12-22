/** What a client wants to be called about. A fixed list, so nothing about their health is written to reception. */
export enum ClinicCallbackTopic {
    BOOKING = 'booking',
    CHANGE_VISIT = 'change-visit',
    PAYMENT = 'payment',
    OTHER = 'other',
}
