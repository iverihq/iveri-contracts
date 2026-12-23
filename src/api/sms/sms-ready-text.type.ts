import type { MessagingMessageKind } from '../messaging/messaging-message.enum.js';
import type { MessagingLocale } from '../messaging/messaging-otp.type.js';

export enum SmsReadyTextBranch {
    SHOP = 'shop',
    RESTAURANT = 'restaurant',
    BEAUTY = 'beauty',
    GYM = 'gym',
    COURIER = 'courier',
    OFFICE = 'office',
}

/** A text to start from. Saved to the company's own by `POST /templates`, where it can be changed. */
export interface SmsReadyText {
    /** `shop-sale`. */
    id: string;
    branch: SmsReadyTextBranch;
    kind: MessagingMessageKind.TRANSACTIONAL | MessagingMessageKind.MARKETING;
    /** What it is for, in a few words. */
    names: Readonly<Record<MessagingLocale, string>>;
    /** May hold `{firstName}`, and gaps in square brackets for the company to fill in. */
    texts: Readonly<Record<MessagingLocale, string>>;
}

/** `GET /ready-texts`. */
export interface SmsReadyTexts {
    items: SmsReadyText[];
}
