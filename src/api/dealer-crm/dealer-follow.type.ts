import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';

import type { DealerCarStage } from './dealer-car-stage.enum.js';

/** `GET|POST|DELETE /cars/:carId/follow-link`: how a client sees where their car is without an account. */
export interface DealerFollowLink {
    /** The opaque part of the link, which is the whole authorization. */
    token: string;
    /** The page that opens it, or null where this deployment has none configured. */
    url: Nullable<string>;
    createdAt: IsoDateTime;
    /** Set once the car is handed over: the link stops answering then. */
    expiresAt: Nullable<IsoDateTime>;
}

export interface DealerFollowStage {
    stage: DealerCarStage;
    reachedOn: string;
}

export interface DealerFollowPhoto {
    url: string;
    thumbnailUrl: string;
}

/**
 * `GET /follow-links/:token`, read with no account.
 *
 * **Deliberately narrow.** Never an amount, a name, a VIN, a plate, a document, a note, a place or an id: a link is
 * forwarded, and whoever ends up holding it learns only where a car is. The arrival is a month, because a day is read as
 * a promise.
 */
export interface DealerFollowView {
    companyName: string;
    companyPhone: Nullable<string>;
    make: string;
    model: string;
    year: Nullable<number>;
    stage: DealerCarStage;
    /** The stages reached, oldest first, each once. */
    reached: DealerFollowStage[];
    /** `YYYY-MM`, or null when nobody said or it has arrived. */
    expectedMonth: Nullable<string>;
    /** Only photos somebody marked for the client. */
    photos: DealerFollowPhoto[];
}
