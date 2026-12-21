import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { HrEquipmentCategory } from './hr-equipment-category.enum.js';
import type { HrEquipmentRequestKind } from './hr-equipment-request-kind.enum.js';
import type { HrEquipmentRequestStatus } from './hr-equipment-request-status.enum.js';

/** Somebody asking for an item, or saying one they hold is not right. */
export interface HrEquipmentRequest {
    id: UUID;
    kind: HrEquipmentRequestKind;
    status: HrEquipmentRequestStatus;
    employeeId: UUID;
    employeeName: string;
    category: HrEquipmentCategory;
    /** The item with the problem, or the one HR handed over for a request; null until then. */
    itemId: Nullable<UUID>;
    itemName: Nullable<string>;
    serialNumber: Nullable<string>;
    /** Why it is needed, or what is wrong. */
    description: string;
    createdAt: IsoDateTime;
    /** When HR last answered. */
    answeredAt: Nullable<IsoDateTime>;
    answeredByName: Nullable<string>;
    /** HR's words, shown to the person; always there when it was declined. */
    answerNote: Nullable<string>;
}

export interface HrEquipmentRequestsPage {
    items: HrEquipmentRequest[];
    total: number;
    limit: number;
    offset: number;
}

/** How many requests HR has not answered. */
export interface HrEquipmentRequestsWaiting {
    waiting: number;
}

export interface HrAskEquipmentRequest {
    /** What kind of thing is needed. */
    category: HrEquipmentCategory;
    description: string;
}

export interface HrReportEquipmentRequest {
    /** What is wrong with it. */
    description: string;
}

export interface HrAcceptEquipmentRequest {
    /** What happens next, such as when it arrives. */
    note?: Nullable<string>;
}

export interface HrCompleteEquipmentRequest {
    note?: Nullable<string>;
    /** For a request for something new: an item on the shelf to hand over with the answer. */
    itemId?: Nullable<UUID>;
}

export interface HrDeclineEquipmentRequest {
    /** The reason, shown to the person. */
    note: string;
}
