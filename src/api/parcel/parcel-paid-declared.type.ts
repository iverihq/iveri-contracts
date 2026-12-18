import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ParcelDeclaredCheck } from './parcel-declared-check.enum.js';
import type { ParcelLariValue } from './parcel-money.type.js';

/**
 * What the shop's orders say was paid for the goods compared: each order's goods (paid less its shop shipping, so a
 * discount lands on every item) shared over its items by price, for the units compared, at the order's day.
 */
export interface ParcelPaidSide {
    /** In the orders' currency; null when they were paid in several (then only `lari` adds up). */
    amountMinor: Nullable<number>;
    currency: Nullable<string>;
    lari: ParcelLariValue;
    /** Every currency the compared orders were paid in. */
    currencies: string[];
}

/** What the forwarder's declarations say, valued in lari at the compared orders' (latest) day. */
export interface ParcelDeclaredSide {
    /** In the declared currency; null when the compared declarations use several. */
    amountMinor: Nullable<number>;
    currency: Nullable<string>;
    lari: ParcelLariValue;
    /** What each compared declaration names its parcel by, as entered. */
    references: string[];
}

/**
 * Paid and declared side by side, for a parcel or an order. A parcel holding several orders compares its whole
 * declaration with all of them; an order in several parcels compares its own part of each declared parcel (a parcel's
 * declared value split over its orders by what each paid in lari). `verdict` is the first of `findings` in the order
 * wrong-currency, reference-is-order-number, differs, rate-pending, matches; nothing-to-compare when there is none.
 */
export interface ParcelPaidDeclared {
    verdict: ParcelDeclaredCheck;
    findings: ParcelDeclaredCheck[];
    paid: Nullable<ParcelPaidSide>;
    declared: Nullable<ParcelDeclaredSide>;
    /** Declared less paid, in tetri; null without both sides in lari. */
    differenceLariMinor: Nullable<number>;
    /** The larger of 2 ₾ and 3% of what was paid, in tetri. */
    toleranceLariMinor: Nullable<number>;
    /** The parcels whose declarations were compared. */
    parcelIds: UUID[];
    /** The orders whose payments were compared. */
    orderIds: UUID[];
    /** An order: some of its units are in no parcel, or in a parcel with no declared value, and were left out. */
    isPartial: boolean;
}
