/**
 * Why a part of a clinic-app screen view is missing, so the app asks for that part itself instead of drawing a blank.
 */
export enum ClinicAppViewGap {
    /** The clinic did not answer in time, refused that one read, or answered that it is unavailable. */
    UNAVAILABLE = 'unavailable',
}
