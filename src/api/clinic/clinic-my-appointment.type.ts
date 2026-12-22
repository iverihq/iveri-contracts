import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ClinicAppointmentStatus } from './clinic-appointment-status.enum.js';
import type { ClinicAppointmentLine } from './clinic-appointment.type.js';
import type { ClinicCancellationDeposit } from './clinic-cancellation-deposit.enum.js';
import type { ClinicDepositOnCancel } from './clinic-deposit-on-cancel.enum.js';
import type { ClinicDepositStatus } from './clinic-deposit-status.enum.js';
import type { ClinicEarlierWish } from './clinic-earlier-wish.type.js';
import type { ClinicScreeningAnswerRequest, SignClinicConsentRequest } from './clinic-record.type.js';
import type { ClinicSpokenLanguage } from './clinic-spoken-language.enum.js';
import type { LocalizedText } from './localized-text.type.js';

/** A client's own view of a booking, without the room and machine the clinic assigned. */
export interface MyClinicAppointment {
    id: UUID;
    locationId: UUID;
    specialistName: string;
    treatmentId: UUID;
    treatmentName: LocalizedText;
    status: ClinicAppointmentStatus;
    startsAt: IsoDateTime;
    endsAt: IsoDateTime;
    currency: string;
    totalMinor: number;
    discountMinor: number;
    promotionName: Nullable<LocalizedText>;
    /** Whether an online deposit holds this visit, and where it stands. */
    depositStatus: ClinicDepositStatus;
    /** What was asked online, in minor units of `currency`. Zero when nothing was. */
    depositMinor: number;
    /** Until when the slot is held for an unpaid deposit. */
    depositExpiresAt: Nullable<IsoDateTime>;
    depositPaidAt: Nullable<IsoDateTime>;
    /**
     * When the visit was cancelled, by anybody or by an unpaid deposit releasing it. A deposit paid after this landed on
     * a visit that was no longer happening.
     */
    cancelledAt: Nullable<IsoDateTime>;
    /** What became of a paid deposit when the client cancelled, or `null` when nothing was decided. */
    depositOnCancel: Nullable<ClinicDepositOnCancel>;
    /** How late the client said they would be, in minutes, or `null` when they said nothing (or took it back). */
    lateByMinutes: Nullable<number>;
    /** When the client said it. */
    lateReportedAt: Nullable<IsoDateTime>;
    lines: ClinicAppointmentLine[];
    note: Nullable<string>;
    /** Whether the clinic's rules still let this client cancel it themselves. */
    canCancel: boolean;
    /** Whether this visit is over and has not been reviewed yet. */
    canReview: boolean;
    /** Whether the client may say now that they are running late (see `CLINIC_LATE_NOTICE_HOURS_BEFORE`). */
    canReportLate: boolean;
    /** When this client, or the clinic for them, said they are coming, or `null`. Moving the visit clears it. */
    confirmedAt: Nullable<IsoDateTime>;
    /** Whether the client may say now that they are coming (see `CLINIC_CONFIRM_HOURS_BEFORE`). */
    canConfirm: boolean;
    /** When this client said they are at the branch, or `null`. */
    arrivedAt: Nullable<IsoDateTime>;
    /** Whether the client may say now that they have arrived (see `CLINIC_ARRIVAL_MINUTES_BEFORE`). */
    canReportArrival: boolean;
    /**
     * About how many minutes behind the specialist is running today, or `null` when nothing was said, the visit is over
     * or not close yet (see `CLINIC_DELAY_SHOWN_HOURS_AHEAD`), or that later start has passed. The visit keeps its time.
     */
    runningBehindMinutes: Nullable<number>;
    /** When the clinic said so; `null` exactly when `runningBehindMinutes` is. */
    runningBehindSince: Nullable<IsoDateTime>;
    /** That the client would come sooner, or `null`. Moving the visit ends it. */
    earlierWish: Nullable<ClinicEarlierWish>;
    /** Whether the client may ask for an earlier time now (see `CLINIC_EARLIER_WISH_MIN_HOURS_BEFORE`). */
    canWishEarlier: boolean;
    /**
     * How to prepare, as the clinic's treatment says now, or `null` when it says nothing or the visit is no longer
     * ahead.
     */
    preparation: Nullable<LocalizedText>;
}

/**
 * What cancelling one of my visits now would do with its deposit (`GET /me/appointments/:id/cancellation`). Read just
 * before the client confirms; the clinic decides again when the cancellation arrives, by its own clock.
 */
export interface MyClinicCancellation {
    deposit: ClinicCancellationDeposit;
    /** What would come back or be kept, in minor units of `currency`. Zero with `none`. */
    depositMinor: number;
    currency: string;
    /** How many hours before the visit a cancellation still gets the deposit back, or `null` when it never does. */
    depositRefundCutoffHours: Nullable<number>;
}

/** Another time for a visit already booked. Everything agreed for it stays as it was. */
export interface RescheduleMyClinicAppointmentRequest {
    startsAt: IsoDateTime;
    staffMemberId: UUID;
}

export interface BookMyClinicAppointmentRequest {
    locationId: UUID;
    treatmentId: UUID;
    optionIds: UUID[];
    staffMemberId: UUID;
    startsAt: IsoDateTime;
    note?: Nullable<string>;
    /** One answer for each of the treatment's questions. Required when it has any. */
    screening?: ClinicScreeningAnswerRequest[];
    /** Required when the treatment has a consent form this client has not signed yet. */
    consent?: SignClinicConsentRequest;
}

/** What one client still has to do before booking one treatment. */
export interface MyClinicBookingStatus {
    /** Whether the booking has to carry a signature, which it does until the current form is signed. */
    needsConsent: boolean;
    /** When this client's next session may start, or `null` when nothing they have booked limits it. */
    nextSessionFrom: Nullable<IsoDateTime>;
    /**
     * Until when this client cannot book online after repeated no-shows, or `null` when they can. Moving a visit they
     * already hold is not affected.
     */
    bookingPausedUntil: Nullable<IsoDateTime>;
}

export interface SaveMyClinicClientRequest {
    firstName: string;
    lastName: string;
    phone: string;
    email?: Nullable<string>;
    /** The language the client reads, which their emails are written in. */
    localeCode?: string;
    /** The language they want to be spoken to in. Left out, it stays as it was; `null` clears it. */
    preferredLanguage?: Nullable<ClinicSpokenLanguage>;
}

/** The token from a confirmation link. It is the only thing the public route accepts. */
export interface ConfirmClinicEmailRequest {
    token: string;
}
