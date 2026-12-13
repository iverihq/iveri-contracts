import type { Nullable } from '../../../type/nil.type.js';

/** One photograph of a product, as the shopfront publishes it. */
export interface CommerceAppImage {
    url: Nullable<string>;
    thumbnailUrl: Nullable<string>;
}
