import type { Nullable } from '../../../type/nil.type.js';
import type { UUID } from '../../../type/uuid.type.js';

/** An address a passenger has given a name (`taxi-api`'s `/places`), at most twenty per passenger. */
export interface TaxiAppSavedPlace {
    id: UUID;
    label: string;
    latitude: number;
    longitude: number;
    /** What a driver picking up here should know: the entrance, the gate. A request from here starts with it. */
    pickupNote: Nullable<string>;
    createdAt: string;
    updatedAt: string;
}
