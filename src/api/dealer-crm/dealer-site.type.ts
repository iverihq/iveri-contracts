import type { Nullable } from '../../type/nil.type.js';

import type { DealerLocalizedText } from './dealer-locale.type.js';

/** The dealer's other pages. Whole `https` addresses. */
export interface DealerSiteLinks {
    facebookUrl: Nullable<string>;
    instagramUrl: Nullable<string>;
    tiktokUrl: Nullable<string>;
    youtubeUrl: Nullable<string>;
}

export interface DealerSiteFacts extends DealerSiteLinks {
    /** Off answers every public address of this company as if it did not exist. */
    isPublished: boolean;
    about: DealerLocalizedText;
    /** How bringing a car in to order works with this company. */
    importingInfo: DealerLocalizedText;
    address: DealerLocalizedText;
    openingHours: DealerLocalizedText;
    email: Nullable<string>;
    /** Buyers ask for the VIN first, so it is shown unless the dealer turns it off. */
    isVinShown: boolean;
}

/** `GET /site`. The company's name and phone are in its settings. */
export interface DealerSite extends DealerSiteFacts {
    /**
     * The company's own workspace name in identity, read there when the site is saved: nobody types it, so nobody can
     * take another company's. Null until the first save.
     */
    slug: Nullable<string>;
    /** The site's address, or null where this deployment has none configured. */
    url: Nullable<string>;
}

/** `PUT /site`, whole. */
export type SaveDealerSiteRequest = DealerSiteFacts;
