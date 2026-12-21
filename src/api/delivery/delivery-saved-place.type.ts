import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/**
 * An address a sender keeps so they stop typing its coordinates: the warehouse they send from every day, a regular
 * customer they send to. There is no address search, so a stop is coordinates, and this is how they are typed once.
 *
 * The note and the contact go with the place: chosen as a pickup, the note fills the courier's pickup note; chosen as a
 * drop-off, it fills the drop-off note and the contact fills who receives the parcel. They are the sender's own words,
 * read back only by the sender.
 */
export interface DeliverySavedPlace {
    id: UUID;
    /** Unique per sender, compared without case. */
    label: string;
    latitude: number;
    longitude: number;
    /** How to find the place: entrance, floor, door code, whom to ask. */
    note: Nullable<string>;
    /** Who receives a parcel there, when the place is a drop-off. */
    contactName: Nullable<string>;
    /** A number the courier may call there, stored as typed. */
    contactPhone: Nullable<string>;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

/** `POST /places`. Every field but the label and the coordinates may be left out. */
export interface SaveDeliveryPlaceRequest {
    label: string;
    latitude: number;
    longitude: number;
    note?: Nullable<string>;
    contactName?: Nullable<string>;
    contactPhone?: Nullable<string>;
}

/**
 * `PATCH /places/:placeId`. An omitted field is left alone and a `null` clears it; the coordinates move together or not
 * at all.
 */
export interface UpdateDeliveryPlaceRequest {
    label?: string;
    latitude?: number;
    longitude?: number;
    note?: Nullable<string>;
    contactName?: Nullable<string>;
    contactPhone?: Nullable<string>;
}
