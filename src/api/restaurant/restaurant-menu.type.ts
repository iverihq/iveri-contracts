import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { RestaurantAllergen } from './restaurant-allergen.enum.js';
import type { RestaurantDietaryTag } from './restaurant-dietary-tag.enum.js';
import type { RestaurantResourceStatus } from './restaurant-resource-status.enum.js';

/** Where a plate is made: the hot kitchen, the bar. A ticket is what one station sees of an order. */
export interface RestaurantStation {
    id: UUID;
    name: LocalizedText;
    position: number;
    status: RestaurantResourceStatus;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

export interface CreateRestaurantStationRequest {
    name: LocalizedText;
    position?: number;
}

export interface UpdateRestaurantStationRequest {
    name?: LocalizedText;
    position?: number;
    status?: RestaurantResourceStatus;
}

export interface RestaurantMenuCategory {
    id: UUID;
    name: LocalizedText;
    description: LocalizedText | null;
    position: number;
    /** Wall-clock times in the branch's zone. Both null means all day; closing before it opens runs past midnight. */
    availableFrom: string | null;
    availableUntil: string | null;
    /** Sunday is 0. Empty means every day. A window past midnight belongs to the day it began on. */
    availableDays: number[];
    status: RestaurantResourceStatus;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

export interface CreateRestaurantMenuCategoryRequest {
    name: LocalizedText;
    description?: LocalizedText | null;
    position?: number;
    availableFrom?: string | null;
    availableUntil?: string | null;
    availableDays?: number[];
}

export interface UpdateRestaurantMenuCategoryRequest extends Partial<CreateRestaurantMenuCategoryRequest> {
    status?: RestaurantResourceStatus;
}

export interface RestaurantModifierOption {
    id: UUID;
    name: LocalizedText;
    /** Added to the item's price. May be negative. */
    priceDeltaMinor: number;
    position: number;
    status: RestaurantResourceStatus;
}

/**
 * A choice on a dish. Size is a group with exactly one pick and "extras" a group with none required,
 * so one mechanism covers both, and a group is shared by every dish that offers it.
 */
export interface RestaurantModifierGroup {
    id: UUID;
    name: LocalizedText;
    minSelections: number;
    maxSelections: number;
    status: RestaurantResourceStatus;
    options: RestaurantModifierOption[];
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

export interface RestaurantModifierOptionInput {
    /** Present when keeping an option, so an order that names it still can. */
    id?: UUID;
    name: LocalizedText;
    priceDeltaMinor: number;
    status?: RestaurantResourceStatus;
}

export interface CreateRestaurantModifierGroupRequest {
    name: LocalizedText;
    minSelections: number;
    maxSelections: number;
    options: RestaurantModifierOptionInput[];
}

export interface UpdateRestaurantModifierGroupRequest extends Partial<CreateRestaurantModifierGroupRequest> {
    status?: RestaurantResourceStatus;
}

export interface RestaurantMenuItem {
    id: UUID;
    categoryId: UUID;
    stationId: UUID;
    name: LocalizedText;
    description: LocalizedText | null;
    priceMinor: number;
    imageUrl: string | null;
    thumbnailUrl: string | null;
    allergens: RestaurantAllergen[];
    dietaryTags: RestaurantDietaryTag[];
    prepMinutes: number | null;
    weightGrams: number | null;
    calories: number | null;
    isFeatured: boolean;
    /**
     * The dish's own hours and days, as its category's work. It is served only while both allow it; both null and no days
     * means whenever its category is.
     */
    availableFrom: string | null;
    availableUntil: string | null;
    availableDays: number[];
    position: number;
    status: RestaurantResourceStatus;
    /** In the order they are asked. */
    modifierGroupIds: UUID[];
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

export interface CreateRestaurantMenuItemRequest {
    categoryId: UUID;
    stationId: UUID;
    name: LocalizedText;
    description?: LocalizedText | null;
    priceMinor: number;
    allergens?: RestaurantAllergen[];
    dietaryTags?: RestaurantDietaryTag[];
    prepMinutes?: number | null;
    weightGrams?: number | null;
    calories?: number | null;
    isFeatured?: boolean;
    availableFrom?: string | null;
    availableUntil?: string | null;
    availableDays?: number[];
    position?: number;
    modifierGroupIds?: UUID[];
}

export interface UpdateRestaurantMenuItemRequest extends Partial<CreateRestaurantMenuItemRequest> {
    status?: RestaurantResourceStatus;
}

/** How one branch differs from the menu. A row exists only where it does. */
export interface RestaurantBranchItem {
    itemId: UUID;
    branchId: UUID;
    isHidden: boolean;
    priceMinorOverride: number | null;
    /** Null is not sold out. A date in the far future is sold out until somebody says otherwise. */
    soldOutUntil: IsoDateTime | null;
    /**
     * How many portions are left to sell while the kitchen is counting; null when nobody is. Every order takes from it
     * and a portion that never reached the kitchen goes back. At 0 the dish is sold out.
     */
    portionsLeft: number | null;
    /** When the count stops, which is the end of the branch's business day. Null when nobody is counting. */
    portionsUntil: IsoDateTime | null;
    /**
     * A dish of the day until then. A moment that has passed is the last day it was one, kept so it can be chosen again;
     * null is never. A hidden dish is on the menu while it is a dish of the day.
     */
    dayDishUntil: IsoDateTime | null;
    /** What it cost or costs as a dish of the day. Null is the branch's usual price. */
    dayPriceMinor: number | null;
}

/**
 * Makes a dish one of the branch's dishes of the day until the end of its business day, or changes how it is one. The
 * whole choice is sent: a price left out is the usual price.
 */
export interface SetRestaurantDayDishRequest {
    priceMinor?: number | null;
    /** Portions to count, 0 to 999, as `SetRestaurantItemPortionsRequest`. Left out, a count already running goes on. */
    count?: number;
}

/** Starts counting a dish's portions for the rest of the branch's business day, or sets the count again. */
export interface SetRestaurantItemPortionsRequest {
    /** 0 to 999. */
    count: number;
}

export interface UpdateRestaurantBranchItemRequest {
    isHidden?: boolean;
    priceMinorOverride?: number | null;
}

/** Puts a dish on the stop-list. `end-of-day` ends with the branch's business day. */
export interface MarkRestaurantItemSoldOutRequest {
    until: 'end-of-day' | 'indefinite';
}
