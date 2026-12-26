/** Who marked a visit as finished. */
export enum ClinicCompletionSource {
    /** Reception, or anybody else who may manage visits. */
    DESK = 'desk',
    /** The specialist the visit was with, from their own day. */
    SPECIALIST = 'specialist',
}
