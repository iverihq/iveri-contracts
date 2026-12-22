import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { GymFoundItemStatus } from './gym-found-item-status.enum.js';
import type { GymLostItemKind } from './gym-lost-item-kind.enum.js';
import type { GymLostReportStatus } from './gym-lost-report-status.enum.js';

/** Something found at a branch, as the staff see it. */
export interface GymFoundItem {
    id: UUID;
    branchId: UUID;
    kind: GymLostItemKind;
    /** What members read beside the kind, such as "black, with a red lace". */
    label: Nullable<LocalizedText>;
    /** Where it was found, in the gym's own words. */
    place: Nullable<LocalizedText>;
    /** `YYYY-MM-DD`, on the branch's calendar. */
    foundOn: string;
    /** Only the staff read it: what tells whose it is, such as initials inside. */
    staffNote: Nullable<string>;
    status: GymFoundItemStatus;
    /** The member who was told it is theirs and has not come for it yet. */
    promisedTo: Nullable<GymFoundItemMember>;
    /** The member it was handed to, when the desk said who. */
    returnedTo: Nullable<GymFoundItemMember>;
    /** How many open reports say it may be theirs. */
    openClaims: number;
    settledAt: Nullable<IsoDateTime>;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

export interface GymFoundItemMember {
    memberId: UUID;
    memberName: string;
}

export interface GymFoundItemsPage {
    items: GymFoundItem[];
    total: number;
    limit: number;
    offset: number;
}

export interface CreateGymFoundItemRequest {
    branchId: UUID;
    kind: GymLostItemKind;
    label?: Nullable<LocalizedText>;
    place?: Nullable<LocalizedText>;
    /** Today or earlier. */
    foundOn: string;
    staffNote?: Nullable<string>;
}

/** Only what is sent changes. */
export interface UpdateGymFoundItemRequest {
    kind?: GymLostItemKind;
    label?: Nullable<LocalizedText>;
    place?: Nullable<LocalizedText>;
    foundOn?: string;
    staffNote?: Nullable<string>;
}

/** It was handed over. Without a member it goes to whoever was told it is theirs, or to somebody not named. */
export interface ReturnGymFoundItemRequest {
    memberId?: UUID;
}

/** The found thing a report names, whatever has become of it. */
export interface GymLostReportItem {
    id: UUID;
    branchId: UUID;
    kind: GymLostItemKind;
    label: Nullable<LocalizedText>;
    status: GymFoundItemStatus;
}

/** Something a member says they lost, as the staff see it. */
export interface GymLostReport {
    id: UUID;
    /** Where they think they lost it. */
    branchId: UUID;
    memberId: UUID;
    memberName: string;
    kind: GymLostItemKind;
    /** What it is, or how they would know it is theirs, in their own words. */
    description: string;
    /** `YYYY-MM-DD`, or null when they do not know. */
    lostOn: Nullable<string>;
    /** The found thing they say may be theirs, or the one the gym matched to it. */
    foundItem: Nullable<GymLostReportItem>;
    status: GymLostReportStatus;
    reply: Nullable<string>;
    settledAt: Nullable<IsoDateTime>;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

/** One page of reports, with how many wait for an answer at the branch asked about whatever the filter says. */
export interface GymLostReportsPage {
    items: GymLostReport[];
    total: number;
    limit: number;
    offset: number;
    openCount: number;
}

/** What the gym tells the member. `open` asks them something in `reply`, or takes an earlier answer back. */
export interface AnswerGymLostReportRequest {
    status: GymLostReportStatus.OPEN | GymLostReportStatus.FOUND | GymLostReportStatus.NOT_FOUND;
    /** Which found thing it is. Needed for `found`, unless the report already names one. */
    foundItemId?: UUID;
    /** What is left out stays; null clears it. */
    reply?: Nullable<string>;
}

/** Something found, as a member looking for their own reads it. It never carries the staff's note. */
export interface GymMyFoundItem {
    id: UUID;
    branchId: UUID;
    branchName: LocalizedText;
    kind: GymLostItemKind;
    label: Nullable<LocalizedText>;
    place: Nullable<LocalizedText>;
    foundOn: string;
    /** The member's own report saying it may be theirs, while it is open or answered `found`. */
    myReportId: Nullable<UUID>;
}

export interface ClaimGymFoundItemRequest {
    /** How they would know it is theirs. */
    description: string;
}

export interface ReportGymLostItemRequest {
    branchId: UUID;
    kind: GymLostItemKind;
    description: string;
    /** Today or earlier. */
    lostOn?: Nullable<string>;
}

/** The found thing a member's report names. */
export interface GymMyLostReportItem {
    id: UUID;
    /** Where to come for it. */
    branchId: UUID;
    branchName: LocalizedText;
    kind: GymLostItemKind;
    label: Nullable<LocalizedText>;
    /** The gym still has it, and has not told another member that it is theirs. */
    isStillHere: boolean;
}

export interface GymMyLostReport {
    id: UUID;
    branchId: UUID;
    branchName: LocalizedText;
    kind: GymLostItemKind;
    description: string;
    lostOn: Nullable<string>;
    foundItem: Nullable<GymMyLostReportItem>;
    status: GymLostReportStatus;
    reply: Nullable<string>;
    /** It is open or `found`, so it can still be taken back. */
    canWithdraw: boolean;
    settledAt: Nullable<IsoDateTime>;
    createdAt: IsoDateTime;
}
