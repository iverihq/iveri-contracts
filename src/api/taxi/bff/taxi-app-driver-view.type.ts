import type { MobilityWorker, MobilityWorkerLocation } from '../../mobility/mobility-worker.type.js';

import type { TaxiAppDriverOffer } from './taxi-app-driver-offer.type.js';
import type { TaxiAppRidesPage } from './taxi-app-ride.type.js';
import type { TaxiAppViewPart } from './taxi-app-view-part.type.js';

/**
 * The driver tab as it opens, in one answer from `taxi-app-bff`: the driver's trips under way, their worker profile,
 * their last location sample and their pending offers with each pickup.
 *
 * - **The trips are the screen** (`taxi-api`'s `/rides/driver`): any refusal of them is the whole answer.
 * - **Mobility's parts each have their own gap.** A worker with gap `not-found` is somebody who is not set up as a
 *   driver in this workspace, and their offers then say the same; a location with gap `not-found` is a driver who
 *   has sent no sample yet.
 */
export interface TaxiAppDriverView {
    rides: TaxiAppRidesPage;
    worker: TaxiAppViewPart<MobilityWorker>;
    location: TaxiAppViewPart<MobilityWorkerLocation>;
    offers: TaxiAppViewPart<TaxiAppDriverOffer[]>;
}
