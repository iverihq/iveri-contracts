export enum MessagingOtpStatus {
    PENDING = 'pending',
    VERIFIED = 'verified',
    /** Too many wrong codes. The right one is refused too; a new code is needed. */
    LOCKED = 'locked',
    EXPIRED = 'expired',
}
