import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ParcelFeeBasis } from './parcel-fee-basis.enum.js';
import type { ParcelAmount } from './parcel-money.type.js';
import type { ParcelShippingMode } from './parcel-shipping-mode.enum.js';
import type { ParcelTariffSource } from './parcel-tariff-source.enum.js';

/**
 * A planned order to compare forwarders for: where it ships from, how heavy it is, and optionally its value and the
 * box's size (for a tariff that bills by volume).
 */
export interface ParcelForwarderComparisonQuery {
    /** ISO alpha-2 of the warehouse country the shop ships to. */
    countryCode: string;
    weightGrams: number;
    /** Minor units of `currency`; with it, the answer says whether the value fits the duty-free limit. */
    valueMinor?: number;
    currency?: string;
    lengthCm?: number;
    widthCm?: number;
    heightCm?: number;
    /** Left out for both air and ground. */
    mode?: ParcelShippingMode;
}

/** One way the household could ship it: one of its open forwarder accounts at one warehouse in that country. */
export interface ParcelForwarderOption {
    forwarderAccountId: UUID;
    forwarderId: UUID;
    personId: UUID;
    roomCode: string;
    warehouseId: UUID;
    mode: ParcelShippingMode;
    /** Null when neither the account nor the catalogue has a tariff for this warehouse. */
    tariffSource: Nullable<ParcelTariffSource>;
    /** The weight the fee is charged on: the scale's or the box's volume, raised to the minimum and rounded up. */
    chargeableWeightGrams: Nullable<number>;
    billedBy: Nullable<ParcelFeeBasis>;
    /** The estimated fee in the tariff's currency, with today's lari value. */
    fee: Nullable<ParcelAmount>;
    /** The middle of the days the household's past parcels took from this warehouse to Georgia; null with none. */
    usualDays: Nullable<number>;
    /** How many past parcels `usualDays` is read from. */
    daysSampleSize: number;
    /** The lowest fee in lari among the options (ties all marked). */
    isCheapest: boolean;
    /** The fewest usual days among the options (ties all marked). */
    isFastest: boolean;
}

/** The household's forwarders compared for one planned order, cheapest first, unknown fees last. */
export interface ParcelForwarderComparison {
    countryCode: string;
    weightGrams: number;
    /** The box's volume in cubic centimetres when its size was given; each option weighs it at its own divisor. */
    volumeCm3: Nullable<number>;
    /** The planned value with its lari value at today's rate; null when none was given. */
    value: Nullable<ParcelAmount>;
    /** The duty-free limit in lari minor units for one person, flight and platform; null when no rule applies. */
    dutyFreeLimitMinor: Nullable<number>;
    /** The value alone is over the duty-free limit; null when no value or no rule. */
    isOverDutyFreeLimit: Nullable<boolean>;
    options: ParcelForwarderOption[];
}
