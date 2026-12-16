import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ParcelHouseholdRole } from './parcel-household-role.enum.js';

/**
 * A household: the people who buy together, and everything they keep in Kvali. Every row a person enters belongs to
 * exactly one, and nobody outside it can read it.
 */
export interface ParcelHousehold {
    id: UUID;
    name: string;
    /** The reader's own role in it. */
    role: ParcelHouseholdRole;
    memberCount: number;
    /** The last month closed for corrections, `YYYY-MM`. An entry in a closed month is corrected by a new entry. */
    closedThroughMonth: Nullable<string>;
    createdAt: IsoDateTime;
}

export interface CreateParcelHouseholdRequest {
    name: string;
}

export interface UpdateParcelHouseholdRequest {
    name?: string;
    /** `YYYY-MM`, never earlier than the month already closed. */
    closedThroughMonth?: string;
}

export interface ParcelHouseholdMember {
    userId: UUID;
    /** From identity, as the member shows it. */
    displayName: string;
    role: ParcelHouseholdRole;
    joinedAt: IsoDateTime;
}

export interface UpdateParcelHouseholdMemberRequest {
    role: ParcelHouseholdRole;
}

/**
 * An invitation to join a household. The token is shown once, to the member who made it, to be sent as a link; the
 * person who opens it must have a Kvali account and accepts it signed in.
 */
export interface ParcelHouseholdInvitation {
    id: UUID;
    role: ParcelHouseholdRole;
    /** Present only in the answer that created it. */
    token: Nullable<string>;
    expiresAt: IsoDateTime;
    createdAt: IsoDateTime;
}

export interface CreateParcelHouseholdInvitationRequest {
    role: ParcelHouseholdRole;
}

export interface AcceptParcelHouseholdInvitationRequest {
    token: string;
}
