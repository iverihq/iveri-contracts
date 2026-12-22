/** Whether a deadline applies to one client, and who says so. */
export enum FinanceCrmDutyState {
    /** Worked out from the client's facts and not yet looked at by anybody. It makes jobs. */
    SUGGESTED = 'suggested',
    /** A person said it applies. It makes jobs. */
    ON = 'on',
    /** A person said it does not apply. */
    OFF = 'off',
    /** The client's facts do not suggest it, and nobody has switched it on. */
    NOT_SUGGESTED = 'not-suggested',
}
