/**
 * Where the code the recipient tells the courier stands. The code is one more proof beside the photograph and the name,
 * never a replacement for them, and only the sender ever reads it.
 */
export enum DeliveryCodeState {
    /** The sender did not ask for one. */
    NOT_ASKED = 'not-asked',
    /** The courier has to type the code in before the delivery can be finished. */
    WAITING = 'waiting',
    /** Too many wrong tries: the sender makes a new code, or lets the parcel be handed over without one. */
    LOCKED = 'locked',
    /** The courier typed the right code. */
    CONFIRMED = 'confirmed',
    /** The sender asked for a code and then let the parcel be handed over without it. */
    WAIVED = 'waived',
}
