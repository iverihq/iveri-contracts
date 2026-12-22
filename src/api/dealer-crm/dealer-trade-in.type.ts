import type { Nullable } from '../../type/nil.type.js';

import type { DealerMileageUnit } from './dealer-car-detail.enum.js';
import type { DealerCarFacts } from './dealer-car.type.js';

/**
 * `POST /deals/:dealId/trade-ins`: the client gives a car in part payment. One step records the payment at this value,
 * creates the car in the company's yard and gives it the same amount as its purchase price. Undone by correcting that
 * payment, while nothing else has happened to the car. Needs `dealer-crm:deal:manage`, `payment:record` and `car:manage`.
 */
export interface CreateDealerTradeInRequest {
    car: Omit<Partial<DealerCarFacts>, 'expectedOn' | 'expectedSource'> & Pick<DealerCarFacts, 'make' | 'model'>;
    /** What the two agreed the car is worth. The product suggests no figure. */
    amountMinor: number;
    currency: string;
    /** `1 rateBase = rate rateQuote`, as on any payment. Without it the National Bank's rate of the day is used. */
    agreedRate?: Nullable<string>;
    /** The day the car was handed in: today unless said, and never a day to come. */
    takenOn?: string;
    note?: Nullable<string>;
}

/** The car behind a payment, as the client reads it. */
export interface DealerTradeInCar {
    make: string;
    model: string;
    year: Nullable<number>;
}

/** A car somebody would like to give in exchange, in their own words. Never a VIN, a plate or a photograph. */
export interface DealerOfferedCar extends DealerTradeInCar {
    mileage: Nullable<number>;
    mileageUnit: Nullable<DealerMileageUnit>;
    note: Nullable<string>;
}

/** The same as somebody sends it, with an enquiry or for a lead. */
export type DealerOfferedCarRequest = Pick<DealerOfferedCar, 'make' | 'model'> &
    Partial<Omit<DealerOfferedCar, 'make' | 'model'>>;
