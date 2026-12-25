/** Where a file a customer sent stands. Everything but `WAITING` and `STORED` is final: asking again changes nothing. */
export enum MessageFileStatus {
    /** Still with the provider. It is fetched the first time somebody opens it. */
    WAITING = 'waiting',
    /** Kept by Unibox, so it opens at once. */
    STORED = 'stored',
    /** The provider no longer has it: its address ran out before anybody opened the file, or the customer took it back. */
    GONE = 'gone',
    /** Larger than Unibox keeps. */
    TOO_LARGE = 'too-large',
    /** The channel's connection gives no files. */
    NOT_SUPPORTED = 'not-supported',
    /** Kept for as long as the deployment keeps files, and deleted since. */
    REMOVED = 'removed',
}
