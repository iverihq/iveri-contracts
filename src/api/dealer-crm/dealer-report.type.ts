import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DealerCarExit } from './dealer-car-exit.enum.js';
import type { DealerCarSource } from './dealer-car-source.enum.js';
import type { DealerCarStage } from './dealer-car-stage.enum.js';
import type { DealerCostKind } from './dealer-cost-kind.enum.js';
import type { DealerDealKind } from './dealer-deal.enum.js';
import type { DealerMoney, DealerTotal } from './dealer-money.type.js';

/** Every report needs `dealer-crm:cost:read` and `dealer-crm:profit:read`. */
export interface DealerReportCar {
    id: UUID;
    make: string;
    model: string;
    year: Nullable<number>;
    vin: Nullable<string>;
}

export interface DealerLotCar extends DealerReportCar {
    source: DealerCarSource;
    stage: DealerCarStage;
    daysHeld: number;
    /** Its bills so far. An estimate is not money spent. */
    spent: DealerTotal;
    asking: Nullable<DealerMoney>;
    isPublished: boolean;
}

/** The lot's cars held between two numbers of days, both included. */
export interface DealerLotGroup {
    fromDays: number;
    /** Null for the last group, which has no end. */
    toDays: Nullable<number>;
    carCount: number;
    spent: DealerTotal;
}

/** `GET /reports/lot`: the cars the company holds for nobody, today. */
export interface DealerLotReport {
    /** The company's own day this was worked out on. */
    asOf: string;
    /** In the order of `DEALER_LOT_GROUP_DAYS`, every one present. Counts every car, whatever the list below holds. */
    groups: DealerLotGroup[];
    /** Held longest first. */
    cars: DealerLotCar[];
    isCut: boolean;
}

export interface DealerSoldCar extends DealerReportCar {
    kind: DealerDealKind;
    exit: Nullable<DealerCarExit>;
    handedOverOn: string;
    /** From the day the company got it to the day it left. */
    daysHeld: number;
    charged: DealerTotal;
    spent: DealerTotal;
    profit: DealerTotal;
}

/**
 * `GET /reports/sold?from=&to=`: the cars handed over between two days, both included. Figures are as they stand now, so a
 * bill that came later moves them, while `GET /profit/months` leaves an ended month alone.
 */
export interface DealerSoldReport {
    from: string;
    to: string;
    /** Totals and the average count every car, whatever the list below holds. */
    carCount: number;
    charged: DealerTotal;
    spent: DealerTotal;
    profit: DealerTotal;
    /** Of the cars sold from the lot, in whole days; null when there were none. */
    averageLotDays: Nullable<number>;
    /** The latest first. */
    cars: DealerSoldCar[];
    isCut: boolean;
}

export interface DealerEstimateRow {
    kind: DealerCostKind;
    /** Bills that had an estimate; the two sums are of these alone. */
    comparedCount: number;
    planned: DealerTotal;
    real: DealerTotal;
    /** Bills nobody had estimated. */
    withoutEstimateCount: number;
}

/** `GET /reports/estimates?from=&to=`: how near the estimates came, over the cars handed over between two days. */
export interface DealerEstimateReport {
    from: string;
    to: string;
    carCount: number;
    /** In the order of `DealerCostKind`, only kinds with a bill. */
    kinds: DealerEstimateRow[];
}

/** `GET /reports/sold` and `GET /reports/estimates`: two days `YYYY-MM-DD`, at most `DEALER_LIMITS.reportDays` apart. */
export interface DealerReportQuery {
    from: string;
    to: string;
}
