/** `details.reason` of a refusal about a connection, for a client to word in its own language. */
export enum ConnectionRefusalReason {
    /** It is paused and may be holding dispatches, so it cannot be deleted. Resume it first. */
    PAUSED = 'connection-paused',

    /** It is one person's own connection, which is held together with the company's and never by itself. */
    PERSONAL = 'connection-personal',
}
