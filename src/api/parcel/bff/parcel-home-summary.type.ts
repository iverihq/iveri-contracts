import type { UUID } from '../../../type/uuid.type.js';
import type { ParcelOrder } from '../parcel-order.type.js';
import type { ParcelCustomsRoom } from '../parcel-report.type.js';
import type { Parcel } from '../parcel.type.js';

/** The counts a Kvali home screen leads with. */
export interface ParcelHomeCounts {
    onTheWay: number;
    atWarehouse: number;
    needsDeclaration: number;
    feesUnpaid: number;
    notYetArrived: number;
}

/** The lists under the counts, each the few most recent, so the home screen needs one request. */
export interface ParcelHomeLists {
    needsDeclaration: Parcel[];
    atWarehouse: Parcel[];
    onTheWay: Parcel[];
    notYetArrived: ParcelOrder[];
    customsRooms: ParcelCustomsRoom[];
}

/** People's names by id, so a view draws names without another request. */
export type ParcelPeopleNames = Record<UUID, string>;
