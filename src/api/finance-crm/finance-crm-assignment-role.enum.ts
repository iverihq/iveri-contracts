/** What a member of staff does for one client. Any of the three lets them see it. */
export enum FinanceCrmAssignmentRole {
    /** Answers for the client; its jobs are theirs unless a job names somebody else. One at a time. */
    ACCOUNTANT = 'accountant',
    ASSISTANT = 'assistant',
    /** Checks a job before it is filed. One at a time. */
    REVIEWER = 'reviewer',
}
