/**
 * The part of the day a client on the waiting list can come, in the branch's own zone: morning starts before 12:00,
 * afternoon from 12:00 to before 17:00, evening from 17:00.
 */
export enum ClinicWaitlistTimeOfDay {
    ANY = 'any',
    MORNING = 'morning',
    AFTERNOON = 'afternoon',
    EVENING = 'evening',
}
