import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DealerCarClient } from './dealer-car.type.js';
import type { DealerLotOutcome } from './dealer-lot-outcome.enum.js';
import type { DealerMoney } from './dealer-money.type.js';
import type { DealerRequestStatus } from './dealer-request-status.enum.js';

/** An auction lot a client was shown. A car is created only when one is won. */
export interface DealerRequestLot {
    id: UUID;
    auctionName: string;
    lotNumber: Nullable<string>;
    make: string;
    model: string;
    year: Nullable<number>;
    vin: Nullable<string>;
    auctionOn: Nullable<string>;
    url: Nullable<string>;
    note: Nullable<string>;
    outcome: DealerLotOutcome;
}

export interface DealerRequestRow {
    id: UUID;
    client: DealerCarClient;
    /** What they want, in their own words. */
    wanted: string;
    agreedBid: Nullable<DealerMoney>;
    status: DealerRequestStatus;
    lotCount: number;
    nextAuctionOn: Nullable<string>;
    carId: Nullable<UUID>;
    createdAt: IsoDateTime;
}

/** What a client asked the company to import. */
export interface DealerRequest extends Omit<DealerRequestRow, 'lotCount' | 'nextAuctionOn'> {
    /** When and how they agreed to the highest bid, since that is what a dispute turns on. */
    bidAgreedOn: Nullable<string>;
    bidAgreedHow: Nullable<string>;
    note: Nullable<string>;
    lots: DealerRequestLot[];
    /** Null without `dealer-crm:deal:read`. */
    dealId: Nullable<UUID>;
}

/** Opens the client's deal too, in `dealCurrency`, so a deposit can be taken before any car exists. */
export interface CreateDealerRequestRequest {
    clientId: UUID;
    wanted: string;
    dealCurrency: string;
    agreedBidMinor?: Nullable<number>;
    agreedBidCurrency?: Nullable<string>;
    bidAgreedOn?: Nullable<string>;
    bidAgreedHow?: Nullable<string>;
    note?: Nullable<string>;
}

export type UpdateDealerRequestRequest = Partial<Omit<CreateDealerRequestRequest, 'clientId' | 'dealCurrency'>>;

export interface SaveDealerRequestLotRequest {
    auctionName: string;
    lotNumber?: Nullable<string>;
    make: string;
    model: string;
    year?: Nullable<number>;
    vin?: Nullable<string>;
    auctionOn?: Nullable<string>;
    url?: Nullable<string>;
    note?: Nullable<string>;
    /** Anything but `won`, which has a route of its own because it creates the car. */
    outcome?: Exclude<DealerLotOutcome, DealerLotOutcome.WON>;
}

/** `POST /requests/:requestId/lots/:lotId/win`: creates the car and its first cost. */
export interface WinDealerLotRequest {
    hammerMinor: number;
    currency: string;
    wonOn: string;
    /** The day the auction must be paid by. */
    payBy?: Nullable<string>;
    /** The client agreed to more than the highest bid on the request. */
    isHigherBidAgreed?: boolean;
}
