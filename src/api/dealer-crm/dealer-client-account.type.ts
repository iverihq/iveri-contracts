import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DealerCarStage } from './dealer-car-stage.enum.js';
import type { DealerChargeKind, DealerDealKind, DealerDealStatus } from './dealer-deal.enum.js';
import type { DealerDocumentKind } from './dealer-document-kind.enum.js';
import type { DealerFollowPhoto, DealerFollowStage } from './dealer-follow.type.js';
import type { DealerMoney } from './dealer-money.type.js';
import type { DealerPaymentKind, DealerPaymentMethod } from './dealer-payment.enum.js';
import type { DealerShipmentKind } from './dealer-shipment.enum.js';
import type { DealerTradeInCar } from './dealer-trade-in.type.js';

/** `GET /clients/:clientId/account`: whether the client has their own sign-in to their cars and money. */
export interface DealerClientAccount {
    connectedAt: Nullable<IsoDateTime>;
    /** Until when the last link sent to them can still be used. Null when there is none, or it was used. */
    inviteExpiresAt: Nullable<IsoDateTime>;
}

/**
 * `POST /clients/:clientId/account/invite`. The link is shown once: only a hash of it is kept, and making another ends
 * the one before. Needs `dealer-crm:deal:manage` too, because the page shows the client's money. `DELETE
 * /clients/:clientId/account` closes the account's view at once.
 */
export interface DealerClientInvite {
    token: string;
    /** The page that takes it, with the token after `#` so it reaches no server's log. Null where none is configured. */
    url: Nullable<string>;
    expiresAt: IsoDateTime;
}

/** `POST /me/connect`: a signed-in person in the dealer's workspace takes up the link they were sent. */
export interface ConnectDealerAccountRequest {
    token: string;
}

/**
 * `GET /me`. The `/me` routes ask for no permission: they answer the client this person's own account is connected to,
 * and 409 `not-connected` when there is none. They go on answering when the dealer's licence lapses.
 */
export interface DealerMyAccount {
    name: string;
    companyName: string;
    companyPhone: Nullable<string>;
}

export interface DealerMyCar {
    make: string;
    model: string;
    year: Nullable<number>;
    vin: Nullable<string>;
    stage: DealerCarStage;
    /** `YYYY-MM`, or null when nobody said or it has arrived. */
    expectedMonth: Nullable<string>;
}

/** `GET /me/deals`, newest first. Every amount is in the deal's currency. */
export interface DealerMyDealRow {
    id: UUID;
    kind: DealerDealKind;
    status: DealerDealStatus;
    /** Null while an import request has not won a car. */
    car: Nullable<DealerMyCar>;
    currency: string;
    chargedMinor: number;
    paidMinor: number;
    /** Below zero when the company holds more than the client owes. */
    owedMinor: number;
    overdueMinor: number;
    openedOn: string;
}

/** A charge as the client reads it. A mistake and the line that took it back are both left out. */
export interface DealerMyCharge {
    id: UUID;
    kind: DealerChargeKind;
    description: Nullable<string>;
    amountMinor: number;
    chargedOn: string;
    dueOn: Nullable<string>;
}

/** A payment as the client reads it. The staff's own note on it is never sent. */
export interface DealerMyPayment {
    id: UUID;
    kind: DealerPaymentKind;
    method: DealerPaymentMethod;
    amount: DealerMoney;
    dealAmountMinor: number;
    rate: Nullable<string>;
    rateBase: Nullable<string>;
    rateQuote: Nullable<string>;
    paidOn: string;
    /** The car they gave in part payment, for `trade-in`. */
    tradeInCar: Nullable<DealerTradeInCar>;
}

export interface DealerMyDocument {
    id: UUID;
    kind: DealerDocumentKind;
    name: string;
    contentType: string;
    bytes: number;
    uploadedAt: IsoDateTime;
}

/** What a client is told of the ship their car is on. **Never its number**: other people's cars are in it. */
export interface DealerMyShipment {
    kind: DealerShipmentKind;
    vesselName: Nullable<string>;
    destinationPort: Nullable<string>;
    departedOn: Nullable<string>;
}

/** A job somebody marked for the client. Never who does it, its parts or a note. */
export interface DealerMyWork {
    id: UUID;
    title: string;
    isDone: boolean;
    doneOn: Nullable<string>;
}

/**
 * `GET /me/deals/:dealId`. **Never a cost, a profit, a supplier, the lowest price or a staff note.** A paper opens through
 * `GET /me/deals/:dealId/documents/:documentId/link`.
 */
export interface DealerMyDeal extends DealerMyDealRow {
    /** What the client asked for, when the company imports the car. */
    wanted: Nullable<string>;
    reached: DealerFollowStage[];
    photos: DealerFollowPhoto[];
    charges: DealerMyCharge[];
    payments: DealerMyPayment[];
    documents: DealerMyDocument[];
    /** Only while the car is in it. Null after a withdrawal. */
    shipment: Nullable<DealerMyShipment>;
    /** Empty after a withdrawal. */
    work: DealerMyWork[];
}
