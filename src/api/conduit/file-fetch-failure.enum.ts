/**
 * `details.reason` when a file could not be handed on. The first five answer 422 and asking again changes nothing until
 * something is changed; `NO_ANSWER` answers 503 and is worth another try.
 */
export enum FileFetchFailure {
    /** The provider does not know this file, or no longer keeps it. */
    FILE_GONE = 'file-gone',

    /** The provider refused the connection's credential, or refused the request for another reason of its own. */
    PROVIDER_REFUSED = 'provider-refused',

    /** The provider named no address, or one the connector does not allow: another host, a redirect, a private address. */
    ADDRESS_NOT_ALLOWED = 'address-not-allowed',

    /** The file is of a kind not in {@link FILE_FETCH_CONTENT_TYPES}. */
    TYPE_NOT_ALLOWED = 'type-not-allowed',

    /** The provider says the file is larger than {@link FILE_FETCH_MAX_BYTES}. */
    TOO_LARGE = 'too-large',

    /** The provider did not answer in time, could not be reached, or said that it cannot answer now. */
    NO_ANSWER = 'no-answer',
}
