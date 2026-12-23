/** What a client's person is written to about. */
export enum FinanceCrmClientMessageKind {
    /** Papers are asked for, or asked for again by staff. */
    ASKED = 'asked',
    /** Papers asked for have still not come. */
    REMINDER = 'reminder',
    /** They may open the client's page. */
    INVITED = 'invited',
    /** Something was filed for them. */
    FILED = 'filed',
    /** A payment to the firm is late. Never by SMS: anybody near the phone would read of a debt. */
    FEE_LATE = 'fee-late',
    /** The firm answered what they asked for. */
    ASK_ANSWERED = 'ask-answered',
    /** The firm told its clients something. */
    NOTICE = 'notice',
}
