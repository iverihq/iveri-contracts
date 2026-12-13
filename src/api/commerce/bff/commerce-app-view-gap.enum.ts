/**
 * Why a part of a commerce-app screen view is missing, so the app asks for that part itself or says the right sentence
 * instead of drawing a blank.
 */
export enum CommerceAppViewGap {
    /** The shopfront did not answer in time, or answered that the shop is unavailable (a 503 or a server error). */
    UNAVAILABLE = 'unavailable',
    /** Only on a {@link CommerceAppShelfItem}: the shop no longer sells that product (the shopfront's 404). */
    NOT_FOUND = 'not-found',
}
