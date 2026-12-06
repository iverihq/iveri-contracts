import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { GymBranchOccupancy } from './gym-branch.type.js';
import type { GymExpiringMembership } from './gym-membership.type.js';
import type { GymOwingMembership } from './gym-payment.type.js';
import type { GymSession } from './gym-schedule.type.js';

/** What the owner opens the panel to find out. Lands on what needs doing. */
export interface GymOverview {
    date: string;
    currency: string;
    activeMembers: number;
    joinedThisMonth: number;
    checkInsToday: number;
    takingsTodayMinor: number;
    newLeads: number;
    owingMinor: number;
    occupancy: GymBranchOccupancy[];
    sessionsToday: GymSession[];
    expiringSoon: GymExpiringMembership[];
    owing: GymOwingMembership[];
}

export interface GymRevenueDay {
    date: string;
    amountMinor: number;
}

export interface GymRevenuePlan {
    planId: UUID;
    name: LocalizedText;
    amountMinor: number;
    count: number;
}

export interface GymRevenueReport {
    from: string;
    to: string;
    currency: string;
    totalMinor: number;
    byDay: GymRevenueDay[];
    byPlan: GymRevenuePlan[];
}

export interface GymMembersMonth {
    /** `YYYY-MM`. */
    month: string;
    joined: number;
    ended: number;
    activeAtEnd: number;
}

export interface GymMembersReport {
    months: GymMembersMonth[];
}

export interface GymClassFill {
    classTypeId: UUID;
    name: LocalizedText;
    sessions: number;
    fillPercent: Nullable<number>;
    attended: number;
    noShows: number;
}

export interface GymClassReport {
    from: string;
    to: string;
    classes: GymClassFill[];
}

export interface GymPeakHour {
    dayOfWeek: number;
    hour: number;
    checkIns: number;
}

export interface GymPeakHoursReport {
    from: string;
    to: string;
    hours: GymPeakHour[];
}

/** One product's counter sales over a range: what the desk rang up, before money given back. */
export interface GymProductSales {
    productId: UUID;
    /** The name the product has now, or as last sold if it was since renamed away. */
    name: LocalizedText;
    quantity: number;
    amountMinor: number;
}

/**
 * Counter sales over a range, in the gym's currency. Money given back is a sum and not per product, because a refund
 * returns an amount from a sale rather than named items.
 */
export interface GymSalesReport {
    from: string;
    to: string;
    currency: string;
    /** Sales (not refunds) in the range. */
    saleCount: number;
    soldMinor: number;
    /** Refunds recorded in the range, whenever the sale they belong to was. */
    refundedMinor: number;
    netMinor: number;
    /** Highest takings first. */
    products: GymProductSales[];
}

export interface GymRatedClass {
    classTypeId: UUID;
    name: LocalizedText;
    ratingCount: number;
    /** To one decimal place. */
    averageRating: number;
}

export interface GymRatedTrainer {
    trainerId: UUID;
    trainerName: string;
    ratingCount: number;
    /** To one decimal place. */
    averageRating: number;
}

/** A rating that came with words, for the manager to read and follow up. */
export interface GymClassRatingComment {
    bookingId: UUID;
    memberId: UUID;
    memberName: string;
    className: LocalizedText;
    trainerName: string;
    branchId: UUID;
    startsAt: IsoDateTime;
    rating: number;
    comment: string;
    ratedAt: IsoDateTime;
}

/** Members' ratings of classes held in a range (by the class's date, not the rating's). */
export interface GymClassRatingsReport {
    from: string;
    to: string;
    ratingCount: number;
    /** To one decimal place; null when nobody rated, never 0, because no ratings is not a bad class. */
    averageRating: Nullable<number>;
    /** Most rated first. */
    classes: GymRatedClass[];
    trainers: GymRatedTrainer[];
    /** Newest first, at most `GYM_CLASS_RATING_COMMENTS_SHOWN`. */
    comments: GymClassRatingComment[];
}
