/** What a challenge counts. Both are read from what the gym already records, never typed in by a member. */
export enum GymChallengeMetric {
    /** Days the member came in or logged a workout, once each however many times, in the gym's own calendar. */
    ACTIVE_DAYS = 'active-days',
    /** Classes the member was marked as attending. Personal training is not a class. */
    CLASSES = 'classes',
}
