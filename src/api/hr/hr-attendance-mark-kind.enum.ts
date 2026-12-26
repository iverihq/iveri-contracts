/**
 * What a rule noticed about one planned shift. A mark is worked out from the shift and the hours as they stand, so an
 * agreed correction changes it. It is never a penalty: no pay reads it and nobody is told of it.
 */
export enum HrAttendanceMarkKind {
    LATE = 'late',
    MISSING_CLOCK_IN = 'missing-clock-in',
    MISSING_CLOCK_OUT = 'missing-clock-out',
    OVERTIME = 'overtime',
}
