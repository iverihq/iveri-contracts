/**
 * How a sender asks for the parcel to be handed over, one choice from a short list so a courier reads it in their own
 * language at the door. **It never replaces the proof**: whoever takes the parcel is still named and photographed.
 */
export enum DeliveryHandoverWish {
    /** Ring the recipient before arriving; the job carries their phone number. */
    CALL_FIRST = 'call-first',
    /** It may be left with the neighbour the drop-off note names. */
    LEAVE_WITH_NEIGHBOUR = 'leave-with-neighbour',
    /** Only the person the job names may take it; nobody else at the address. */
    NAMED_PERSON_ONLY = 'named-person-only',
}
