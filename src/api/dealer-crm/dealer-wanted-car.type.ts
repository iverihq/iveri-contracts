import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DealerCarStage } from './dealer-car-stage.enum.js';
import type { DealerLeadCar, DealerLeadRow } from './dealer-lead.type.js';
import type { DealerMatchOutcome } from './dealer-match-outcome.enum.js';
import type { DealerMoney } from './dealer-money.type.js';

/**
 * The car somebody is looking for, while the company has none. Kept on their enquiry and deleted with it. A null says
 * that any will do.
 */
export interface DealerWantedCar {
    make: string;
    model: Nullable<string>;
    yearFrom: Nullable<number>;
    yearTo: Nullable<number>;
    /** The most they would pay. A car with no asking price is not left out by it. */
    budget: Nullable<DealerMoney>;
}

/** The same as somebody sends it, with an enquiry or for a lead. */
export type DealerWantedCarRequest = Pick<DealerWantedCar, 'make'> & Partial<Omit<DealerWantedCar, 'make'>>;

/** A car the company may offer to somebody, as their enquiry lists it. */
export interface DealerLeadMatch {
    car: DealerLeadCar;
    stage: DealerCarStage;
    /** Null without `dealer-crm:listing:read`, and where nobody has set one. */
    asking: Nullable<DealerMoney>;
    /** The day a hold for somebody else ends, or null. */
    heldUntil: Nullable<string>;
    /** Null until somebody says what came of it. */
    outcome: Nullable<DealerMatchOutcome>;
}

/** `PUT /leads/:leadId/matches/:carId`, answered with the whole lead. */
export interface SetDealerMatchOutcomeRequest {
    /** Null takes the answer back. */
    outcome: Nullable<DealerMatchOutcome>;
}

/** Somebody looking for a car like this one. */
export interface DealerCarSeeker {
    lead: DealerLeadRow;
    outcome: Nullable<DealerMatchOutcome>;
}

/** `GET /cars/:carId/seekers`: open enquiries this car would suit, the longest waiting first. */
export interface DealerCarSeekers {
    carId: UUID;
    items: DealerCarSeeker[];
    /** Whether there are more than the list holds. */
    isCut: boolean;
}
