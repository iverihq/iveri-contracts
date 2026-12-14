/**
 * Why a part of a restaurant-app screen view is missing, so the app asks for that part itself instead of drawing a
 * blank.
 */
export enum RestaurantAppViewGap {
    /** The restaurant did not answer in time, refused that one read, or answered that it is unavailable. */
    UNAVAILABLE = 'unavailable',
}
