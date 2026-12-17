/** Why the last sync of a forwarder account read nothing, so a client says it in the reader's language. */
export enum ParcelTrackingFailure {
    /** Conduit itself could not be reached or refused parcel-api. */
    CONDUIT_UNAVAILABLE = 'conduit-unavailable',
    /** The Conduit connection was deleted or switched off. */
    CONNECTION_GONE = 'connection-gone',
    /** The forwarder refused the connection's key (401 or 403): the key is wrong or was withdrawn. */
    FORWARDER_REFUSED = 'forwarder-refused',
    /** The forwarder did not answer in time, or answered an error. */
    FORWARDER_UNAVAILABLE = 'forwarder-unavailable',
    /** The forwarder answered something Kvali cannot read as a list of parcels. */
    UNREADABLE_ANSWER = 'unreadable-answer',
}
