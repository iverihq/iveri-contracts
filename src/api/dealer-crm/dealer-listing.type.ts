import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DealerDamageState } from './dealer-damage-state.enum.js';
import type { DealerLocalizedText } from './dealer-locale.type.js';
import type { DealerRefusal } from './dealer-refusal.enum.js';

/** What the public site says about a car beside its facts and its asking price. */
export interface DealerListingFacts {
    description: DealerLocalizedText;
    /** Null until somebody answers it, and the car cannot be published before. */
    damageState: Nullable<DealerDamageState>;
    /** What the damage is or was, in at least one language. Not asked for when none is known. */
    damageDescription: DealerLocalizedText;
    /** Off shows "ask for the price", and the price is not sent. */
    isPriceShown: boolean;
}

/** `GET /cars/:carId/listing`, answered for every car: one nobody has written about yet has empty texts. */
export interface DealerListing extends DealerListingFacts {
    carId: UUID;
    /** Six digits a client reads out on the phone. Null until the listing is first saved; it never changes afterwards. */
    publicNumber: Nullable<string>;
    /** Null while the car is not on the site. */
    publishedAt: Nullable<IsoDateTime>;
    /** The car's page. Null while the car or the site is not published, or where no address is configured. */
    url: Nullable<string>;
    /** What stops the car from being published now. Empty when nothing does. */
    blockers: DealerRefusal[];
}

/** `PUT /cars/:carId/listing`. A published car stays published, so what would block it is refused. */
export type SaveDealerListingRequest = DealerListingFacts;

/**
 * `PUT /cars/:carId/listing/photos`: the photos on the site and in an advert, the first one leading. A photo left out
 * comes off the site. An auction's photo is refused.
 */
export interface SetDealerListingPhotosRequest {
    photoIds: UUID[];
}
