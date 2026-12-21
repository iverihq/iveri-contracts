/** Where a request about equipment is. `done`, `declined` and `withdrawn` are final. */
export enum HrEquipmentRequestStatus {
    /** HR has not answered. The person can still take it back. */
    WAITING = 'waiting',
    /** HR said yes and is on it: ordered, or sent for repair. */
    ACCEPTED = 'accepted',
    DONE = 'done',
    DECLINED = 'declined',
    WITHDRAWN = 'withdrawn',
}
