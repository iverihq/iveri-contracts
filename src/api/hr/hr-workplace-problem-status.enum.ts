/** Where something wrong at the workplace is. Only `withdrawn` is final: people can say it is still not right. */
export enum HrWorkplaceProblemStatus {
    /** Nobody has taken it on yet. */
    REPORTED = 'reported',
    IN_PROGRESS = 'in-progress',
    DONE = 'done',
    DECLINED = 'declined',
    /** Its reporter took it back before anybody else joined or answered. */
    WITHDRAWN = 'withdrawn',
}
