import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DealerCarStage } from './dealer-car-stage.enum.js';
import type { DealerCarClient } from './dealer-car.type.js';
import type { DealerChargeKind, DealerDealKind, DealerDealStatus } from './dealer-deal.enum.js';
import type { DealerMoney } from './dealer-money.type.js';
import type { DealerPaymentKind, DealerPaymentMethod, DealerRateSource } from './dealer-payment.enum.js';

/** An amount the client must pay, in the deal's currency. A mistake is taken back by a line of its own. */
export interface DealerCharge {
    id: UUID;
    kind: DealerChargeKind;
    /** What the client reads, where the kind does not say enough. */
    description: Nullable<string>;
    amountMinor: number;
    chargedOn: string;
    /** Null is due at once. */
    dueOn: Nullable<string>;
    correctsChargeId: Nullable<UUID>;
    isCorrected: boolean;
    recordedByUserId: UUID;
    recordedAt: IsoDateTime;
}

/** Money from a client, or back to them. Never changed or removed. */
export interface DealerPayment {
    id: UUID;
    kind: DealerPaymentKind;
    method: DealerPaymentMethod;
    /** What changed hands. Negative for a refund. */
    amount: DealerMoney;
    /** The same in the deal's currency, at the rate below. */
    dealAmountMinor: number;
    /**
     * `1 rateBase = rate rateQuote`, as people here say it: the base is the foreign currency beside the lari, and
     * otherwise the currency paid. All null when the payment is in the deal's own currency.
     */
    rate: Nullable<string>;
    rateBase: Nullable<string>;
    rateQuote: Nullable<string>;
    rateSource: DealerRateSource;
    paidOn: string;
    note: Nullable<string>;
    /** The car given in part payment, for `trade-in`. Null on any other payment, and once it was taken back. */
    tradeInCar: Nullable<DealerDealCar>;
    correctsPaymentId: Nullable<UUID>;
    isCorrected: boolean;
    recordedByUserId: UUID;
    recordedAt: IsoDateTime;
}

export interface DealerDealCar {
    id: UUID;
    make: string;
    model: string;
    year: Nullable<number>;
    vin: Nullable<string>;
    stage: DealerCarStage;
}

export interface DealerDealRow {
    id: UUID;
    kind: DealerDealKind;
    status: DealerDealStatus;
    client: DealerCarClient;
    /** Null while an import request has not won a car. */
    car: Nullable<DealerDealCar>;
    currency: string;
    chargedMinor: number;
    /** Null without `dealer-crm:payment:read`, like the next two. */
    paidMinor: Nullable<number>;
    /** Below zero when the company holds more than the client owes. */
    owedMinor: Nullable<number>;
    /** The part of what is owed whose day has come. */
    overdueMinor: Nullable<number>;
    openedOn: string;
}

export interface DealerDeal extends DealerDealRow {
    requestId: Nullable<UUID>;
    charges: DealerCharge[];
    /** Null without `dealer-crm:payment:read`. */
    payments: Nullable<DealerPayment[]>;
    /** Filled when the client withdrew. */
    withdrawnOn: Nullable<string>;
    withdrawalReason: Nullable<string>;
    /** Why the car went while money was owed, if it did. */
    unpaidReason: Nullable<string>;
    note: Nullable<string>;
}

/** `POST /deals`: a client buys a car of the lot. */
export interface CreateDealerSaleRequest {
    carId: UUID;
    clientId: UUID;
    currency: string;
    priceMinor: number;
    /** The day the whole price is due; null is due at once. */
    dueOn?: Nullable<string>;
    note?: Nullable<string>;
}

export interface CreateDealerChargeRequest {
    kind: Exclude<DealerChargeKind, DealerChargeKind.KEPT_ON_WITHDRAWAL>;
    amountMinor: number;
    description?: Nullable<string>;
    chargedOn?: string;
    dueOn?: Nullable<string>;
}

export interface CreateDealerPaymentRequest {
    method: Exclude<DealerPaymentMethod, DealerPaymentMethod.TRADE_IN>;
    amountMinor: number;
    currency: string;
    paidOn?: string;
    /** `1 rateBase = rate rateQuote`, when the two agreed one. Without it the National Bank's rate of the day is used. */
    agreedRate?: Nullable<string>;
    /** For `to-supplier`: the bill the client paid. */
    settlesCostId?: Nullable<UUID>;
    note?: Nullable<string>;
}

export interface RefundDealerPaymentRequest {
    method: Exclude<DealerPaymentMethod, DealerPaymentMethod.TO_SUPPLIER | DealerPaymentMethod.TRADE_IN>;
    amountMinor: number;
    currency: string;
    paidOn?: string;
    agreedRate?: Nullable<string>;
    note: string;
}

/** `POST /deals/:dealId/withdraw`: every charge is taken back and only what the contract lets the company keep stays. */
export interface WithdrawDealerDealRequest {
    withdrawnOn?: string;
    reason: string;
    /** In the deal's currency; zero when everything goes back. */
    keptMinor: number;
}
