/** How a delivery company lets the link to follow a parcel go out. */
export enum DeliveryMessageWay {
    EMAIL = 'email',
    /** By SMS, and by email whenever the SMS cannot go and an address was given. */
    SMS = 'sms',
    BOTH = 'both',
}
