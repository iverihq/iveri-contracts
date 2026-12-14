import type { BackofficeTenantDetail } from '../../platform/backoffice.type.js';

import type { TaxiBackofficeCompanyPart } from './taxi-backoffice-company-part.type.js';

/**
 * One company's page in Taxi's backoffice, in one answer from `taxi-backoffice-bff`.
 *
 * `activity` is the screen: without `taxi-api`'s figures and rides there is nothing to show, so its failure (an outage or
 * a refusal) is the whole answer's. Its `metrics` hold the ride figures only. Identity's name, billing's licence and
 * Mobility's drivers are drawn or marked on their own.
 */
export interface TaxiBackofficeCompanyView extends TaxiBackofficeCompanyPart {
    activity: BackofficeTenantDetail;
}
