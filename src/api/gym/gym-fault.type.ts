import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { GymFaultStatus } from './gym-fault-status.enum.js';

/** Something broken at a branch, reported by a member or written down by the staff, as the staff see it. */
export interface GymFault {
    id: UUID;
    branchId: UUID;
    /** What is broken, in the words of whoever reported it. Never shown to other members. */
    title: string;
    details: Nullable<string>;
    status: GymFaultStatus;
    /** The member who reported it, or null when the staff wrote it down. */
    reportedByMemberId: Nullable<UUID>;
    /** The member's name, or the staff member's when they are on the gym's staff list. */
    reportedByName: Nullable<string>;
    /** What the gym answers to the member who reported it. */
    reply: Nullable<string>;
    /**
     * The gym's own name for it, shown on the site and in the app as out of order until it is settled. Null shows
     * nothing.
     */
    publicLabel: Nullable<LocalizedText>;
    /** `YYYY-MM-DD`, when the gym expects it to work again. */
    expectedBackOn: Nullable<string>;
    /** When it was marked fixed or dismissed, or null while it is not settled. */
    settledAt: Nullable<IsoDateTime>;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

/** One page of faults, with how many are not settled at the branch asked about whatever the filter says. */
export interface GymFaultsPage {
    items: GymFault[];
    total: number;
    limit: number;
    offset: number;
    openCount: number;
}

/** The staff write down something broken themselves. */
export interface CreateGymFaultRequest {
    branchId: UUID;
    title: string;
    details?: Nullable<string>;
    publicLabel?: Nullable<LocalizedText>;
    expectedBackOn?: Nullable<string>;
}

/** Only what is sent changes. What was reported is never rewritten. */
export interface UpdateGymFaultRequest {
    status?: GymFaultStatus;
    reply?: Nullable<string>;
    publicLabel?: Nullable<LocalizedText>;
    expectedBackOn?: Nullable<string>;
}

/** A member reports something broken at a branch. */
export interface ReportGymFaultRequest {
    branchId: UUID;
    title: string;
    details?: Nullable<string>;
}

/** A member's own report and what became of it. */
export interface GymMyFaultReport {
    id: UUID;
    branchId: UUID;
    title: string;
    details: Nullable<string>;
    status: GymFaultStatus;
    reply: Nullable<string>;
    expectedBackOn: Nullable<string>;
    settledAt: Nullable<IsoDateTime>;
    createdAt: IsoDateTime;
}

/** Something out of order at a branch, as anybody reads it: the gym's own name for it, never what was reported. */
export interface PublicGymOutOfOrder {
    id: UUID;
    branchId: UUID;
    label: LocalizedText;
    expectedBackOn: Nullable<string>;
}
