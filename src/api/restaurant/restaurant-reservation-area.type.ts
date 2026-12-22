import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

/** The part of the room a diner chose for their booking. A booking with no choice carries null in its place. */
export interface RestaurantReservationArea {
    id: UUID;
    name: LocalizedText;
    /** A table the booking holds is not in this area: staff put the party somewhere else. */
    isOutside: boolean;
}

/** A part of the room a diner may choose, with the times it has a table free for their party. */
export interface PublicRestaurantReservationArea {
    id: UUID;
    name: LocalizedText;
    /** Among the day's `slots`; empty when the area is full that day. */
    slots: IsoDateTime[];
}
