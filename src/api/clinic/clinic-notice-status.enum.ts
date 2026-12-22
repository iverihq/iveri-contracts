/** Where a notice stands today, worked out on each branch's own calendar when it is read. */
export enum ClinicNoticeStatus {
    /** Its first day has not come at any of its branches. */
    PLANNED = 'planned',
    /** It covers today at one of its branches at least. */
    SHOWN = 'shown',
    /** Its last day is over at every one of its branches. */
    ENDED = 'ended',
}
