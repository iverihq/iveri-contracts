/** The words a courier reads about a delivery that its sender may correct. Never a stop, a price or a time. */
export enum DeliveryHandoverDetail {
    PARCEL_DESCRIPTION = 'parcel-description',
    PICKUP_NOTE = 'pickup-note',
    DROPOFF_NOTE = 'dropoff-note',
    RECIPIENT_NAME = 'recipient-name',
    RECIPIENT_PHONE = 'recipient-phone',
}

/** What can be corrected only until the parcel is collected. The rest can be until it is handed over or on its way back. */
export const DELIVERY_DETAILS_UNTIL_PICKUP: readonly DeliveryHandoverDetail[] = Object.freeze([
    DeliveryHandoverDetail.PARCEL_DESCRIPTION,
    DeliveryHandoverDetail.PICKUP_NOTE,
]);
