import type { MobilityWorker, MobilityWorkerLocation } from '../../mobility/mobility-worker.type.js';

import type { DeliveryAppCourierOffer } from './delivery-app-courier-offer.type.js';
import type { DeliveryAppJobsPage } from './delivery-app-job.type.js';
import type { DeliveryAppViewPart } from './delivery-app-view-part.type.js';

/**
 * The courier's home screen as it opens, in one answer from `delivery-app-bff`: the jobs assigned to them, their
 * worker profile (the shift), their last location sample and their pending offers with each pickup.
 *
 * - **The jobs are the screen** (`delivery-api`'s `GET /jobs/courier`): any refusal of them is the whole answer.
 * - **Mobility's parts each have their own gap.** A worker with gap `not-found` is somebody who is not set up as a
 *   courier in this workspace, and their offers then say the same; a location with gap `not-found` is a courier who
 *   has sent no sample yet.
 */
export interface DeliveryAppCourierView {
    jobs: DeliveryAppJobsPage;
    worker: DeliveryAppViewPart<MobilityWorker>;
    location: DeliveryAppViewPart<MobilityWorkerLocation>;
    offers: DeliveryAppViewPart<DeliveryAppCourierOffer[]>;
}
