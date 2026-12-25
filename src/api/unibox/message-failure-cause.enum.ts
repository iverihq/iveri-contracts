/**
 * Why a reply did not reach the customer, as far as the provider said, so that each client can word it for whoever has to
 * act.
 */
export enum MessageFailureCause {
    /** The customer last wrote too long ago (24 hours on WhatsApp and Messenger). They have to write first. */
    OUTSIDE_REPLY_WINDOW = 'outside-reply-window',
    /** The provider cannot reach this customer: a wrong number, no account there, or they do not take messages. */
    CUSTOMER_UNREACHABLE = 'customer-unreachable',
    /** The provider does not let the channel send: its access, its number or its payment. Whoever manages it has to act. */
    CHANNEL_ACCESS = 'channel-access',
    /** Nobody said, or said something no client has words for. */
    UNKNOWN = 'unknown',
}
