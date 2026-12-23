/** How a notification that may go by SMS is sent. Asked for on each submission; left out, no SMS is sent. */
export enum NotificationSmsMode {
    /**
     * By SMS. When it cannot go, by email as before: no credits, no sender name, no usable number, or the messaging service
     * out of reach. Without an email address there is nothing to fall back to.
     */
    ELSE_EMAIL = 'else-email',
    /** By SMS and by email. */
    AND_EMAIL = 'and-email',
}
