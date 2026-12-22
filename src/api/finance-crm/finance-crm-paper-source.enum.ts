/** How a paper came in. */
export enum FinanceCrmPaperSource {
    STAFF = 'staff',
    /** One of the client's own people, signed in. */
    CLIENT = 'client',
    /** Somebody holding a request's link, with no account. Who that was is not known for certain. */
    LINK = 'link',
    /** Sent in the client's conversation, by either side, and saved by staff. */
    CHAT = 'chat',
}
