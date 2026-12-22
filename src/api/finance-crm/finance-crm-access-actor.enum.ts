/** Which side of the desk somebody in the access log was on. */
export enum FinanceCrmAccessActor {
    STAFF = 'staff',
    /** One of the client's own people, signed in. */
    CLIENT = 'client',
    /** Somebody holding a request's link. `userId` is null. */
    LINK = 'link',
}
