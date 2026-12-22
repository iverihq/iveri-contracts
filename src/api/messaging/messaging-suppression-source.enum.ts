/** How somebody came onto a company's stop list. */
export enum MessagingSuppressionSource {
    /** They opened the link in a message and pressed the button. */
    STOP_LINK = 'stop-link',
    /** They typed their number on the stop page and proved it with a code. */
    STOP_PAGE = 'stop-page',
    /** They told the company, and its staff wrote it down. */
    STAFF = 'staff',
    /** The company's own program said so, through the API. */
    API = 'api',
}
