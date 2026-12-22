/** Where a paper HR asked somebody for is. `accepted` and `called-off` are final. */
export enum HrDocumentRequestStatus {
    /** With the person: nothing sent yet, taken back, or returned by HR. */
    WAITING = 'waiting',
    /** With HR. The person can still take it back. */
    SENT = 'sent',
    /** On the person's record, as documents. */
    ACCEPTED = 'accepted',
    /** HR no longer needs it. What was sent is deleted. */
    CALLED_OFF = 'called-off',
}
