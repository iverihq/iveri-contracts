/** Why a message did not go or did not arrive, for a client to word. The operator's own code never leaves the service. */
export enum MessagingFailure {
    /** `failed`. */
    OPERATOR_REFUSED = 'operator-refused',
    /** `failed`: the operator took nothing for as long as we tried. */
    OPERATOR_BUSY = 'operator-busy',
    /** `failed`: its last moment passed before it could leave, a code's or the `sendBy` it was sent with. */
    TOO_LATE = 'too-late',
    /** `undelivered`. */
    NOT_DELIVERED = 'not-delivered',
    /** `unknown`. */
    NO_ANSWER = 'no-answer',
    /** `expired`. */
    NO_REPORT = 'no-report',
}
