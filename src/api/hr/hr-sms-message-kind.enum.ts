/** What HR may also say by SMS. Each only names a day or a time: never a reason, a kind of leave or an amount. */
export enum HrSmsMessageKind {
    /** Somebody's shift in the next days was changed or taken away. */
    SHIFT_CHANGED = 'shift-changed',
    /** Somebody's time off was approved or not. */
    TIME_OFF_ANSWERED = 'time-off-answered',
    /** An applicant's interview is tomorrow, or will not take place. */
    INTERVIEW = 'interview',
}
