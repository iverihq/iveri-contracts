import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ClinicCallbackTopic } from './clinic-callback-topic.enum.js';
import type { ClinicLeadKind } from './clinic-lead-kind.enum.js';
import type { ClinicLeadStatus } from './clinic-lead-status.enum.js';
import type { ClinicSpokenLanguage } from './clinic-spoken-language.enum.js';
import type { ClinicWaitlistTimeOfDay } from './clinic-waitlist-time-of-day.enum.js';

/** Somebody who asked the clinic to call them back, or asked it something. */
export interface ClinicLead {
    id: UUID;
    kind: ClinicLeadKind;
    status: ClinicLeadStatus;
    name: string;
    phone: string;
    message: Nullable<string>;
    locationId: Nullable<UUID>;
    treatmentId: Nullable<UUID>;
    /** The client who asked while signed in, or `null` for a visitor of the public form. */
    clientId: Nullable<UUID>;
    /** What a signed-in client wants to talk about. A visitor writes a `message` instead. */
    topic: Nullable<ClinicCallbackTopic>;
    /** The day they want to be called, `YYYY-MM-DD` in the branch's zone. `null` when they chose no time. */
    callOn: Nullable<string>;
    /** `null` exactly when `callOn` is, as are `callFrom` and `callUntil`. */
    callTimeOfDay: Nullable<ClinicWaitlistTimeOfDay>;
    /** When the chosen part of the day begins. */
    callFrom: Nullable<IsoDateTime>;
    /** When it ends. A callback not handled by then is overdue, and stays on the list. */
    callUntil: Nullable<IsoDateTime>;
    /** The language they want to be spoken to in. */
    callLanguage: Nullable<ClinicSpokenLanguage>;
    /** When somebody rang and nobody answered, oldest first. */
    unansweredCallsAt: IsoDateTime[];
    /** When this person agreed to be contacted. A lead cannot exist without it. */
    consentedAt: IsoDateTime;
    handledAt: Nullable<IsoDateTime>;
    createdAt: IsoDateTime;
}

export interface CreateClinicLeadRequest {
    kind: ClinicLeadKind;
    name: string;
    phone: string;
    message?: Nullable<string>;
    locationId?: Nullable<UUID>;
    treatmentId?: Nullable<UUID>;
    /** With `callTimeOfDay` and `locationId`, for a callback only: one of the days `callback-times` offers. */
    callOn?: Nullable<string>;
    callTimeOfDay?: Nullable<ClinicWaitlistTimeOfDay>;
    /** For a callback only. */
    callLanguage?: Nullable<ClinicSpokenLanguage>;
    hasPrivacyConsent: boolean;
}

export interface ChangeClinicLeadStatusRequest {
    status: ClinicLeadStatus;
}
