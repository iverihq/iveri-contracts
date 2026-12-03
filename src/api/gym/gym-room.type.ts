import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { GymResourceStatus } from './gym-resource-status.enum.js';

export interface GymRoom {
    id: UUID;
    branchId: UUID;
    name: LocalizedText;
    capacity: number;
    /** An open area like the gym floor, where two sessions can run at once. */
    isShared: boolean;
    /**
     * Members choose which numbered place they get when they book a class here (bikes, mats, reformers). Off, the
     * lowest free place is given, as it always was.
     */
    placeChoice: boolean;
    /** How many places stand in one row, to draw the room as a grid; null draws them as a plain list. */
    placeColumns: Nullable<number>;
    status: GymResourceStatus;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

export interface CreateGymRoomRequest {
    branchId: UUID;
    name: LocalizedText;
    capacity: number;
    isShared?: boolean;
    placeChoice?: boolean;
    /** 1 to 20. */
    placeColumns?: Nullable<number>;
}

export interface UpdateGymRoomRequest {
    name?: LocalizedText;
    capacity?: number;
    isShared?: boolean;
    placeChoice?: boolean;
    placeColumns?: Nullable<number>;
    status?: GymResourceStatus;
}
