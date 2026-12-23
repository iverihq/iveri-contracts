/** How one kind of message about a visit goes out. */
export enum ClinicVisitMessageWay {
    EMAIL = 'email',
    /** By SMS, and by email whenever the SMS cannot go. */
    SMS = 'sms',
    BOTH = 'both',
}
