/** Why a courier could not hand a parcel over, as they chose it at the door. */
export enum DeliveryUndeliveredReason {
    /** Nobody was there to take it. */
    RECIPIENT_ABSENT = 'recipient-absent',
    /** The drop-off could not be found or reached. */
    ADDRESS_NOT_FOUND = 'address-not-found',
    /** The recipient would not take it. */
    REFUSED = 'refused',
    /** Something else; the courier's note says what. */
    OTHER = 'other',
}
