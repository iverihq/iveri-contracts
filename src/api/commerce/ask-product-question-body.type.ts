/** Asking the shop about a product. */
export interface AskProductQuestionBody {
    /** Plain text, trimmed, at most 500 characters. */
    body: string;
    /** The language the shopper reads the shop in, for the email that tells them it was answered. */
    localeCode: string;
}
