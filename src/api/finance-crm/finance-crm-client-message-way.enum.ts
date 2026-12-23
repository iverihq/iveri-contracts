/** How one kind of message to a client's person goes out. */
export enum FinanceCrmClientMessageWay {
    EMAIL = 'email',
    /** By SMS, and by email whenever the SMS cannot go. */
    SMS = 'sms',
    BOTH = 'both',
}
