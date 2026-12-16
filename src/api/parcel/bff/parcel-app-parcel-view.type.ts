import type { Nullable } from '../../../type/nil.type.js';
import type { ParcelAttachment } from '../parcel-attachment.type.js';
import type { ParcelForwarder, ParcelWarehouse } from '../parcel-catalogue.type.js';
import type { ParcelOrder } from '../parcel-order.type.js';
import type { ParcelCustomsRoom } from '../parcel-report.type.js';
import type { Parcel } from '../parcel.type.js';

import type { ParcelAppViewGap } from './parcel-app-view-gap.enum.js';
import type { ParcelViewPart } from './parcel-view-part.type.js';

/** One parcel's screen in the phone app: the box, the orders whose items are in it, and its declaration help. */
export interface ParcelAppParcelView {
    parcel: Parcel;
    forwarder: ParcelForwarder;
    warehouse: Nullable<ParcelWarehouse>;
    orders: ParcelViewPart<ParcelOrder[], ParcelAppViewGap>;
    attachments: ParcelViewPart<ParcelAttachment[], ParcelAppViewGap>;
    /** The person's room on the parcel's flight, when it is still open. */
    customsRoom: ParcelViewPart<ParcelCustomsRoom, ParcelAppViewGap>;
    personName: string;
}
