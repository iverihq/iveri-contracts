import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { RestaurantAllergen } from './restaurant-allergen.enum.js';
import type { RestaurantBillStatus } from './restaurant-bill-status.enum.js';
import type { RestaurantBillDish } from './restaurant-bill.type.js';
import type { PublicRestaurantBranchClosure } from './restaurant-branch-closure.type.js';
import type { RestaurantOpeningPeriod } from './restaurant-branch.type.js';
import type { RestaurantDietaryTag } from './restaurant-dietary-tag.enum.js';
import type { RestaurantLineStatus } from './restaurant-line-status.enum.js';
import type { RestaurantOrderStatus } from './restaurant-order-status.enum.js';
import type { RestaurantOrderLineOption, RestaurantOrderLineRequest } from './restaurant-order.type.js';
import type { RestaurantSocialLink } from './restaurant-profile.type.js';
import type { RestaurantServiceRequestKind } from './restaurant-service-request.type.js';

export interface PublicRestaurant {
    slug: string;
    name: LocalizedText;
    tagline: LocalizedText | null;
    about: LocalizedText | null;
    currency: string;
    phone: string | null;
    email: string | null;
    logoUrl: string | null;
    coverUrl: string | null;
    socialLinks: RestaurantSocialLink[];
    /** Without it a diner with no account cannot order, because they would have nothing to pay with. */
    acceptsOnlinePayment: boolean;
}

export interface PublicRestaurantBranch {
    id: UUID;
    name: LocalizedText;
    address: LocalizedText;
    city: LocalizedText;
    phone: string | null;
    latitude: number | null;
    longitude: number | null;
    timeZone: string;
    openingHours: RestaurantOpeningPeriod[];
    isOpenNow: boolean;
    dineInEnabled: boolean;
    takeawayEnabled: boolean;
    deliveryEnabled: boolean;
    reservationsEnabled: boolean;
    /** Whether a diner can choose dishes ahead for a booking here. */
    reservationDishesEnabled: boolean;
    /** Whether a diner can ask here for a table for a party too large to book online. */
    largePartyRequestsEnabled: boolean;
    takeawayPrepMinutes: number;
    deliveryPrepMinutes: number;
    deliveryRadiusMeters: number;
    deliveryFeeMinor: number;
    deliveryMinimumOrderMinor: number;
    deliveryFreeOverMinor: number | null;
    serviceChargeBasisPoints: number;
    reservationMaxPartySize: number;
    /** Days the branch is closed that have not ended yet, starting within the next year, soonest first. */
    closures: PublicRestaurantBranchClosure[];
    /**
     * The branch is busy and takes no takeaway or delivery for a time before this; later times can still be ordered.
     * Null when it is not paused.
     */
    onlineOrdersPausedUntil: IsoDateTime | null;
    /** Minutes the kitchen has added to the preparation times above for now, because it is busy. 0 when none. */
    extraPrepMinutes: number;
}

export interface PublicRestaurantModifierOption {
    id: UUID;
    name: LocalizedText;
    priceDeltaMinor: number;
}

export interface PublicRestaurantModifierGroup {
    id: UUID;
    name: LocalizedText;
    minSelections: number;
    maxSelections: number;
    options: PublicRestaurantModifierOption[];
}

export interface PublicRestaurantMenuItem {
    id: UUID;
    name: LocalizedText;
    description: LocalizedText | null;
    priceMinor: number;
    /** What a promotion running now makes it. Null when none applies. */
    discountedPriceMinor: number | null;
    imageUrl: string | null;
    thumbnailUrl: string | null;
    allergens: RestaurantAllergen[];
    dietaryTags: RestaurantDietaryTag[];
    weightGrams: number | null;
    calories: number | null;
    isFeatured: boolean;
    /** Can be ordered for now: neither sold out nor outside its hours. Shown either way. */
    isAvailable: boolean;
    /** On the stop-list, or none left today. It cannot be ordered, not even for later. */
    isSoldOut: boolean;
    /**
     * Whether its hours and its category's allow it now. When they do not, takeaway or delivery can still be ordered for
     * a time inside them.
     */
    isServedNow: boolean;
    /** The dish's own hours in the branch's zone, beside its category's. Both null means it has none. */
    availableFrom: string | null;
    availableUntil: string | null;
    /** Sunday is 0. Empty means every day. */
    availableDays: number[];
    /**
     * How many are left today when the kitchen is counting and only a few are (10 or fewer). Null otherwise, so a
     * diner is never shown that there are forty lamb shanks.
     */
    portionsLeft: number | null;
    /**
     * One of today's dishes until then, at the price of the day in `priceMinor`; null when it is not one. The moment is
     * sent and not a yes or no, so a page left open over the end of the day can stop saying so.
     */
    dayDishUntil: IsoDateTime | null;
    modifierGroups: PublicRestaurantModifierGroup[];
}

export interface PublicRestaurantMenuCategory {
    id: UUID;
    name: LocalizedText;
    description: LocalizedText | null;
    availableFrom: string | null;
    availableUntil: string | null;
    /** Sunday is 0. Empty means every day. */
    availableDays: number[];
    items: PublicRestaurantMenuItem[];
}

export interface PublicRestaurantMenu {
    branchId: UUID;
    currency: string;
    categories: PublicRestaurantMenuCategory[];
}

/** What the table code opens. */
export interface PublicRestaurantTable {
    label: string;
    seats: number;
    branch: PublicRestaurantBranch;
}

export interface PublicRestaurantTableOrderRequest {
    lines: RestaurantOrderLineRequest[];
    note?: string | null;
    /** What the dishes came to on the page, offers included, checked as an online order's total is. */
    expectedTotalMinor?: number | null;
}

export interface PublicRestaurantTableOrderLine {
    id: UUID;
    name: LocalizedText;
    quantity: number;
    lineTotalMinor: number;
    options: RestaurantOrderLineOption[];
    note: string | null;
    status: RestaurantLineStatus;
}

export interface PublicRestaurantTableOrder {
    id: UUID;
    number: number;
    status: RestaurantOrderStatus;
    placedAt: string;
    lines: PublicRestaurantTableOrderLine[];
}

/** A table's bill as anyone holding the code can read it: dishes and prices, and no names. */
export interface PublicRestaurantTableBill {
    status: RestaurantBillStatus;
    currency: string;
    subtotalMinor: number;
    serviceChargeBasisPoints: number;
    serviceChargeMinor: number;
    totalMinor: number;
    paidMinor: number;
    balanceMinor: number;
    orders: PublicRestaurantTableOrder[];
    /** The portions somebody at the table has already paid for by name, one entry per line. */
    paidDishes: RestaurantBillDish[];
    openRequests: RestaurantServiceRequestKind[];
}

/** What a table has at the moment. No open bill is an ordinary answer: nobody has ordered yet. */
export interface PublicRestaurantTableState {
    bill: PublicRestaurantTableBill | null;
}

export interface PublicRestaurantServiceRequestBody {
    kind: RestaurantServiceRequestKind;
}
