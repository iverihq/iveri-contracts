/** Why `dealer-crm-api` refused something a person can act on, sent as `details.reason` for the client to word. */
export enum DealerRefusal {
    /** Another car the company still has carries this VIN. */
    VIN_TAKEN = 'vin-taken',
    /** This car cannot be at that stage: a car bought here never crosses a sea. */
    STAGE_NOT_FOR_SOURCE = 'stage-not-for-source',
    /** Nobody bought the car, so it cannot be handed over. */
    NO_DEAL = 'no-deal',
    /** The client still owes money, and handing over needs a permission and a reason. */
    MONEY_OWED = 'money-owed',
    /** The car already has an open deal. */
    CAR_HAS_DEAL = 'car-has-deal',
    /** The car has left the company. */
    CAR_HANDED_OVER = 'car-handed-over',
    DEAL_NOT_OPEN = 'deal-not-open',
    /** The price is under the lowest allowed one. */
    BELOW_LOWEST_PRICE = 'below-lowest-price',
    /** The lowest allowed price is above the asking price. */
    LOWEST_ABOVE_ASKING = 'lowest-above-asking',
    REQUEST_NOT_OPEN = 'request-not-open',
    /** A won bid is higher than the client agreed to. */
    ABOVE_AGREED_BID = 'above-agreed-bid',
    /** The National Bank's rate for that day is not known yet; an agreed rate can be typed instead. */
    RATE_MISSING = 'rate-missing',
    /** A corrected line cannot be corrected again. */
    ALREADY_CORRECTED = 'already-corrected',
    /** The refund is more than the client has paid. */
    REFUND_TOO_LARGE = 'refund-too-large',
    /** A cost already real is corrected, not changed or removed. */
    COST_IS_REAL = 'cost-is-real',
    COST_NOT_REAL = 'cost-not-real',
    COST_ALREADY_PAID = 'cost-already-paid',
    /** A payment straight to a supplier must be that bill's exact amount and currency. */
    SUPPLIER_AMOUNT_DIFFERS = 'supplier-amount-differs',
    /** The client has a deal or a request, so their record stays. */
    CLIENT_IN_USE = 'client-in-use',
    /** The car has a deal, money or a request behind it, so its record stays. */
    CAR_IN_USE = 'car-in-use',
    PHOTO_TYPE = 'photo-type',
    PHOTO_TOO_LARGE = 'photo-too-large',
    TOO_MANY_PHOTOS = 'too-many-photos',
    STORAGE_UNAVAILABLE = 'storage-unavailable',
    IMPORT_TOO_LARGE = 'import-too-large',
    IMPORT_NO_HEADINGS = 'import-no-headings',
    /** Rows changed since the preview, or some still have problems. */
    IMPORT_HAS_PROBLEMS = 'import-has-problems',
}
