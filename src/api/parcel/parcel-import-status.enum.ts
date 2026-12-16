/** How an import run ended. A refused file changes nothing. */
export enum ParcelImportStatus {
    SUCCEEDED = 'succeeded',
    REFUSED = 'refused',
    FAILED = 'failed',
}
