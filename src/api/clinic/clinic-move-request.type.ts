import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ClinicMoveReason } from './clinic-move-reason.enum.js';
import type { ClinicMoveRequestStatus } from './clinic-move-request-status.enum.js';
import type { LocalizedText } from './localized-text.type.js';

/** One time the clinic offers in place of the visit's own. It is offered and not held. */
export interface ClinicMoveOption {
    startsAt: IsoDateTime;
    staffMemberId: UUID;
    specialistName: string;
}

/** A clinic asking a client to move one visit still booked, as reception reads it. There is at most one per visit. */
export interface ClinicMoveRequest {
    id: UUID;
    appointmentId: UUID;
    locationId: UUID;
    clientId: UUID;
    clientName: string;
    clientPhone: string;
    /** Whether the client has a confirmed address, so was emailed. When they have none, somebody calls. */
    canBeEmailed: boolean;
    treatmentId: UUID;
    treatmentName: LocalizedText;
    reason: ClinicMoveReason;
    status: ClinicMoveRequestStatus;
    /** When and with whom the visit was when the client was asked. */
    originalStartsAt: IsoDateTime;
    originalSpecialistName: string;
    /** When and with whom the visit is now: the chosen time once the client has accepted. */
    visitStartsAt: IsoDateTime;
    visitSpecialistName: string;
    /** What was offered, the earliest first. */
    options: ClinicMoveOption[];
    askedAt: IsoDateTime;
    /** When the client accepted or declined, or `null`. */
    answeredAt: Nullable<IsoDateTime>;
}

/** `GET`, `PUT` and `DELETE /appointments/:id/move-request`: the question about one visit, or `null` when none was asked. */
export interface ClinicVisitMoveRequest {
    request: Nullable<ClinicMoveRequest>;
}

/**
 * `PUT /appointments/:id/move-request`. Asking again replaces the question: other times or another reason are emailed
 * again, the same ones change nothing.
 */
export interface AskClinicVisitMoveRequest {
    reason: ClinicMoveReason;
    /** From one to `CLINIC_MOVE_MAX_OPTIONS`, each a free time from `GET /slots`, no two alike. */
    options: ClinicMoveChoice[];
}

/** One time with one specialist. */
export interface ClinicMoveChoice {
    startsAt: IsoDateTime;
    staffMemberId: UUID;
}

/** An offered time as the client sees it. */
export interface MyClinicMoveOption extends ClinicMoveOption {
    /** Whether it was still free when this was read. Somebody else may take it before the client answers. */
    isFree: boolean;
}

/** `GET /me/move-requests`: a question waiting for this client's answer. Nothing answered or closed is listed. */
export interface MyClinicMoveRequest {
    id: UUID;
    appointmentId: UUID;
    locationId: UUID;
    treatmentId: UUID;
    treatmentName: LocalizedText;
    reason: ClinicMoveReason;
    /** When and with whom the visit is, and stays unless the client chooses another time. */
    visitStartsAt: IsoDateTime;
    visitSpecialistName: string;
    /** What the clinic offers, the earliest first. All may be gone; the client can still say none suits. */
    options: MyClinicMoveOption[];
    askedAt: IsoDateTime;
}

/** `POST /me/move-requests/:id/accept`: one of the times offered. `decline` on the same address has no body. */
export type AcceptMyClinicMoveRequest = ClinicMoveChoice;

/** What a client's answer did. */
export interface MyClinicMoveAnswer {
    appointmentId: UUID;
    /** `accepted` or `declined`. */
    status: ClinicMoveRequestStatus;
    /** When the visit is now. */
    startsAt: IsoDateTime;
}
