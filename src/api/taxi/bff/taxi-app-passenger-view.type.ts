import type { TaxiAppRidesPage } from './taxi-app-ride.type.js';
import type { TaxiAppSavedPlace } from './taxi-app-saved-place.type.js';
import type { TaxiAppViewPart } from './taxi-app-view-part.type.js';

/**
 * The passenger tab as it opens, in one answer from `taxi-app-bff`: the first page of the person's rides and their
 * saved places.
 *
 * **The rides are the screen**: any refusal of them (a 401, a 403) is the whole answer, with `taxi-api`'s own status.
 * The places are a part, so the list is drawn even when they cannot be read.
 */
export interface TaxiAppPassengerView {
    rides: TaxiAppRidesPage;
    places: TaxiAppViewPart<TaxiAppSavedPlace[]>;
}
