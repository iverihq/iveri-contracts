import type { UUID } from '../../../type/uuid.type.js';

/** An address a passenger has given a name (`taxi-api`'s `/places`), at most twenty per passenger. */
export interface TaxiAppSavedPlace {
    id: UUID;
    label: string;
    latitude: number;
    longitude: number;
    createdAt: string;
    updatedAt: string;
}
