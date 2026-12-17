import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ParcelChangeSource } from './parcel-change-source.enum.js';
import type { ParcelConflictChoice } from './parcel-conflict-choice.enum.js';
import type { ParcelTrackedField } from './parcel-tracked-field.enum.js';
import type { ParcelTrackingFailure } from './parcel-tracking-failure.enum.js';
import type { ParcelTrackingLinkStatus } from './parcel-tracking-link-status.enum.js';

/** A fee as the forwarder states it: the amount, its currency and whether it is paid. */
export interface ParcelTrackedFee {
    amountMinor: number;
    currency: string;
    isPaid: boolean;
}

/**
 * One tracked value. Which type it is follows its field: a `ParcelStatus` for `status`, grams for the two weights, a
 * `ParcelFeeBasis` for `fee-billed-by`, the flight's code, a `YYYY-MM-DD` day for `arrived-on`, a fee for `fee`.
 */
export type ParcelTrackedValue = Nullable<string | number | ParcelTrackedFee>;

/**
 * The forwarder says something else than a value a person entered. Kvali never overwrites a person's value: the parcel
 * keeps it, and the forwarder's is shown beside it until the person chooses.
 */
export interface ParcelTrackingConflict {
    field: ParcelTrackedField;
    forwarderValue: ParcelTrackedValue;
    since: IsoDateTime;
}

/** What tracking knows about one parcel. Absent while its forwarder account is not linked or the parcel not seen. */
export interface ParcelForwarderSync {
    source: ParcelChangeSource;
    linkId: UUID;
    /** When the forwarder last answered about this parcel. */
    syncedAt: IsoDateTime;
    /** The forwarder's own status word, as it wrote it. */
    forwarderStatus: Nullable<string>;
    conflicts: ParcelTrackingConflict[];
}

/** One change tracking made to a parcel, or held back as a conflict (`isApplied` false). Never edited afterwards. */
export interface ParcelTrackingChange {
    id: UUID;
    parcelId: UUID;
    field: ParcelTrackedField;
    fromValue: ParcelTrackedValue;
    toValue: ParcelTrackedValue;
    source: ParcelChangeSource;
    isApplied: boolean;
    createdAt: IsoDateTime;
}

/** What one sync of a forwarder account did. */
export interface ParcelTrackingSyncResult {
    /** Parcels the forwarder listed that are in Kvali under this account. */
    matched: number;
    /** Of those, parcels at least one value of which changed. */
    updated: number;
    /** Values held back because a person had entered another one. */
    conflicts: number;
    /** Parcels the forwarder listed that Kvali does not hold under this account; tracking never adds parcels. */
    notInKvali: number;
    /** The first of those trackings, at most 20, so a person can add them. */
    notInKvaliTrackings: string[];
}

/**
 * A forwarder account read through a Conduit connection. Kvali stores the connection's id only: the forwarder's key
 * stays in Conduit, entered there by whoever holds it.
 */
export interface ParcelTrackingLink {
    id: UUID;
    forwarderAccountId: UUID;
    forwarderId: UUID;
    connectionId: UUID;
    status: ParcelTrackingLinkStatus;
    /** Failed syncs since the last one that worked. */
    attemptCount: number;
    nextSyncAt: Nullable<IsoDateTime>;
    lastAttemptAt: Nullable<IsoDateTime>;
    lastSyncedAt: Nullable<IsoDateTime>;
    lastResult: Nullable<ParcelTrackingSyncResult>;
    lastFailure: Nullable<ParcelTrackingFailure>;
    createdAt: IsoDateTime;
}

/** A household's tracking links, and the forwarders whose tracking Kvali can read. */
export interface ParcelTrackingOverview {
    links: ParcelTrackingLink[];
    trackableForwarderIds: UUID[];
}

/** Names the Conduit connection that reads this forwarder account. Never a key. */
export interface LinkParcelTrackingRequest {
    connectionId: UUID;
}

export interface ResolveParcelTrackingConflictRequest {
    field: ParcelTrackedField;
    keep: ParcelConflictChoice;
}
