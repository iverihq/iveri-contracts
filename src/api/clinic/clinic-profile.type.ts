import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { LocalizedText } from './localized-text.type.js';

/** How a clinic presents itself to the public, and the rules for booking online. */
/** Where else a clinic can be found. WhatsApp is a phone number and the rest are addresses. */
export interface ClinicSocialLinks {
    instagram: Nullable<string>;
    facebook: Nullable<string>;
    tiktok: Nullable<string>;
    whatsapp: Nullable<string>;
}

export interface ClinicProfile {
    id: UUID;
    /** The name its public address and app build use. Unique across every clinic. */
    slug: string;
    name: LocalizedText;
    tagline: Nullable<LocalizedText>;
    about: Nullable<LocalizedText>;
    socialLinks: Nullable<ClinicSocialLinks>;
    phone: Nullable<string>;
    email: Nullable<string>;
    /** The clinic's public website, which the links in its emails point at. No path, no trailing slash. */
    siteUrl: Nullable<string>;
    /** Nothing about the clinic is public until this is true. */
    isPublished: boolean;
    /** How long before a booking a client can still cancel it themselves. */
    clientCancelCutoffHours: number;
    /** How far ahead a client can book. */
    bookingHorizonDays: number;
    /**
     * A client who cancels at least this many hours before a visit gets its online deposit back automatically, in full.
     * `null`, the default, gives nothing back on its own: reception decides with the Refund button.
     */
    depositRefundCutoffHours: Nullable<number>;
    /** Whether this deployment takes online deposits for this clinic. The deposit settings mean nothing without it. */
    takesDeposits: boolean;
    /** The share of money paid that comes back as bonus. Zero means the clinic runs no bonus programme. */
    bonusEarnPercent: number;
    /**
     * Online booking pauses for a client who missed this many visits (`no-show`) within `bookingNoShowWindowDays`;
     * 0 turns the rule off, and it is off until a clinic sets it. Reception is never held to it.
     */
    bookingNoShowLimit: number;
    bookingNoShowWindowDays: number;
    /** How long the pause lasts after the latest no-show. It also ends when the counted no-shows leave the window. */
    bookingNoShowPauseDays: number;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

export interface SaveClinicProfileRequest {
    slug: string;
    name: LocalizedText;
    tagline?: Nullable<LocalizedText>;
    about?: Nullable<LocalizedText>;
    socialLinks?: Nullable<ClinicSocialLinks>;
    phone?: Nullable<string>;
    email?: Nullable<string>;
    siteUrl?: Nullable<string>;
    isPublished: boolean;
    clientCancelCutoffHours: number;
    bookingHorizonDays: number;
    bonusEarnPercent?: number;
    /** Omitted keeps what is stored; `null` turns the automatic refund off. Refused where no deposits are taken. */
    depositRefundCutoffHours?: Nullable<number>;
    /** Each left out keeps what is stored. */
    bookingNoShowLimit?: number;
    bookingNoShowWindowDays?: number;
    bookingNoShowPauseDays?: number;
}
