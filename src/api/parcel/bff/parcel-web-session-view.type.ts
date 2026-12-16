import type { Nullable } from '../../../type/nil.type.js';
import type { UUID } from '../../../type/uuid.type.js';
import type { ParcelHousehold } from '../parcel-household.type.js';

/**
 * Who is signed in to the Kvali website and which household they are looking at. A person with no household yet gets
 * an empty list and creates one; the BFF remembers the chosen household in its session.
 */
export interface ParcelWebSessionView {
    userId: UUID;
    displayName: string;
    email: string;
    households: ParcelHousehold[];
    currentHouseholdId: Nullable<UUID>;
}

/** Chooses the household the website shows. */
export interface SelectParcelHouseholdRequest {
    householdId: UUID;
}
