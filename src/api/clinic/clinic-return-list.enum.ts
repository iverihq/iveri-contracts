/** Which clients reception's list of returns shows. */
export enum ClinicReturnList {
    /** Whose day has come and who have not booked, the most recent day first. */
    DUE = 'due',
    /** Whose day comes within `CLINIC_RETURN_UPCOMING_DAYS`, the soonest first. */
    UPCOMING = 'upcoming',
}
