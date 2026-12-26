/** What a company can ask attendance to be marked for. Each is switched on by itself, and all are off at first. */
export enum HrAttendanceRuleKind {
    /** Clocked in later than the planned start and some minutes of grace. */
    LATE = 'late',
    /** A shift that ended some time ago with no clock-in, or with nobody clocked out. */
    MISSING = 'missing',
    /** Worked past the planned end for longer than some minutes. */
    OVERTIME = 'overtime',
}
