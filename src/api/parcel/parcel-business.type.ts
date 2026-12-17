import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/**
 * A reseller's business, kept inside a household: the household's members run it, and its books are its own.
 *
 * **Business and personal money are apart by scope.** A business owns its products, stock, sales, expenses and its
 * money accounts (`ParcelMoneyAccount.businessId`). A ledger entry belongs to a business's books
 * (`ParcelLedgerEntry.businessId`) when a sale, a sale return or an expense wrote it, or when it was paid from or into one
 * of the business's money accounts. Business entries are left out of every household figure (Spending, the overview,
 * budgets, the monthly statement, the household's ledger list), and shown in the business's own ledger and reports. A
 * transfer between a household account and a business account is never booked to either: it moves money, it is not
 * spending or income, and both ledgers list it by account.
 *
 * Every figure a business reports is in lari, minor units, at the official rate of the day of each amount.
 */
export interface ParcelBusiness {
    id: UUID;
    name: string;
    /** The markup pricing help suggests when none is asked for, in basis points (5000 = 50 %). */
    defaultMarkupBasisPoints: number;
    isActive: boolean;
    /** `YYYY-MM-DD`: parcels arrived on or after it are offered for stock (`ParcelStockArrival`). */
    arrivalsSince: string;
    createdAt: IsoDateTime;
}

export interface SaveParcelBusinessRequest {
    name: string;
    defaultMarkupBasisPoints?: number;
    isActive?: boolean;
    /** Absent on creation: the day the business is created. */
    arrivalsSince?: string;
}

/** One way a product is sold (a size, a colour), with its own stock. A product always has at least one. */
export interface ParcelProductVariant {
    id: UUID;
    name: string;
    sku: Nullable<string>;
    /** The price the reseller asks, in lari minor units; null when none is set. */
    priceMinor: Nullable<number>;
    onHand: number;
    /** What the units on hand cost, at landed cost, lari minor units. */
    stockCostMinor: number;
    /** `stockCostMinor / onHand`, rounded; null with nothing on hand. */
    unitCostMinor: Nullable<number>;
}

/** The same thing bought several times, grouped: by the shop's article number, or chosen by hand. */
export interface ParcelProduct {
    id: UUID;
    businessId: UUID;
    name: string;
    /** The shop's article number, matched against order items when stock is received. */
    article: Nullable<string>;
    categoryId: Nullable<UUID>;
    photoAttachmentId: Nullable<UUID>;
    note: Nullable<string>;
    isActive: boolean;
    variants: ParcelProductVariant[];
    onHand: number;
    stockCostMinor: number;
    createdAt: IsoDateTime;
}

export interface SaveParcelProductVariantRequest {
    /** An existing variant's id; absent for a new one. A variant left out of a save is removed if it never held stock. */
    id?: UUID;
    name: string;
    sku?: Nullable<string>;
    priceMinor?: Nullable<number>;
}

export interface SaveParcelProductRequest {
    name: string;
    article?: Nullable<string>;
    categoryId?: Nullable<UUID>;
    photoAttachmentId?: Nullable<UUID>;
    note?: Nullable<string>;
    isActive?: boolean;
    /** At least one. */
    variants: SaveParcelProductVariantRequest[];
}

export interface ParcelProductListQuery {
    /** Name, article or a variant's SKU, case ignored. */
    q?: string;
    /** Only products with units on hand. */
    inStock?: boolean;
    cursor?: string;
    limit?: number;
}
