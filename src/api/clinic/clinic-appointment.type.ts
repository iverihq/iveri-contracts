import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ClinicAppointmentStatus } from './clinic-appointment-status.enum.js';
import type { ClinicCompletionSource } from './clinic-completion-source.enum.js';
import type { ClinicConfirmationSource } from './clinic-confirmation-source.enum.js';
import type { ClinicDepositOnCancel } from './clinic-deposit-on-cancel.enum.js';
import type { ClinicDepositStatus } from './clinic-deposit-status.enum.js';
import type { ClinicEarlierWish } from './clinic-earlier-wish.type.js';
import type { ClinicSpokenLanguage } from './clinic-spoken-language.enum.js';
import type { LocalizedText } from './localized-text.type.js';

/** One option as it was when the appointment was booked. A later price change does not touch it. */
export interface ClinicAppointmentLine {
    optionId: UUID;
    name: LocalizedText;
    durationMinutes: number;
    priceMinor: number;
}

export interface ClinicAppointment {
    id: UUID;
    locationId: UUID;
    staffMemberId: UUID;
    roomId: UUID;
    deviceId: Nullable<UUID>;
    clientId: UUID;
    clientName: string;
    clientPhone: string;
    /** The language the client wants to be spoken to in now, or `null` when they asked for none. */
    clientPreferredLanguage: Nullable<ClinicSpokenLanguage>;
    /**
     * Whether the specialist speaks `clientPreferredLanguage`. `null` when the client asked for none, or the
     * specialist's languages are not filled in: unknown is not "no".
     */
    specialistSpeaksIt: Nullable<boolean>;
    treatmentId: UUID;
    treatmentName: LocalizedText;
    status: ClinicAppointmentStatus;
    startsAt: IsoDateTime;
    /** When the treatment itself finishes. */
    endsAt: IsoDateTime;
    /** When the specialist, the room and any machine are free again, which includes the buffer. */
    blockedUntil: IsoDateTime;
    currency: string;
    /** What the client pays, after any promotion. */
    totalMinor: number;
    /** How much a promotion took off, as it stood when this was booked. */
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
    /**
     * What became of a paid deposit when the client cancelled the visit themselves: `kept` is one the desk may still
     * give back by hand. `null` when nothing was decided, which includes every visit the clinic cancelled.
     */
    depositOnCancel: Nullable<ClinicDepositOnCancel>;
    /** How late the client said they would be, in minutes, or `null` when they said nothing (or took it back). */
    lateByMinutes: Nullable<number>;
    /** When the client said it. */
    lateReportedAt: Nullable<IsoDateTime>;
    /** When the client, or reception for them, said they are coming, or `null`. Moving the visit clears it. */
    confirmedAt: Nullable<IsoDateTime>;
    /** Who said so; `null` exactly when `confirmedAt` is. */
    confirmedBy: Nullable<ClinicConfirmationSource>;
    /** When reception last called and nobody answered, while the visit is still unconfirmed. */
    unansweredCallAt: Nullable<IsoDateTime>;
    /** When the client said they are at the branch, or `null`. Checking them in is still reception's to do. */
    arrivedAt: Nullable<IsoDateTime>;
    /** That the client would come sooner if a time came free, or `null`. */
    earlierWish: Nullable<ClinicEarlierWish>;
    /** When the visit was marked as finished, or `null`: also on a visit finished before this was kept. */
    completedAt: Nullable<IsoDateTime>;
    /** Who marked it; `null` exactly when `completedAt` is. */
    completedBy: Nullable<ClinicCompletionSource>;
    lines: ClinicAppointmentLine[];
    note: Nullable<string>;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

export interface CreateClinicAppointmentRequest {
    locationId: UUID;
    treatmentId: UUID;
    optionIds: UUID[];
    staffMemberId: UUID;
    clientId: UUID;
    startsAt: IsoDateTime;
    note?: Nullable<string>;
}

export interface ChangeClinicAppointmentStatusRequest {
    status: ClinicAppointmentStatus;
}

/**
 * Another time, and perhaps another specialist, for a visit the desk is moving. The same visit stays: its consent, its
 * answers, anything paid and the price agreed.
 */
export interface RescheduleClinicAppointmentRequest {
    startsAt: IsoDateTime;
    staffMemberId: UUID;
}
