/** `details.reason` of a refusal about a destination, for a client to word in its own language. */
export enum DestinationRefusalReason {
    /** It is paused and may be holding deliveries, so it cannot be deleted. Resume it first. */
    PAUSED = 'destination-paused',
}
