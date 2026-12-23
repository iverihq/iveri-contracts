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
    /** Nobody has said what is known about the car's damage, or described it. */
    DAMAGE_NOT_STATED = 'damage-not-stated',
    /** The car is imported for a client, so it is never on the public site. */
    CAR_FOR_CLIENT = 'car-for-client',
    /** An auction's photo stays inside the company and on the client's page. */
    PHOTO_FROM_AUCTION = 'photo-from-auction',
    CONSENT_MISSING = 'consent-missing',
    /** The car is out with somebody else at that time. */
    TEST_DRIVE_OVERLAPS = 'test-drive-overlaps',
    /** A drive is done only once somebody has seen the driving licence. */
    LICENCE_NOT_SEEN = 'licence-not-seen',
    /** This lead is a client already. */
    LEAD_IS_CLIENT = 'lead-is-client',
    /** The client already has an account; it is closed before another is connected. */
    CLIENT_CONNECTED = 'client-connected',
    /** The link was used, replaced or ran out. */
    INVITE_ENDED = 'invite-ended',
    /** This account already belongs to another client of the company. */
    ACCOUNT_TAKEN = 'account-taken',
    /** This account is not connected to a client. */
    NOT_CONNECTED = 'not-connected',
    DOCUMENT_TYPE = 'document-type',
    DOCUMENT_TOO_LARGE = 'document-too-large',
    TOO_MANY_DOCUMENTS = 'too-many-documents',
    /** The car is in another shipment that is not unloaded. */
    CAR_IN_SHIPMENT = 'car-in-shipment',
    /** The shipment is unloaded, so its cars stay as they are until it is moved back. */
    SHIPMENT_FINISHED = 'shipment-finished',
    SHIPMENT_FULL = 'shipment-full',
    /** A shared bill needs cars to be split over. */
    SHIPMENT_EMPTY = 'shipment-empty',
    SHIPMENT_HAS_CARS = 'shipment-has-cars',
    /** A standing bill counts this car, or this shipment: it is taken back first. */
    SHIPMENT_HAS_COSTS = 'shipment-has-costs',
    /** The typed amounts do not add up to the bill. */
    SPLIT_DIFFERS = 'split-differs',
    /** A part of a shared bill is changed through the bill. */
    COST_IS_SHARED = 'cost-is-shared',
    /** The job is done or cancelled; it is opened again before it changes. */
    WORK_ENDED = 'work-ended',
    /** Something was recorded against the job, so it is cancelled rather than removed. */
    WORK_HAS_COST = 'work-has-cost',
    TOO_MANY_PARTS = 'too-many-parts',
    /** The value of a car taken in part payment is changed through that payment. */
    COST_IS_TRADE_IN = 'cost-is-trade-in',
    /** Something else happened to the car since it was taken in, so taking it back is settled by hand. */
    TRADE_IN_IN_USE = 'trade-in-in-use',
    /** The car is kept for somebody else until a day; that is ended first. */
    CAR_HELD = 'car-held',
    /** The enquiry is won or lost, so nothing is kept for it. */
    LEAD_CLOSED = 'lead-closed',
    /** The dealer has not turned on writing to its clients. */
    MESSAGES_OFF = 'messages-off',
    /** Clients would not know who writes to them. */
    COMPANY_NAME_MISSING = 'company-name-missing',
    /** The client has neither a Georgian mobile number nor an email address. */
    CLIENT_UNREACHABLE = 'client-unreachable',
    /** The car has no private page yet, or it was closed. */
    NO_FOLLOW_LINK = 'no-follow-link',
}
