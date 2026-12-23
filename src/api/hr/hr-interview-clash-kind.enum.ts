/** Why an interviewer may not be able to come at a time. A warning, never a refusal. */
export enum HrInterviewClashKind {
    /** They are away that day. Never why. */
    AWAY = 'away',
    /** They travel for work that day. */
    TRAVELLING = 'travelling',
    /** They have another interview agreed then. */
    INTERVIEW = 'interview',
}
