import type { Nullable } from '../../type/nil.type.js';

/** Where an order goes, as its shopper wrote it. Cleared 90 days after the order ended. */
export interface OrderDeliveryAddress {
    line1: string;
    line2: Nullable<string>;
    city: string;
    /** Often null: Georgian addresses routinely have none. */
    postcode: Nullable<string>;
    country: string;
    /** For whoever carries it: the entrance, the floor, the doorbell. */
    notes: Nullable<string>;
    /** Where the shopper placed their door on a map, both or neither. */
    latitude: Nullable<number>;
    longitude: Nullable<number>;
}
