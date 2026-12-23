/** What somebody wants. */
export enum DealerLeadKind {
    QUESTION = 'question',
    TEST_DRIVE = 'test-drive',
    /** A car brought in to order. */
    IMPORT_ORDER = 'import-order',
    /** They are looking for a car the company does not have, and want to hear when it does. */
    WANTED_CAR = 'wanted-car',
}

/** How they reached the company. */
export enum DealerLeadSource {
    /** The form on the dealer's site. Nobody can choose it by hand. */
    SITE = 'site',
    PHONE = 'phone',
    VISIT = 'visit',
    SOCIAL = 'social',
    /** An advert on somebody else's site. */
    ADVERT = 'advert',
    OTHER = 'other',
}

export enum DealerLeadStatus {
    /** Nobody has answered yet. */
    NEW = 'new',
    IN_PROGRESS = 'in-progress',
    WON = 'won',
    LOST = 'lost',
}
