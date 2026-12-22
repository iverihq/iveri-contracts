/** Where somebody is today, worked out from their entries and approved leave and trips. */
export enum HrAttendanceState {
    IN = 'in',
    OUT = 'out',
    AWAY = 'away',
    /** Travelling for work on an agreed trip, and not clocked in. */
    TRAVELLING = 'travelling',
    NOT_IN = 'not-in',
}
