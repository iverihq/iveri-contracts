import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ClinicCallbackTopic } from './clinic-callback-topic.enum.js';
import type { ClinicLeadStatus } from './clinic-lead-status.enum.js';
import type { ClinicSpokenLanguage } from './clinic-spoken-language.enum.js';
import type { ClinicWaitlistTimeOfDay } from './clinic-waitlist-time-of-day.enum.js';
import type { LocalizedText } from './localized-text.type.js';

/** A day a branch can call somebody back on, and the parts of it that are still ahead (`any` first). */
export interface ClinicCallbackDay {
    /** `YYYY-MM-DD` in the branch's zone. */
    date: string;
    timesOfDay: ClinicWaitlistTimeOfDay[];
}

/** A client's own request to be called back, and what became of it. */
export interface MyClinicCallback {
    id: UUID;
    /** `new` while the clinic still has to reach the client, `handled` once it did. */
    status: ClinicLeadStatus;
    locationId: UUID;
    topic: ClinicCallbackTopic;
    treatmentId: Nullable<UUID>;
    treatmentName: Nullable<LocalizedText>;
    /** The number the clinic will ring. */
    phone: string;
    /** `YYYY-MM-DD` in the branch's zone. */
    callOn: string;
    callTimeOfDay: ClinicWaitlistTimeOfDay;
    /** When the chosen part of the day begins at the branch. */
    callFrom: IsoDateTime;
    /** When it ends. A request still `new` after this is late, and stays open. */
    callUntil: IsoDateTime;
    language: Nullable<ClinicSpokenLanguage>;
    /** When the clinic rang and nobody answered, oldest first. */
    unansweredCallsAt: IsoDateTime[];
    handledAt: Nullable<IsoDateTime>;
    createdAt: IsoDateTime;
}

/** Asks for a call, or changes the one waiting. The name and the number come from the client's details. */
export interface RequestMyClinicCallback {
    locationId: UUID;
    topic: ClinicCallbackTopic;
    /** One of the days `GET /public/:slug/callback-times` offers. */
    callOn: string;
    callTimeOfDay: ClinicWaitlistTimeOfDay;
    treatmentId?: Nullable<UUID>;
    /** Left out, the language saved in the client's details; `null` asks for none. */
    language?: Nullable<ClinicSpokenLanguage>;
}
