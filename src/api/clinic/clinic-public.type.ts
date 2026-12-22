import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { PublicBranchClosure } from './clinic-location-closure.type.js';
import type { ClinicMediaImage } from './clinic-media.type.js';
import type { ClinicSocialLinks } from './clinic-profile.type.js';
import type { ClinicReviewReply } from './clinic-review-reply.type.js';
import type { ClinicSpokenLanguage } from './clinic-spoken-language.enum.js';
import type { ClinicWorkingPeriod } from './clinic-staff.type.js';
import type { ClinicTreatmentContent } from './clinic-treatment.type.js';
import type { LocalizedText } from './localized-text.type.js';

/**
 * What anybody on the internet may read.
 *
 * Declared apart from the staff shapes on purpose. A field added to one of those does not reach
 * the public until somebody adds it here too.
 */
export interface PublicClinic {
    slug: string;
    name: LocalizedText;
    tagline: Nullable<LocalizedText>;
    about: Nullable<LocalizedText>;
    socialLinks: Nullable<ClinicSocialLinks>;
    phone: Nullable<string>;
    email: Nullable<string>;
    bookingHorizonDays: number;
    /** A client cancelling at least this many hours ahead gets an online deposit back, or `null` when they never do. */
    depositRefundCutoffHours: Nullable<number>;
}

export interface PublicSpecialty {
    id: UUID;
    slug: string;
    name: LocalizedText;
}

export interface PublicBranch {
    id: UUID;
    name: LocalizedText;
    city: LocalizedText;
    address: Nullable<string>;
    phone: Nullable<string>;
    timeZone: string;
    specialtyIds: UUID[];
    openingHours: ClinicWorkingPeriod[];
    latitude: Nullable<number>;
    longitude: Nullable<number>;
    /** Closures that have not ended, soonest first, starting within the next year. */
    closures: PublicBranchClosure[];
}

export interface PublicTreatmentOption {
    id: UUID;
    name: LocalizedText;
    durationMinutes: number;
    priceMinor: number;
    /** The price under the treatment's promotion, or null when there is none. */
    promotionPriceMinor: Nullable<number>;
}

/** The best promotion running today for one treatment. */
export interface PublicTreatmentPromotion {
    id: UUID;
    name: LocalizedText;
    discountPercent: number;
    endsOn: string;
    /** Where it applies. Booking at any other branch costs the full price. */
    locationIds: UUID[];
}

export interface PublicTreatment {
    id: UUID;
    specialtyId: UUID;
    name: LocalizedText;
    description: Nullable<LocalizedText>;
    currency: string;
    minDaysBetweenSessions: Nullable<number>;
    isBookableOnline: boolean;
    /**
     * What booking online asks to be paid first, or `null` when nothing is. A visit costing less is
     * asked for its whole price.
     */
    depositMinor: Nullable<number>;
    options: PublicTreatmentOption[];
    promotion: Nullable<PublicTreatmentPromotion>;
    content: ClinicTreatmentContent;
    image: Nullable<ClinicMediaImage>;
}

export interface PublicSpecialist {
    id: UUID;
    displayName: string;
    locationId: UUID;
    treatmentIds: UUID[];
    title: Nullable<LocalizedText>;
    bio: Nullable<LocalizedText>;
    experienceYears: Nullable<number>;
    /** The languages they speak with clients; empty when the clinic has not said. */
    spokenLanguages: ClinicSpokenLanguage[];
    photo: Nullable<ClinicMediaImage>;
}

/** A promotion running today, biggest discount first. */
export interface PublicPromotion {
    id: UUID;
    name: LocalizedText;
    description: Nullable<LocalizedText>;
    discountPercent: number;
    startsOn: string;
    endsOn: string;
    showInBanner: boolean;
    treatmentIds: UUID[];
    locationIds: UUID[];
}

/** A published review. It names a client only if they agreed, and otherwise `authorName` is null. */
export interface PublicReview {
    id: UUID;
    rating: number;
    comment: Nullable<string>;
    authorName: Nullable<string>;
    treatmentId: UUID;
    treatmentName: LocalizedText;
    staffMemberId: UUID;
    specialistName: string;
    createdAt: IsoDateTime;
    /** The clinic's answer, or null. */
    reply: Nullable<ClinicReviewReply>;
}

/** The newest published reviews, and what all of those matching the filter add up to. */
export interface PublicReviewList {
    averageRating: Nullable<number>;
    count: number;
    items: PublicReview[];
}

export interface PublicScreeningQuestion {
    id: UUID;
    text: LocalizedText;
    /** The answer that rules the treatment out, or `null` when it is only for the specialist to read. */
    stopsBookingOn: Nullable<boolean>;
}

export interface PublicConsentForm {
    version: number;
    body: LocalizedText;
}

/**
 * What a treatment asks of somebody before it can be booked.
 *
 * The rule travels with the question so a client can stop at the answer that rules it out, without
 * sending somebody's health information anywhere when no booking is going to follow.
 */
export interface PublicBookingForm {
    questions: PublicScreeningQuestion[];
    consent: Nullable<PublicConsentForm>;
}
