/** What reception learned when it asked a client whether they are coming. */
export enum ClinicConfirmationOutcome {
    CONFIRMED = 'confirmed',
    /** Reception called and nobody answered. Kept until the visit is confirmed, cleared or moved. */
    NO_ANSWER = 'no-answer',
    /** Takes back whatever was recorded, for a wrong press. */
    CLEARED = 'cleared',
}
