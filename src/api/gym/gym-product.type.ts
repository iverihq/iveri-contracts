import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { GymPaymentKind } from './gym-payment-kind.enum.js';
import type { GymPaymentMethod } from './gym-payment-method.enum.js';
import type { GymResourceStatus } from './gym-resource-status.enum.js';

/** Something the desk sells over the counter: a drink, a towel, a padlock. One price for every branch. */
export interface GymProduct {
    id: UUID;
    name: LocalizedText;
    priceMinor: number;
    /** The gym's currency, which every sale is in. */
    currency: string;
    /** Inactive products are kept, because sales name them, and are no longer offered at the desk. */
    status: GymResourceStatus;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

export interface CreateGymProductRequest {
    name: LocalizedText;
    priceMinor: number;
}

export interface UpdateGymProductRequest {
    name?: LocalizedText;
    priceMinor?: number;
    status?: GymResourceStatus;
}

/** A line as it was sold: the name and price are copied, so renaming or repricing a product never rewrites a sale. */
export interface GymSaleLine {
    productId: UUID;
    name: LocalizedText;
    quantity: number;
    unitPriceMinor: number;
    amountMinor: number;
}

/**
 * Money taken at the desk for products, added and never changed. Giving money back is another row pointing at the
 * sale, with no lines of its own.
 */
export interface GymSale {
    id: UUID;
    branchId: UUID;
    kind: GymPaymentKind;
    method: GymPaymentMethod;
    currency: string;
    amountMinor: number;
    /** What has already been given back of this sale. */
    refundedMinor: number;
    refundOfSaleId: Nullable<UUID>;
    lines: GymSaleLine[];
    note: Nullable<string>;
    recordedByUserId: Nullable<UUID>;
    createdAt: IsoDateTime;
}

export interface RecordGymSaleLine {
    productId: UUID;
    quantity: number;
}

/** The desk names products and quantities, never prices: the price is the product's at the moment of the sale. */
export interface RecordGymSaleRequest {
    branchId: UUID;
    method: GymPaymentMethod;
    lines: RecordGymSaleLine[];
    note?: Nullable<string>;
}

export interface RefundGymSaleRequest {
    amountMinor: number;
    reason: string;
}
