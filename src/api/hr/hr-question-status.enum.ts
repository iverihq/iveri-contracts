/** Where a question to HR is. Nothing is final: a new message opens a closed one again. */
export enum HrQuestionStatus {
    /** The last word is the person's, so HR answers. */
    WAITING = 'waiting',
    ANSWERED = 'answered',
    CLOSED = 'closed',
}
