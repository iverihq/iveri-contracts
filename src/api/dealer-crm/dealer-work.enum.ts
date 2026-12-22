/** What sort of job it is. */
export enum DealerWorkKind {
    INSPECTION = 'inspection',
    MECHANICAL = 'mechanical',
    ELECTRICAL = 'electrical',
    BODY = 'body',
    PAINT = 'paint',
    TYRES = 'tyres',
    INTERIOR = 'interior',
    CLEANING = 'cleaning',
    PAPERS = 'papers',
    OTHER = 'other',
}

export enum DealerWorkStatus {
    TO_DO = 'to-do',
    DOING = 'doing',
    /** For a part, a workshop or an answer: `waitingFor` says which. */
    WAITING = 'waiting',
    DONE = 'done',
    CANCELLED = 'cancelled',
}

/** The states of a job somebody still has to finish. */
export const DEALER_OPEN_WORK_STATUSES: readonly DealerWorkStatus[] = Object.freeze([
    DealerWorkStatus.TO_DO,
    DealerWorkStatus.DOING,
    DealerWorkStatus.WAITING,
]);

export enum DealerPartState {
    NEEDED = 'needed',
    ORDERED = 'ordered',
    HERE = 'here',
}

/** Which jobs a list holds. */
export enum DealerWorkListState {
    OPEN = 'open',
    DONE = 'done',
    /** Every job, the cancelled ones too. Only for one car. */
    ALL = 'all',
}
