/**
 * Whether a forwarder account's tracking is being read. `retrying` after a failed sync, until the next one works;
 * `stopped` once the attempts ran out, until a person asks for a refresh.
 */
export enum ParcelTrackingLinkStatus {
    ACTIVE = 'active',
    RETRYING = 'retrying',
    STOPPED = 'stopped',
}
