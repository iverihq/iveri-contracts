import type { Nullable } from '../../../type/nil.type.js';
import type { UUID } from '../../../type/uuid.type.js';
import type { ParcelHousehold } from '../parcel-household.type.js';

import type { ParcelAppViewGap } from './parcel-app-view-gap.enum.js';
import type { ParcelHomeCounts, ParcelHomeLists, ParcelPeopleNames } from './parcel-home-summary.type.js';
import type { ParcelViewPart } from './parcel-view-part.type.js';

/** The phone app's home in one request: what is coming, what to declare, each person's customs room. */
export interface ParcelAppHomeView {
    households: ParcelHousehold[];
    currentHouseholdId: Nullable<UUID>;
    counts: ParcelViewPart<ParcelHomeCounts, ParcelAppViewGap>;
    lists: ParcelViewPart<ParcelHomeLists, ParcelAppViewGap>;
    unreadNotices: ParcelViewPart<number, ParcelAppViewGap>;
    people: ParcelPeopleNames;
}
