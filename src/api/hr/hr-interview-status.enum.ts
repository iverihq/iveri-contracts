/** Where an interview is. Whether it is over follows from its time and is never a status. */
export enum HrInterviewStatus {
    /** The applicant has been sent the times and has not chosen. */
    OFFERED = 'offered',
    /** A time is chosen. */
    AGREED = 'agreed',
    /** None of the times suits the applicant, or they can no longer come to the one they chose. */
    NO_TIME = 'no-time',
    CALLED_OFF = 'called-off',
}
