/**
 * Why a part of a taxi-app screen view is missing, so the app asks for that part itself, or says what it means, instead
 * of drawing a blank.
 */
export enum TaxiAppViewGap {
    /** The service did not answer in time, refused that one read, or answered that it is unavailable. */
    UNAVAILABLE = 'unavailable',
    /**
     * `iveri-mobility-api` answered 404 for that part: on a worker, this person is not set up as a driver in this
     * workspace; on a location, the driver has sent no sample yet; on an offer's pickup, the offer is gone.
     */
    NOT_FOUND = 'not-found',
}
