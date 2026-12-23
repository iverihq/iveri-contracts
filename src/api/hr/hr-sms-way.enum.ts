/** How one kind of HR's messages goes out. The line in the website and the app is there either way. */
export enum HrSmsWay {
    EMAIL = 'email',
    /** By SMS, and by email whenever the SMS cannot go. */
    SMS = 'sms',
    BOTH = 'both',
}
