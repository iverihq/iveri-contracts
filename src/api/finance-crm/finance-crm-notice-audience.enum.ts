/** Which clients a notice is for. Only active ones the author may see. */
export enum FinanceCrmNoticeAudience {
    EVERY_CLIENT = 'every-client',

    /** Those who have a deadline switched on, such as everybody who files VAT. */
    DUTY = 'duty',
    CHOSEN = 'chosen',
}
