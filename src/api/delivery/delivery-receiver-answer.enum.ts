/**
 * What whoever holds a tracking link tells the courier, one choice from a short list. **Never their own words**: a link is
 * forwarded, so nobody knows who answers, and a fixed list can carry neither an address, a name nor an insult.
 */
export enum DeliveryReceiverAnswer {
    /** Somebody is there to open the door. */
    AT_HOME = 'at-home',
    /** They will come out to the courier. */
    COMING_OUT = 'coming-out',
    /** The courier should ring before arriving, on the number the sender gave. */
    RING_FIRST = 'ring-first',
    /** Nobody is there yet; somebody is on the way. */
    NOT_THERE_YET = 'not-there-yet',
}
