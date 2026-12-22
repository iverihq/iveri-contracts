/** Why a company takes no new delivery for now. */
export enum DeliveryClosedReason {
    /** Outside the company's hours. */
    HOURS = 'hours',
    /** A day the company marked as closed. */
    DAY_OFF = 'day-off',
    /** The company paused new requests until a time. */
    PAUSED = 'paused',
}
